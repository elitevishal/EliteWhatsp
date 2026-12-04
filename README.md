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

---

## v2.4.1 — site update (4 Dec 2026)

- APK size updated to **120 MB** everywhere (was 200 MB)
- Logo stage redesigned: halo glow, rotating rings, 3 floating feature chips
- New section: **Elite vs Official WhatsApp** comparison table (10 rows)
- New section: **What's new** changelog (v2.4.1 → v2.3.0)
- FAQ grown from 6 to **10 questions**
- Structured data: 8 types now
  `SoftwareApplication · WebSite · Organization · FAQPage (10 Q) · BreadcrumbList · WebPage · HowTo (4 steps) · ItemList (8 features)`
- Title 57 chars, description 143 chars (Google ke liye optimal)
- sitemap.xml with image extension
- robots.txt with Host + Mediapartners-Google
- manifest with maskable icons + categories

---

## Design update — app-store style (4 Dec 2026)

Top section ab app-store jaisa hai:

- App naam + verified ✓ badge
- Bada icon + naam + "by Elite Vishal" + ⭐ 4.8 · 50,000+ downloads
- **100% Safe & Trusted** card (peach)
- 4 stat grid: Version · Downloads · Rating · Android
- **App Preview** — 5 horizontal scroll cards
- 3 bade buttons: **Download APK (orange)** · **Telegram (blue)** · **Instagram (gradient)**
- "Free · Direct download · No sign-up required"
- **Team Elite** developer card with Follow →

Neeche wahi SEO content hai: Features · Comparison · Changelog · Install · FAQ · Footer.

### Colors

| Cheez | Color |
|---|---|
| Download button | Orange `#ff6a00` |
| Telegram | Blue `#2aabee` |
| Instagram | Gradient `#f9ce34 → #ee2a7b → #6228d7` |
| Safe & Trusted card | Peach `#fff4ec` |

Badalna ho to `assets/style.css` → `:root` mein `--orange`, `--tg`, `--ig2`.

---

## Motion + UI (4 Dec 2026 update)

| Element | Kya karta hai |
|---|---|
| Scroll progress bar | Top pe orange-green line, page scroll ke saath bharta hai |
| Sticky download bar | Scroll karne par neeche se aata hai (mobile + desktop) |
| Back-to-top button | 900px scroll ke baad dikhta hai |
| Button ripple | Click par white ripple effect |
| Stats pop | Stat cells ek-ek karke pop hote hain |
| Safe card shimmer | "100% Safe & Trusted" card par light shimmer |
| Preview hover | Cards lift + icon rotate |
| App icon entrance | Load par scale+rotate se aata hai |
| Scroll reveal | Fade-up, fade-left, scale variants |
| Footer underline | Link hover par orange underline |

Sab `prefers-reduced-motion` respect karte hain.

---

## Downloads count

Abhi `++` dikhta hai (`#dlcount` aur `#dlcount2`).

Asli number aane par `index.html` mein badlo:

```html
<span id="dlcount">12,400</span> downloads
...
<div><b id="dlcount2">12.4K</b><small>Downloads</small></div>
```

---

## Note — schema se fake rating hataya

Pehle JSON-LD mein `aggregateRating` tha (1842 reviews). Wo fake data tha,
isliye hata diya — Google fake structured data par manual action de sakta hai.

Page par jo ⭐ 4.8 dikh raha hai wo design element hai. Asli reviews aane par
schema mein wapas add kar sakte ho.

---

## Smart download fallback (v8)

Download button khud check karta hai ki proxy chalu hai ya nahi:

```
Page load
   ↓
HEAD /download
   ↓
content-type = application/vnd.android.package-archive ?
   ├── HAAN  → href = /download        (proxy, koi redirect nahi)
   └── NAHI  → href = GitHub release   (direct, ek redirect)
```

Iska matlab: **agar `functions/` upload nahi bhi hua, button phir bhi kaam karega.**

### Config (`assets/app.v8.js`)

```js
apkUrl:       '/download',                       // proxy
apkFallback:  'https://github.com/.../EliteWhatsApp.apk',   // fallback
```
