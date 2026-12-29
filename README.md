# Prof. Vishal Singh — Portfolio & GitHub-Native Admin CMS

A 100% free, static **GitHub Pages** portfolio website—just like `https://imvishalkrsingh.github.io/Portfolioo/`—with a built-in `/admin/` dashboard that saves edits, WebP images, and résumé PDFs directly to your GitHub repository. **No external database or cloud storage service required.**

---

## Folder Structure

```text
├── index.html                  # Public portfolio page
├── README.md                   # This guide
├── admin/
│   ├── index.html              # Separate Admin Panel (/admin/) — not linked from public site
│   ├── admin.css               # Admin styles matching the site's dark/light theme
│   └── admin.js                # GitHub API auth, CRUD, WebP compression, PDF upload & reorder
└── assets/
    ├── Favicon.png
    ├── Vishal-Kumar-Singh-Resume.pdf
    ├── css/
    │   └── style.css           # Public site styles
    ├── data/
    │   └── content.json        # All portfolio content (edited automatically by /admin/)
    ├── img/                    # All portfolio images (.webp)
    └── js/
        ├── config.js           # Optional default GitHub owner/repo/branch
        ├── content.js          # Loads assets/data/content.json (with built-in seed fallback)
        └── main.js             # Menu, theme toggle & scroll/fade-up observers
```

---

## 1. Deploy to GitHub Pages (100% Free)

1. Create a new repository on GitHub (e.g. `Portfolio`) and push all files in this folder to the `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Your public portfolio will be live at:
   `https://<your-username>.github.io/<repo-name>/`
5. Your admin panel will be live at:
   `https://<your-username>.github.io/<repo-name>/admin/`

*(Optional)* Update [`assets/js/config.js`](assets/js/config.js) with your GitHub username and repository name so the `/admin/` login form pre-fills them automatically.

---

## 2. Create a GitHub Token for `/admin/`

Instead of a separate database or storage account, `/admin/` uses a **GitHub Fine-Grained Personal Access Token** scoped to **only** your portfolio repository:

1. Go to GitHub **Settings → Developer settings → Personal access tokens → Fine-grained tokens** (`https://github.com/settings/personal-access-tokens/new`).
2. Give it a name (e.g. `Portfolio Admin`) and expiration.
3. Under **Repository access**, choose **Only select repositories** and pick your portfolio repository.
4. Under **Permissions → Repository permissions**, set **Contents** to **Read and write**.
5. Click **Generate token** and copy it (`github_pat_...`).
6. Open `/admin/`, enter your GitHub username, repository name, branch (`main`), and paste the token to sign in.

> **Security:** The token is never stored in your repository—it lives only in your browser tab's `sessionStorage` and is cleared when you log out or close the tab.

---

## 3. Using the Admin Panel

- **Gradient words:** Wrap any word or phrase in single asterisks `*like this*` in headings to apply the purple-cyan-pink gradient.
- **Bold words:** Wrap text in double asterisks `**like this**` in the Hero intro.
- **Images:** Select any JPG, PNG, WebP, or GIF (up to 10 MB) and click **Compress & Upload to GitHub**. It is compressed to WebP in the browser, committed to `assets/img/`, and any previously uploaded image is removed.
- **Achievements:** Check **Landscape aspect ratio** for wide certificates so they render with a `3:2` aspect ratio on mobile.
- **Connect cards:** Cards from the 7th onward automatically span the full width of the left column. Use `↑` / `↓` to reorder them.
- **Publishing:** Every save commits directly to `assets/data/content.json` on GitHub. GitHub Pages automatically updates your live site in ~30–60 seconds.
