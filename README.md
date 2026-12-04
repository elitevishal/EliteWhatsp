# Elite WhatsApp — Landing Page

Static site (HTML + CSS + JS). No build step. Upload the whole folder to GitHub and connect it to Cloudflare Pages.

---

## 1. APK upload karo (GitHub Release)

1. GitHub par naya repo banao, jaise `EliteWhatsp`
2. Repo → **Releases** → **Draft a new release**
3. **Choose a tag** → likho `v2.4.1` → **Create new tag**
4. **Attach binaries** → apni `.apk` file upload karo
   - File ka naam **exactly** `EliteWhatsApp.apk` rakho
5. **Publish release**

---

## 2. Download link set karo

File kholo: `assets/app.js` — sabse upar `CONFIG` hai:

```js
var CONFIG = {
  apkUrl: 'https://github.com/elitevishal/EliteWhatsp/releases/latest/download/EliteWhatsApp.apk',
  releasePage: 'https://github.com/elitevishal/EliteWhatsp/releases/latest',
  fileName: 'EliteWhatsApp.apk'
};
```

`GITHUB_USER` aur `REPO` apne hisaab se badlo. Example:

```js
apkUrl: 'https://github.com/elitevishal/EliteWhatsp/releases/latest/download/EliteWhatsApp.apk',
releasePage: 'https://github.com/elitevishal/EliteWhatsp/releases/latest',
```

---

## 3. GitHub par upload karo

```
public/
├── index.html
├── 404.html
├── _headers
├── _redirects
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── favicon.ico
├── favicon.svg
├── favicon-32.png
├── favicon-48.png
├── icon-96.png
├── icon-192.png
├── icon-512.png
├── apple-touch-icon.png
├── og-image.jpg
└── assets/
    ├── style.css
    └── app.js
```

Repo root par ye saari files upload karo (folder ke andar nahi).

---

## 4. Cloudflare Pages se connect karo

1. Cloudflare Dashboard → **Workers & Pages** → **Create**
2. **Pages** → **Connect to Git**
3. Repo select karo
4. **Build settings:**
   - Framework preset: **None**
   - Build command: *(khaali chhodo)*
   - Build output directory: `/`  *(ya khaali)*
5. **Save and Deploy**

Site live ho jayegi: `https://<project>.pages.dev`

---

## 5. Domain badalna ho to

`index.html` mein ye lines dhoondo aur apna domain daalo:

- `<link rel="canonical" href="https://elite-whatsapp.pages.dev/">`
- `og:url` content
- JSON-LD ke andar `"url"` aur `"logo"`
- `robots.txt` ka `Sitemap:` line
- `sitemap.xml` ka `<loc>`

---

## 6. SEO — Google par laane ke liye

1. [Google Search Console](https://search.google.com/search-console) kholo
2. **Add property** → apna domain
3. **Sitemaps** → `sitemap.xml` submit karo
4. **URL Inspection** → homepage ka URL → **Request Indexing**

Favicon Google par 1–2 hafte mein dikhega.

---

## Content badalna

| Kya | Kahan |
|---|---|
| Version, size, stats | `index.html` — hero ke `.stats` aur `.pill` |
| Features | `index.html` — `<section id="features">` |
| FAQ | `index.html` — `<section id="faq">` |
| Developer naam/links | `index.html` — `.dev` section |
| Colors | `assets/style.css` — `:root` variables |
| APK link | `assets/app.js` — `CONFIG.apkUrl` |

---

## Note

Elite WhatsApp ek unofficial mod hai. Page par disclaimer already hai — use mat hatao, ye legally aur ethically zaroori hai.


---

## Cloudflare Workers se deploy (naya flow)

Cloudflare ab **Workers Builds** use karta hai, purana Pages nahi. Isliye repo mein `wrangler.jsonc` hona zaroori hai — wo already included hai.

### Dashboard settings

| Field | Value |
|---|---|
| Build command | **(khaali chhodo)** |
| Deploy command | `npx wrangler deploy` *(default, mat badlo)* |
| Preview command | `npx wrangler preview` *(default, mat badlo)* |
| Enable Preview builds | ON *(optional)* |

### `wrangler.jsonc`

```jsonc
{
  "name": "elitewhatsp",
  "compatibility_date": "2026-12-01",
  "assets": {
    "directory": "./",
    "not_found_handling": "404-page"
  }
}
```

`name` badalne se tumhara URL badal jayega: `https://elitewhatsp.<subdomain>.workers.dev`

### Deploy ke baad

Site URL milega jaise `https://elitewhatsp.elitevishal.workers.dev`

Custom domain add karne ke liye: Worker → **Settings** → **Domains & Routes** → **Add custom domain**

---

## Social links

| Kya | Kahan badalna hai |
|---|---|
| Instagram | `index.html` mein `instagram.com/vishaalelite` (4 jagah) |
| Telegram | `index.html` mein `t.me/EV_2x` (4 jagah) |
| Developer naam | `index.html` mein `.dev` section |

Instagram URL: `https://www.instagram.com/vishaalelite?avpt=MWgyZ2lmaGY1dnhjaw==`

---

## Design — light theme

- Background: white / very light green-grey
- Accent: WhatsApp green `#1aa653`
- Instagram: pink gradient `#c13584`
- Fonts: Inter + Plus Jakarta Sans
- Animations: scroll reveal, float, hover lift, button shine
- `prefers-reduced-motion` respect karta hai

Colors badalne ke liye: `assets/style.css` → `:root` variables.
