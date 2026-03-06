# Travis Ling — Portfolio

A dark, minimal professional portfolio built with **React + Vite + Hono** deployed on **Cloudflare Workers**.

---

## 🚀 Quick Start

### 1. Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Cloudflare account](https://dash.cloudflare.com/sign-up) (free)
- Wrangler CLI authenticated

### 2. Scaffold the Cloudflare template

```bash
npm create cloudflare@latest -- travis-portfolio \
  --template=cloudflare/templates/react-vite-hono
cd travis-portfolio
```

### 3. Replace with portfolio files

Copy all files from this folder into the scaffolded project, overwriting the defaults:

```
src/App.tsx        ← main portfolio component
src/main.tsx       ← React entry point
src/index.css      ← global styles + theme
worker/index.ts    ← Hono API worker
index.html         ← HTML shell
public/favicon.svg ← custom favicon
wrangler.toml      ← Cloudflare config
```

### 4. Install dependencies

```bash
npm install
```

### 5. Run locally

```bash
npm run dev
```

Opens at `http://localhost:5173` — hot reload included.

---

## ☁️ Deploy to Cloudflare

### Authenticate Wrangler (first time only)

```bash
npx wrangler login
```

### Deploy

```bash
npm run deploy
```

Your site will be live at:
`https://travis-ling-portfolio.<your-subdomain>.workers.dev`

### Custom Domain (optional)

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Workers & Pages → your worker → Settings → Triggers
3. Add a custom domain (e.g. `travisling.dev`)

---

## 🗂️ Project Structure

```
travis-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.tsx         ← all portfolio sections & data
│   ├── main.tsx
│   └── index.css       ← CSS variables & global styles
├── worker/
│   └── index.ts        ← Hono backend (API routes + static asset serving)
├── index.html
├── package.json
├── vite.config.ts
├── wrangler.toml
└── tsconfig.json
```

---

## ✏️ Customization

All content lives in **`src/App.tsx`** at the top of the file — just edit the data arrays:

| Variable         | What it controls             |
|------------------|------------------------------|
| `EXPERIENCE`     | Job history + bullet points  |
| `SKILL_GROUPS`   | Technical skill categories   |
| `CERTS`          | Certifications list          |
| `NAV_LINKS`      | Navigation items             |

Theme colors are in **`src/index.css`** under `:root { ... }`.

---

## 🔧 API Routes (Hono Worker)

| Route              | Response                        |
|--------------------|---------------------------------|
| `GET /api/health`  | `{ status: "ok", timestamp }` |
| `GET /api/contact-info` | Contact details JSON      |
| `GET *`            | Serves static React app         |

Add new API routes in `worker/index.ts`.
