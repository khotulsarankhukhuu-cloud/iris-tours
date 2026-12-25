# Connect Contact & Booking Forms to Google Sheets (2-Minute Setup)

Once completed, every Contact Us message and Booking request from your website (including your exported Static HTML or WordPress site) will:
1. Be saved automatically as a new row in your **Google Sheet** (`Inquiries` tab).
2. Send an instant email alert to **all three addresses**:
   - `info@iristours.mn`
   - `ninjind@gmail.com`
   - `khotul.sarankhukhuu@gmail.com`
   With the customer's email set as **Reply-To**, so you can reply straight from Gmail.

---

## Step 1: Create Your Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com) and create a new blank spreadsheet.
2. Name it **IRIS TOURS Inquiries**.

## Step 2: Add the Script
1. In the spreadsheet menu, click **Extensions → Apps Script**.
2. Delete the sample `myFunction` code in the editor.
3. Open `google-apps-script/Code.gs`, copy all of it, and paste it into the editor.
4. Click the **Save** icon (or `Ctrl+S` / `Cmd+S`).

## Step 3: Deploy as a Web App
1. Click **Deploy → New deployment** (top right).
2. Click the gear icon beside **Select type** and choose **Web app**.
3. Set:
   - **Description**: `IRIS TOURS Website Forms`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Click **Deploy**.
5. Click **Authorize access**, choose your Google account, and approve permissions (if Google shows *"Google hasn't verified this app"*, click **Advanced → Go to ... (unsafe) → Allow** because it is your own private script).
6. Copy the **Web app URL** (it starts with `https://script.google.com/macros/s/` and ends with `/exec`).

## Step 4: Paste the URL into `site-config.js`
1. Open `site-config.js`.
2. Find `inquiryWebhookUrl: ''` near the top inside `business:`.
3. Paste your Web app URL between the quotes:
   ```js
   inquiryWebhookUrl: 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec',
   ```
4. Save the file and test by submitting a message on the Contact Us form!

## Optional Tweaks
- **Auto-reply to customers**: In `Code.gs`, change `SEND_AUTO_REPLY = false` to `true`, then deploy a **New version** under **Deploy → Manage deployments**.
- **Line direct chat button**: If you have an official Line invite link (`https://line.me/ti/p/...`), paste it into `url` for the `line` item inside `messagingChannels` in `site-config.js` and change `action: 'copy'` to `action: 'link'`.
- **Fallback safety**: Until you paste your Web app URL, both forms automatically show a one-click email button pre-filled with the traveler's exact message sent to all three email addresses so no inquiry is ever lost.
