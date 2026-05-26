# hari_om_soseeks

Hari Om Furnishing House — furnishing shop website demo (Durg, Chhattisgarh). Inspired by [Lekhsons / Furnishing Studio](https://www.lekhsons.com/). Preview: **https://hariomdemo.soseeks.com**.

## Features

- **Landing page** — Hero, dynamic featured collections, weekly specials, categories, story, newsletter
- **Dynamic homepage** — Featured & special products loaded via `/api/spotlight` (admin-controlled in production)
- **Gallery** — Category filters, masonry grid, lazy loading, “load more” (handles 100+ images/week)
- **Admin demo** — Bulk upload (up to 100 images), category assignment, featured/special toggles
- **Contact** — Store info, WhatsApp, map placeholder
- **Mobile-first** — Responsive layout, sticky header, WhatsApp FAB

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (optional future animations)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Production Build

```bash
npm run build
npm start
```

## Deploy to hariomdemo.soseeks.com

1. Build on server or CI: `npm run build`
2. Run with PM2 or systemd: `npm start` (port 3000)
3. Point Nginx/reverse proxy to the Node process
4. Set `server_name hariomdemo.soseeks.com` and SSL (Let's Encrypt)

### Example Nginx snippet

```nginx
server {
    listen 443 ssl;
    server_name hariomdemo.soseeks.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Demo vs Production

| Demo (now) | Production (recommended) |
|------------|--------------------------|
| JSON + localStorage for gallery | PostgreSQL + S3/Cloudinary |
| Client-side bulk upload | Secure admin with auth |
| Static featured flags in JSON | CMS admin updates homepage |
| Placeholder contact details | Client’s real address & phone |

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/gallery` | Category gallery |
| `/admin` | Upload & spotlight demo |
| `/contact` | Store contact |

## Client Talking Points

1. More modern, premium look than reference site
2. Weekly 100+ image uploads — bulk admin + categories
3. Homepage featured/special products change without coding
4. WhatsApp & Instagram ready for social traffic
