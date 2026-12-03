# CoreHub ME — Microsoft 365 Graph Backend

Express 5 API server for the CoreHub ME contact form. Each submission:
1. Sends a formatted HTML email via **Outlook** (Microsoft Graph `sendMail`).
2. Appends a row to a **OneDrive Excel workbook** (`Table1`).

---

## 1. Azure App Registration Setup

1. Sign in to the [Microsoft Entra / Azure Portal](https://portal.azure.com/) using your Microsoft 365 organization account.
2. Go to **Microsoft Entra ID** → **App registrations** → **New registration**.
3. Enter a name (e.g., `CoreHub ME Contact API`), keep **Accounts in this organizational directory only (Single tenant)**, and click **Register**.
4. From the app **Overview** page, copy:
   - **Application (client) ID** → `MICROSOFT_CLIENT_ID`
   - **Directory (tenant) ID** → `MICROSOFT_TENANT_ID`
5. Go to **Certificates & secrets** → **Client secrets** → **New client secret**:
   - Add a description and expiration, click **Add**, and immediately copy the **Value** (not the Secret ID) → `MICROSOFT_CLIENT_SECRET`.

---

## 2. Grant Microsoft Graph API Permissions

1. Inside your App Registration, open **API permissions** → **Add a permission** → **Microsoft Graph** → **Application permissions** *(not Delegated)*.
2. Add these two permissions:
   - `Mail.Send` *(allows sending Outlook email as `MICROSOFT_SENDER_EMAIL`)*
   - `Files.ReadWrite.All` *(allows locating and appending rows to the OneDrive Excel file)*
3. Click **Grant admin consent for [Your Organization]** and confirm both permissions show a green **Granted** status.

> **Optional security hardening:** In Exchange Online PowerShell, you can scope `Mail.Send` to only `MICROSOFT_SENDER_EMAIL` using an Application Access Policy.

---

## 3. OneDrive Excel Workbook Setup

1. Open OneDrive for the Microsoft 365 account specified in `MICROSOFT_EXCEL_USER_ID` (e.g., `info@corehubme.com`).
2. Create a new Excel file in the root of OneDrive named `CoreHub Contacts.xlsx` (or update `MICROSOFT_EXCEL_FILE_PATH` in `.env` if you place it in a folder like `Website/CoreHub Contacts.xlsx`).
3. In row 1 (`A1:I1`), add these exact column headers in order:
   - `A1`: `Name`
   - `B1`: `Company`
   - `C1`: `Email`
   - `D1`: `Phone`
   - `E1`: `Country`
   - `F1`: `Enquiry Type`
   - `G1`: `Audience`
   - `H1`: `Message`
   - `I1`: `Date`
4. Select `A1:I2` (header row + one blank row), click **Insert → Table**, check **My table has headers**, and verify in the **Table Design** tab that the table is named **`Table1`**.

---

## 4. Environment Variables (`backend/.env`)

Copy `.env.example` to `.env` and fill in your credentials:

```env
PORT=5000
MICROSOFT_CLIENT_ID=your_azure_client_id
MICROSOFT_TENANT_ID=your_azure_tenant_id
MICROSOFT_CLIENT_SECRET=your_azure_client_secret
MICROSOFT_SENDER_EMAIL=info@corehubme.com
MICROSOFT_EXCEL_USER_ID=info@corehubme.com
MICROSOFT_EXCEL_FILE_PATH=CoreHub Contacts.xlsx
```

---

## 5. Run Locally

```bash
cd backend
npm install
npm run dev
```

In another terminal, start the frontend (`frontend/` proxies `/api` to `http://localhost:5000` via `vite.config.js`):

```bash
cd frontend
npm run dev
```

### API Endpoints
- `GET /` or `GET /api` → `{ status: 'ok', message: 'CoreHub ME Backend API is running' }`
- `POST /api/contact` or `POST /contact` → validates `name`, `company`, `email`, `message`, sends Outlook mail, and appends a row to `Table1`.

---

## 6. Production Hosting Notes

- Because Microsoft Graph communicates over **HTTPS (port 443)** instead of SMTP ports (25/465/587), this backend works on free Node.js hosts such as **Render** (Root Directory: `backend`, Build: `npm install`, Start: `node server.js`).
- If your frontend is hosted separately on **Cloudflare Pages**, set `VITE_API_URL=https://your-backend-url.onrender.com` in Cloudflare Pages environment variables so the contact form posts directly to your backend.
