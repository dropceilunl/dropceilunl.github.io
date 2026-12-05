# Business email: info@dropceilingsunlimited.com

Mail sent to `info@dropceilingsunlimited.com` is forwarded by Cloudflare Email Routing
to the owner's Gmail inbox (`dropceilingunl@gmail.com`). Nothing to install and no cost.
The website shows the `info@` address; change it in `src/config/site.ts`.

## 1. Turn on forwarding (Cloudflare)

1. Cloudflare dashboard → **Compute → Email Service → Email Routing**.
2. **Onboard Domain** → `dropceilingsunlimited.com`. Cloudflare adds the MX records and an SPF (TXT)
   record and marks them **Locked** (normal: it manages them). Status shows **Syncing** until DNS
   has spread, usually under an hour.
3. **Destination addresses** → **Add destination address** → `dropceilingunl@gmail.com`.
   Open the verification email in Gmail and click the link.
4. Click `dropceilingsunlimited.com` → **Routing rules** → **Create address**:
   - Custom address: `info`
   - Action: **Send to an email**
   - Destination: `dropceilingunl@gmail.com`
5. Leave **Catch-all** off. It would forward mail sent to any made-up address, which is mostly spam.

## 2. Test it

1. From a **different** email account (not the Gmail itself; Gmail hides mail you send to yourself),
   send a message to `info@dropceilingsunlimited.com`.
2. It should arrive in the Gmail inbox within a minute. Check **Spam** the first time.
3. If it landed in Spam: open it, click **Not spam**, then in Gmail **Settings → Filters and Blocked
   Addresses → Create a new filter** with To: `info@dropceilingsunlimited.com` → **Never send it to Spam**.

Only deploy the site change (which shows `info@` everywhere) after this test works.

## 3. Optional: reply as info@ from Gmail

Without this, replies come from `dropceilingunl@gmail.com`. That works fine; this step just makes
replies show the business address.

1. Turn on 2-Step Verification for the Gmail account (Google Account → **Security**).
2. Google Account → search **App passwords** → create one named "Gmail send as". Copy the 16-character password.
3. Gmail → **Settings** (gear) → **See all settings** → **Accounts and Import** → **Send mail as** →
   **Add another email address**:
   - Name: `Drop Ceilings Unlimited`
   - Email: `info@dropceilingsunlimited.com`
   - SMTP server: `smtp.gmail.com`, port `587`, username `dropceilingunl@gmail.com`,
     password: the app password, **TLS** selected.
4. Gmail sends a confirmation code to `info@` (which forwards back to Gmail). Enter it.
5. Still in **Accounts and Import**, set **When replying to a message** to
   **Reply from the same address the message was sent to**.
6. In Cloudflare, edit the root TXT record that starts with `v=spf1`. Email Routing locks it, so first
   unlock its records in the domain's Email Routing settings, then edit it in **DNS → Records** so it reads:
   `v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all`
   (one SPF record only; this lets Gmail send for the domain without landing in spam).

## Contact form

The estimate form (Formspree) still delivers to the Gmail account it was set up with.
Nothing to change there. Clicking **Reply** on a form email replies to the customer.
