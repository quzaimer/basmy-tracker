# 🚀 PANDUAN CEPAT - MULA GUNA DALAM 5 MINIT!

## Step 1: Install Node.js

Kalau belum ada Node.js:
1. Pergi ke https://nodejs.org/
2. Download versi LTS (Long Term Support)
3. Install seperti biasa
4. Verify dengan buka terminal dan taip:
   ```bash
   node --version
   ```
   Sepatutnya keluar nombor versi (cth: v18.17.0)

## Step 2: Setup Project

1. **Extract project folder** ini ke mana-mana tempat (cth: Desktop)

2. **Buka terminal/command prompt**
   - Windows: Tekan `Win + R`, taip `cmd`, Enter
   - Mac: Tekan `Cmd + Space`, taip `terminal`, Enter
   - Linux: `Ctrl + Alt + T`

3. **Navigate ke folder project**
   ```bash
   cd path/ke/basmy-tracker
   ```
   Contoh untuk Windows:
   ```bash
   cd C:\Users\NamaAnda\Desktop\basmy-tracker
   ```

4. **Install dependencies** (buat SEKALI je)
   ```bash
   npm install
   ```
   ⏳ Tunggu 1-2 minit... akan download semua library yang diperlukan

## Step 3: Run Project

```bash
npm run dev
```

Tunggu sikit, lepas tu akan keluar mesej macam ni:
```
  VITE v5.0.0  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

## Step 4: Buka di Browser

1. Buka Chrome/Firefox/Safari/Edge
2. Pergi ke: **http://localhost:5173**
3. DONE! 🎉

Anda sepatutnya nampak peta dengan bas-bas bergerak!

## 🎯 Apa Yang Boleh Buat?

1. **Tengok semua bas** - Zoom in/out peta
2. **Klik pada bas** - Nampak maklumat detail
3. **Filter laluan** - Pilih dropdown kat header
4. **Tunggu 30 saat** - Data auto-update

## 🛑 Nak Stop Server?

Dalam terminal, tekan: `Ctrl + C`

## 🔄 Nak Run Lagi?

Buka terminal balik dalam folder project dan:
```bash
npm run dev
```

## ❓ Ada Masalah?

### "Command not found: npm"
- Node.js belum install atau belum masuk PATH
- Install Node.js dari https://nodejs.org/

### "Cannot find module"
- Run `npm install` dulu

### "Port 5173 is already in use"
- Ada server lain running
- Stop server lain atau close terminal lama

### Map tak keluar
- Check internet connection
- Check browser console (F12) untuk error

### Tiada bas nampak
- Normal kalau bas memang tak beroperasi masa tu
- Cuba lagi masa operasi bas (pagi/petang)

## 📱 Nak Test di Phone?

1. Pastikan phone dan computer dalam WiFi yang sama
2. Check IP address computer
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig`
3. Di phone browser, pergi ke: `http://[IP-ADDRESS]:5173`
   - Contoh: `http://192.168.1.100:5173`

## 🌐 Nak Deploy Online?

Ikut bahagian **Deployment** dalam README.md untuk host di:
- Netlify (percuma)
- Vercel (percuma)
- GitHub Pages (percuma)

## 💡 Tips

- Server development akan auto-reload bila anda edit code
- Check terminal untuk error messages
- Browser console (F12) untuk debug

---

Selamat mencuba! Kalau ada masalah, semak README.md untuk details lagi. 🚀
