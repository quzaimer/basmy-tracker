# 🌐 DEPLOYMENT GUIDE - Host Project Anda Online

Guide lengkap untuk deploy BAS.MY Tracker ke internet secara PERCUMA!

## 📋 Table of Contents
1. [Netlify (Recommended)](#netlify)
2. [Vercel](#vercel)
3. [GitHub Pages](#github-pages)
4. [Railway](#railway)

---

## 1️⃣ Netlify (RECOMMENDED - Paling Mudah!)

### Kenapa Netlify?
- ✅ 100% percuma
- ✅ Setup 2 minit je
- ✅ Auto-deploy bila push ke GitHub
- ✅ Custom domain support
- ✅ HTTPS automatic

### Cara Deploy:

#### A. Preparation (Buat Sekali Je)

1. **Create GitHub Account** (kalau belum ada)
   - Pergi https://github.com
   - Sign up percuma

2. **Install Git** (kalau belum ada)
   - Download: https://git-scm.com/downloads
   - Install ikut wizard

3. **Create GitHub Repository**
   - Login GitHub
   - Klik "New repository"
   - Nama: `basmy-tracker` (atau nama lain)
   - Public atau Private (pilih ikut suka)
   - Klik "Create repository"

4. **Push Code ke GitHub**
   Buka terminal dalam folder project:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/basmy-tracker.git
   git push -u origin main
   ```
   Ganti `USERNAME` dengan GitHub username anda

#### B. Deploy ke Netlify

1. **Pergi ke Netlify**
   - https://www.netlify.com/
   - Klik "Sign up" atau "Log in"
   - Login dengan GitHub account

2. **Import Project**
   - Klik "Add new site" → "Import an existing project"
   - Pilih "GitHub"
   - Cari repository `basmy-tracker`
   - Klik repository tersebut

3. **Configure Build Settings**
   ```
   Build command: npm run build
   Publish directory: dist
   ```
   Netlify akan auto-detect Vite, tapi double-check je

4. **Deploy!**
   - Klik "Deploy site"
   - Tunggu 1-2 minit
   - DONE! Site anda dah live! 🎉

5. **Dapatkan URL**
   - Netlify akan bagi random URL: `random-name-123.netlify.app`
   - Boleh custom nama dalam Site settings

### Update Site (Bila Ada Changes)

Senang je - push ke GitHub:
```bash
git add .
git commit -m "Update features"
git push
```
Netlify akan auto-deploy! ✨

---

## 2️⃣ Vercel (Alternative to Netlify)

### Cara Deploy:

1. **Pergi ke Vercel**
   - https://vercel.com/
   - Sign up dengan GitHub

2. **Import Project**
   - Klik "Add New" → "Project"
   - Import dari GitHub
   - Pilih repository `basmy-tracker`

3. **Configure**
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   ```

4. **Deploy**
   - Klik "Deploy"
   - Tunggu sikit
   - Done! URL: `basmy-tracker.vercel.app`

---

## 3️⃣ GitHub Pages (Free Static Hosting)

### Cara Deploy:

1. **Update vite.config.js**
   Tambah `base`:
   ```javascript
   export default defineConfig({
     base: '/basmy-tracker/', // nama repo anda
     plugins: [react()],
     // ... rest of config
   })
   ```

2. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Update package.json**
   Tambah scripts:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Pergi ke repository settings di GitHub
   - Section "Pages"
   - Source: `gh-pages` branch
   - Save

6. **Access**
   - URL: `https://USERNAME.github.io/basmy-tracker/`

---

## 4️⃣ Railway (Supports Backend If Needed)

### Cara Deploy:

1. **Pergi Railway**
   - https://railway.app/
   - Sign up dengan GitHub

2. **Create New Project**
   - Klik "New Project"
   - Select "Deploy from GitHub repo"
   - Pilih repository

3. **Configure**
   Railway auto-detect Vite
   - Build Command: `npm run build`
   - Start Command: `npm run preview`

4. **Deploy**
   - Railway akan auto-deploy
   - Generate public URL

---

## 🎨 Custom Domain (Optional)

### Netlify/Vercel
1. Beli domain dari Namecheap/GoDaddy
2. Dalam Netlify/Vercel settings:
   - Domain management
   - Add custom domain
   - Follow DNS setup instructions

### Contoh Custom Domain
- `basmy.com`
- `tracker.basmy.com`
- `bus.yourname.com`

---

## 🔒 Environment Variables (If Needed)

Kalau ada API keys atau secrets:

### Netlify
1. Site settings → Build & deploy → Environment
2. Add variable: `VITE_API_KEY=your-key`

### Vercel
1. Project settings → Environment Variables
2. Add variable

### Code
```javascript
const apiKey = import.meta.env.VITE_API_KEY;
```

---

## 📊 Monitoring & Analytics

### Add Google Analytics

1. **Get tracking ID** dari Google Analytics

2. **Update index.html**:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_MEASUREMENT_ID');
   </script>
   ```

---

## 🚀 Performance Tips

### 1. Enable Compression
Netlify/Vercel auto-enable Gzip/Brotli

### 2. Lazy Loading
```javascript
const BusMap = lazy(() => import('./components/BusMap'));
```

### 3. Code Splitting
Vite automatically code-splits

### 4. Image Optimization
```bash
npm install vite-plugin-imagemin -D
```

---

## 🔧 Troubleshooting

### Build Failed
1. Check build logs
2. Verify all dependencies in package.json
3. Test locally: `npm run build`

### 404 Errors (SPA Routing)
Add `_redirects` file in public folder:
```
/*    /index.html   200
```

### API CORS Issues
1. Check API allows your domain
2. Use proxy in production if needed
3. Contact API provider

### Slow Loading
1. Check bundle size
2. Enable lazy loading
3. Optimize images
4. Use CDN

---

## 📱 PWA (Progressive Web App) - Optional

Nak buat app boleh install di phone?

### Install Vite PWA Plugin
```bash
npm install vite-plugin-pwa -D
```

### Update vite.config.js
```javascript
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'BAS.MY Tracker',
        short_name: 'BAS.MY',
        description: 'Real-time bus tracking',
        theme_color: '#667eea',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
```

---

## ✅ Post-Deployment Checklist

- [ ] Site loads properly
- [ ] Map displays correctly
- [ ] Real-time data updates
- [ ] All routes work
- [ ] Mobile responsive
- [ ] HTTPS enabled
- [ ] Custom domain (if applicable)
- [ ] Analytics working
- [ ] Error monitoring setup

---

## 🎯 Recommended Workflow

### Development
```bash
npm run dev      # Local testing
```

### Testing
```bash
npm run build    # Test build
npm run preview  # Test production build
```

### Deploy
```bash
git push         # Auto-deploy via Netlify/Vercel
```

---

## 📈 Cost Breakdown (All Free Tier)

| Platform | Free Tier | Bandwidth | Build Minutes |
|----------|-----------|-----------|---------------|
| Netlify | Yes | 100GB/month | 300 min/month |
| Vercel | Yes | 100GB/month | 6000 min/month |
| GitHub Pages | Yes | 100GB/month | Unlimited |
| Railway | Yes (with limits) | Limited | Limited |

**Recommendation**: Netlify atau Vercel (paling generous free tier)

---

## 🆘 Need Help?

1. Check deployment logs
2. Google error message
3. Check platform documentation:
   - [Netlify Docs](https://docs.netlify.com/)
   - [Vercel Docs](https://vercel.com/docs)
   - [Vite Docs](https://vitejs.dev/guide/static-deploy)

---

Selamat deploy! Mana-mana platform pun okay, tapi Netlify paling recommended untuk beginners. 🚀
