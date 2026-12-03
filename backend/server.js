if (!globalThis.fetch) {
  globalThis.fetch = require('node-fetch');
}

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { ConfidentialClientApplication } = require('@azure/msal-node');
const { Client } = require('@microsoft/microsoft-graph-client');

const app = express();
app.use(cors());
app.use(express.json());

const BRAND_NAME = 'CoreHub ME';
const BRAND_ACCENT = '#1a1a1a';

const esc = (value) =>
  String(value ?? '').replace(/[&<>"]/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
  }[c]));

let msalClient = null;

function getMsalClient() {
  if (msalClient) return msalClient;

  const { MICROSOFT_CLIENT_ID, MICROSOFT_TENANT_ID, MICROSOFT_CLIENT_SECRET } = process.env;
  if (!MICROSOFT_CLIENT_ID || !MICROSOFT_TENANT_ID || !MICROSOFT_CLIENT_SECRET) {
    throw new Error('Missing Microsoft Azure credentials in environment variables');
  }

  msalClient = new ConfidentialClientApplication({
    auth: {
      clientId: MICROSOFT_CLIENT_ID,
      authority: `https://login.microsoftonline.com/${MICROSOFT_TENANT_ID}`,
      clientSecret: MICROSOFT_CLIENT_SECRET,
    },
  });

  return msalClient;
}

async function getGraphClient() {
  const cca = getMsalClient();
  const tokenResponse = await cca.acquireTokenByClientCredential({
    scopes: ['https://graph.microsoft.com/.default'],
  });

  if (!tokenResponse?.accessToken) {
    throw new Error('Failed to acquire Microsoft Graph access token');
  }

  return Client.init({
    authProvider: (done) => {
      done(null, tokenResponse.accessToken);
    },
  });
}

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
          <td style="padding:10px 12px;border:1px solid #d9d9d4;background:#f3f3f1;font-weight:600;color:#1a1a1a;width:160px;vertical-align:top;">${esc(label)}</td>
          <td style="padding:10px 12px;border:1px solid #d9d9d4;color:#1a1a1a;white-space:pre-wrap;">${esc(val)}</td>
        </tr>`
    )
    .join('');

  return `
    <div style="font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;color:#1a1a1a;">
      <div style="background:${BRAND_ACCENT};color:#f3f3f1;padding:20px 24px;">
        <h2 style="margin:0;font-size:20px;font-weight:600;letter-spacing:0.04em;">${BRAND_NAME} — New Website Enquiry</h2>
      </div>
      <div style="padding:24px;border:1px solid #d9d9d4;border-top:none;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rows}
        </table>
      </div>
    </div>
  `;
}

app.get(['/', '/api'], (_req, res) => {
  res.json({
    status: 'ok',
    message: `${BRAND_NAME} Backend API is running`,
  });
});

app.post(['/api/contact', '/contact'], async (req, res) => {
  const {
    name = '',
    company = '',
    email = '',
    phone = '',
    country = '',
    enquiryType = '',
    audience = '',
    message = '',
  } = req.body || {};

  const missing = [];
  if (!String(name).trim()) missing.push('name');
  if (!String(company).trim()) missing.push('company');
  if (!String(email).trim()) missing.push('email');
  if (!String(message).trim()) missing.push('message');

  if (missing.length > 0) {
    return res.status(400).json({
      error: `Missing required fields: ${missing.join(', ')}`,
    });
  }

  const senderEmail = process.env.MICROSOFT_SENDER_EMAIL;
  if (!senderEmail) {
    return res.status(500).json({ error: 'MICROSOFT_SENDER_EMAIL is not configured' });
  }

  const submittedAt = new Date().toLocaleString();

  try {
    const client = await getGraphClient();

    // Step A: Send Email via Outlook
    const mailPayload = {
      message: {
        subject: `${BRAND_NAME} Enquiry: ${String(company).trim()} (${String(name).trim()})`,
        body: {
          contentType: 'HTML',
          content: buildEmailHtml(
            { name, company, email, phone, country, enquiryType, audience, message },
            submittedAt
          ),
        },
        toRecipients: [
          {
            emailAddress: {
              address: senderEmail,
            },
          },
        ],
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
    };

    await client.api(`/users/${senderEmail}/sendMail`).post(mailPayload);

    // Step B: Append Row to OneDrive Excel Sheet
    const excelUserId = process.env.MICROSOFT_EXCEL_USER_ID;
    const excelFilePath = process.env.MICROSOFT_EXCEL_FILE_PATH;

    if (excelUserId && excelFilePath) {
      try {
        const fileInfo = await client
          .api(`/users/${excelUserId}/drive/root:/${excelFilePath}`)
          .get();

        const driveId = fileInfo.parentReference.driveId;
        const fileId = fileInfo.id;

        await client
          .api(`/drives/${driveId}/items/${fileId}/workbook/tables/Table1/rows/add`)
          .post({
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
          });
      } catch (excelError) {
        console.warn('Warning: Email sent, but failed to append row to OneDrive Excel:', excelError.message || excelError);
      }
    }

    return res.status(200).json({ success: 'Message sent successfully' });
  } catch (error) {
    console.error('Contact submission failed:', error);
    return res.status(500).json({ error: 'Failed to send message' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`${BRAND_NAME} Backend API running on port ${PORT}`);
});
