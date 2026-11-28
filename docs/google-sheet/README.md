# Google Sheet for leads: setup (about 10 minutes)

Every lead from the website is emailed (Resend) **and** added as a row to a Google Sheet.
Either one working is enough for the lead to be safe; the site only shows an error if both fail.

## 1. Make the secret
Run this once and keep the output (a random password the website and the Sheet share):

```
node -e "console.log(require('crypto').randomBytes(24).toString('base64url'))"
```

## 2. Create the Sheet and the script
1. Go to <https://sheets.new> and name the file e.g. **Sri Sai – Leads**.
   Use the Google account the owner checks every day.
2. **Extensions → Apps Script.** Delete everything in `Code.gs`.
3. Paste the whole of [`Code.gs`](./Code.gs) from this folder.
4. On the line `const SECRET = "PASTE-…";`, paste your secret from step 1 between the quotes.
5. Click 💾 **Save**.

## 3. Test it inside Google
1. Pick **testAppend** in the function drop-down at the top and click ▶ **Run**.
2. Google asks for permission: **Review permissions** → choose your account →
   **Advanced** → **Go to (project name)** → **Allow**.
   (The warning appears because you wrote the script yourself; it only touches this spreadsheet.)
3. Back in the Sheet, a **Leads** tab appears with headings and a "Test Lead" row. Delete that row.

## 4. Publish it as a web app
1. **Deploy → New deployment.** Click the ⚙ next to "Select type" → **Web app**.
2. Description: `Lead webhook`.
   **Execute as: Me.** **Who has access: Anyone.**
   ("Anyone" lets the website reach it; without the secret, every request is refused.)
3. **Deploy**, then copy the **Web app URL** (it ends in `/exec`).
4. Open that URL in your browser. You should see `{"ok":true,"message":"Lead webhook is running…"}`.

## 5. Give the URL and secret to the website
In **`.env.local`** (for `npm run dev`) **and** in **Vercel → Project → Settings → Environment Variables**:

```
SHEET_WEBHOOK_URL=https://script.google.com/macros/s/…/exec
SHEET_WEBHOOK_SECRET=<the secret from step 1>
```

Then **Redeploy** on Vercel (env changes only apply to new deployments) and restart `npm run dev`.

## 6. Check end to end
Send a test lead from the website. Within a few seconds:
- a new row appears in **Leads** (Status = `New`)
- an email "New lead: … · …" arrives
- if you filled in step 2 (area / time), those cells fill in on the same row, and a second
  "Re: New lead…" email arrives

## If you change the script later
Edit `Code.gs`, then **Deploy → Manage deployments → ✏ Edit → Version: New version → Deploy**.
The URL stays the same. (A plain **Save** does NOT update the live web app.)

## Columns
Time (IST) · Booking ID · Name · Mobile · Service · Area · Preferred time · **Status** (yours to update) ·
Preferred date · AC type · Problem · Email · Form · Page · Landing page · Referrer ·
utm_source / medium / campaign / term / content · gclid · A/B variant
