# Pino Media Limited — Legal Documents

Umbrella legal documents applied to all Meta Developer apps operated by
Pino Media Limited (Business Portfolio ID `1082408913095932`).

**Files here:**

| File | Purpose |
| --- | --- |
| `index.html` | Landing page listing all documents + covered apps |
| `privacy.html` | Umbrella Privacy Policy (EN + VI) |
| `terms.html` | Umbrella Terms of Service (EN + VI) |
| `data-deletion.html` | Data deletion instructions + email flow |
| `assets/style.css` | Shared styles (light + dark mode) |
| `assets/lang.js` | EN/VI toggle (localStorage-persisted) |

The pages are static HTML with no build step. Open any of them directly
in a browser to preview locally.

---

## Deploy to GitHub Pages — 10 minutes

### Step 1 — Create a public GitHub repository

1. Log in to GitHub as **luckygiang**.
2. Create a new **public** repository named `legal` (keep it public — FB
   crawlers must reach the URLs).
3. Do NOT initialise with README, .gitignore, or licence — just an empty
   repo.

### Step 2 — Push these files

From the tiktok2fb project root:

```powershell
# Copy this folder to a fresh clone
git clone https://github.com/luckygiang/legal.git C:\path\to\legal-repo
Copy-Item -Recurse E:\tiktok2fb\docs\legal\* C:\path\to\legal-repo\
cd C:\path\to\legal-repo
git add .
git commit -m "Initial umbrella legal documents for Pino Media Limited apps"
git push origin main
```

Alternative — drag-and-drop upload:

1. Open the empty `legal` repo on github.com.
2. Click **Add file → Upload files**.
3. Drag all files from `E:\tiktok2fb\docs\legal\` (including the
   `assets/` folder).
4. Commit directly to `main`.

### Step 3 — Enable GitHub Pages

1. Go to the `legal` repo → **Settings → Pages**.
2. Under **Source**, select **Deploy from a branch**.
3. Under **Branch**, select `main` and folder `/ (root)`. Save.
4. Wait ~1 minute for the first deploy to finish. Refresh — a green
   confirmation box appears with the live URL:

```
https://luckygiang.github.io/legal/
```

### Step 4 — Verify

Open each URL in a browser and confirm the page loads:

- <https://luckygiang.github.io/legal/> — landing
- <https://luckygiang.github.io/legal/privacy.html>
- <https://luckygiang.github.io/legal/terms.html>
- <https://luckygiang.github.io/legal/data-deletion.html>

Test the language toggle (English / Tiếng Việt buttons top-right) and
the dark mode (browser → toggle system dark mode → page inverts).

### Step 5 — Paste URLs into Meta App Settings

For **each app** (starting with `tiktok2page`):

1. Go to
   <https://developers.facebook.com/apps/1260136556053647/settings/basic/>
2. Fill the following fields:

| Meta field | Paste this URL |
| --- | --- |
| Privacy policy URL | `https://luckygiang.github.io/legal/privacy.html` |
| Terms of Service URL | `https://luckygiang.github.io/legal/terms.html` |
| User data deletion → Data deletion instructions URL | `https://luckygiang.github.io/legal/data-deletion.html` |

3. Click **Save changes** at the bottom.

For any **future app** created by Pino Media Limited under the same BM,
paste the same three URLs. No new legal work needed.

---

## Updating the documents later

Edit the `.html` files directly in the `legal` repo. GitHub Pages
auto-redeploys on push (usually within 30 seconds). Update the
"Effective Date" and "Last Updated" fields at the top of each document
whenever you make material changes.

### Adding a new app to the umbrella policy

When Pino Media launches a new app:

1. Edit `index.html` — add the new app to the "Apps Covered" list (both
   English and Vietnamese sections).
2. Edit `privacy.html` — add the new app to Section 1 (Scope) list.
3. Edit `data-deletion.html` — add the new app to the Scope panel at
   the top.
4. Commit and push — auto-deploys.
5. Paste the same three URLs into the new app's Meta settings.

---

## Legal disclaimer

These templates were drafted for the specific use case of Pino Media
Limited's internal apps. They are not a substitute for advice from a
qualified lawyer. If your business context changes materially (e.g. you
begin distributing apps to external users, process payments, or store
sensitive personal data), consult legal counsel to revise the documents
before that change ships.

---

## Support

For questions about these documents or the setup, email
<giangcalucky@gmail.com>.
