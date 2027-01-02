# Pabitra Technology — Isolated Backend (`/backend/`)

Standalone Node.js + Express backend for **Pabitra Technology** featuring:
- **Form & Lead Storage (`backend/data/*.json`)** + automatic **Nodemailer** email alerts to `analyticspabitratech@gmail.com`
- **Live SEO Audit Engine** (`/api/leads` with `website_url` + `/api/admin/seo-audit`)
- **Encrypted Admin Panel (`/admin`)** using `crypto.scryptSync` salted password hashing & HMAC-SHA256 `HttpOnly` session cookies
- **Tiptap Rich-Text Blog CMS** (`/api/blogs`, `/api/admin/blogs`)
- **Nodemailer Email Campaign Studio** (`/api/admin/campaigns/send`)

---

## 1. Local Development
```bash
cd backend
npm install
cp .env.example .env
# Set SMTP_PASS (Gmail App Password) and ADMIN_INITIAL_PASSWORD in .env
node server.js
```
- Backend API: `http://localhost:4100/api/health`
- Admin Panel: `http://localhost:4100/admin`

---

## 2. Isolated VPS Deployment (Without Touching Other Websites)

### Step A — Check Available Ports on Your VPS
SSH into your VPS and check which ports are already in use:
```bash
ss -tulpn | grep LISTEN
```
Pick any unused port (for example `4100`, `4200`, or `5100`).

### Step B — Upload Only `/backend/` to Your VPS
```bash
mkdir -p /var/www/pabitratech-backend
# Upload the backend/ folder into /var/www/pabitratech-backend
cd /var/www/pabitratech-backend
npm install --omit=dev
cp .env.example .env
nano .env
# Update PORT (to your free port), SESSION_SECRET, ADMIN_INITIAL_PASSWORD, and SMTP_PASS
```

### Step C — Run Only the Backend with PM2 (Isolated Process)
```bash
npm install -g pm2
pm2 start server.js --name pabitratech-backend
pm2 save
pm2 startup
```

### Step D — Optional Separate Nginx Subdomain (`api.pabitratechnology.com`)
Create a separate Nginx server block (`/etc/nginx/sites-available/api.pabitratechnology.com`) so existing websites are untouched:
```nginx
server {
    listen 80;
    server_name api.pabitratechnology.com;

    location / {
        proxy_pass http://127.0.0.1:4100;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```
Enable and secure with SSL:
```bash
ln -s /etc/nginx/sites-available/api.pabitratechnology.com /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx
certbot --nginx -d api.pabitratechnology.com
```
