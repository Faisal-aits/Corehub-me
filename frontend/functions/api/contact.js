const BRAND_NAME = 'CoreHub ME';
const BRAND_ACCENT = '#080808';
const BRAND_CRIMSON = '#d41514';

const esc = (value) =>
  String(value ?? '').replace(/[&<>"]/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
  }[c]));

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

function buildEmailHtml(fields, submittedAt) {
  const rows = [
    ['Name', fields.name],
    ['Company', fields.company],
    ['Email', fields.email],
    ['Phone', fields.phone || '—'],
    ['Country', fields.country || '—'],
    ['Enquiry Type', fields.enquiryType || '—'],
    ['Audience', fields.audience || '—'],
    ['Message', fields.message],
    ['Date', submittedAt],
  ]
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 12px;border:1px solid #cdcbca;background:#e8e7e6;font-weight:600;color:#080808;width:160px;vertical-align:top;">${esc(label)}</td>
          <td style="padding:10px 12px;border:1px solid #cdcbca;color:#080808;white-space:pre-wrap;">${esc(val)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;color:#080808;">
      <div style="background:${BRAND_ACCENT};border-bottom:3px solid ${BRAND_CRIMSON};color:#cdcbca;padding:20px 24px;">
        <h2 style="margin:0;font-size:20px;font-weight:600;letter-spacing:0.04em;color:#ffffff;">${BRAND_NAME} — New Website Enquiry</h2>
      </div>
      <div style="padding:24px;border:1px solid #cdcbca;border-top:none;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rows}
        </table>
      </div>
    </div>
  `;
}

const isPlaceholder = (v) => !v || /^your_/i.test(String(v).trim());

async function getGraphToken(env) {
  const { MICROSOFT_CLIENT_ID, MICROSOFT_TENANT_ID, MICROSOFT_CLIENT_SECRET } = env;
  if (
    isPlaceholder(MICROSOFT_CLIENT_ID) ||
    isPlaceholder(MICROSOFT_TENANT_ID) ||
    isPlaceholder(MICROSOFT_CLIENT_SECRET)
  ) {
    throw new Error('Microsoft Azure credentials (MICROSOFT_CLIENT_ID, MICROSOFT_TENANT_ID, MICROSOFT_CLIENT_SECRET) are missing or still set to placeholder values');
  }

  const tokenRes = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(MICROSOFT_TENANT_ID)}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: MICROSOFT_CLIENT_ID,
        client_secret: MICROSOFT_CLIENT_SECRET,
        scope: 'https://graph.microsoft.com/.default',
        grant_type: 'client_credentials',
      }),
    }
  );

  if (!tokenRes.ok) {
    throw new Error(`Token request failed: ${await tokenRes.text()}`);
  }

  const data = await tokenRes.json();
  if (!data?.access_token) {
    throw new Error('Missing access_token in Microsoft token response');
  }
  return data.access_token;
}

async function graphFetch(url, accessToken, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    throw new Error(`Graph API ${res.status}: ${await res.text()}`);
  }
  if (res.status === 202 || res.status === 204) return null;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Invalid JSON body' }, 400);
  }

  const {
    name = '',
    company = '',
    email = '',
    phone = '',
    country = '',
    enquiryType = '',
    audience = '',
    message = '',
  } = body || {};

  const missing = [];
  if (!String(name).trim()) missing.push('name');
  if (!String(company).trim()) missing.push('company');
  if (!String(email).trim()) missing.push('email');
  if (!String(message).trim()) missing.push('message');

  if (missing.length > 0) {
    return json({ error: `Missing required fields: ${missing.join(', ')}` }, 400);
  }

  const senderEmail = env.MICROSOFT_SENDER_EMAIL;
  if (!senderEmail) {
    return json({ error: 'MICROSOFT_SENDER_EMAIL is not configured' }, 500);
  }

  const submittedAt = new Date().toLocaleString();

  try {
    const token = await getGraphToken(env);

    // Step A: Send Email via Outlook
    await graphFetch(
      `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(senderEmail)}/sendMail`,
      token,
      {
        method: 'POST',
        body: JSON.stringify({
          message: {
            subject: `${BRAND_NAME} Enquiry: ${String(company).trim()} (${String(name).trim()})`,
            body: {
              contentType: 'HTML',
              content: buildEmailHtml(
                { name, company, email, phone, country, enquiryType, audience, message },
                submittedAt
              ),
            },
            toRecipients: [{ emailAddress: { address: senderEmail } }],
            replyTo: [
              {
                emailAddress: {
                  address: String(email).trim(),
                  name: String(name).trim(),
                },
              },
            ],
          },
          saveToSentItems: true,
        }),
      }
    );

    // Step B: Append Row to OneDrive Excel Sheet (Table1)
    if (env.MICROSOFT_EXCEL_USER_ID && env.MICROSOFT_EXCEL_FILE_PATH) {
      try {
        const cleanPath = String(env.MICROSOFT_EXCEL_FILE_PATH).replace(/^\/+/, '');
        const encodedPath = cleanPath.split('/').map(encodeURIComponent).join('/');
        const fileInfo = await graphFetch(
          `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(env.MICROSOFT_EXCEL_USER_ID)}/drive/root:/${encodedPath}`,
          token
        );

        const driveId = fileInfo.parentReference.driveId;
        const fileId = fileInfo.id;

        await graphFetch(
          `https://graph.microsoft.com/v1.0/drives/${encodeURIComponent(driveId)}/items/${encodeURIComponent(fileId)}/workbook/tables/Table1/rows/add`,
          token,
          {
            method: 'POST',
            body: JSON.stringify({
              values: [[
                String(name).trim(),
                String(company).trim(),
                String(email).trim(),
                String(phone).trim(),
                String(country).trim(),
                String(enquiryType).trim(),
                String(audience).trim(),
                String(message).trim(),
                submittedAt,
              ]],
            }),
          }
        );
      } catch (excelError) {
        console.warn('Warning: Email sent, but failed to append row to OneDrive Excel:', excelError.message || excelError);
      }
    }

    return json({ success: 'Message sent successfully' }, 200);
  } catch (err) {
    console.error('Contact submission failed:', err?.message || err);
    return json(
      { error: 'Failed to send message', detail: err?.message || 'Unknown server error' },
      500
    );
  }
}
