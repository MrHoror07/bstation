# 🚀 Deploy BStation ke GitHub

## Langkah 1: Buat Repository di GitHub

1. Login ke [GitHub](https://github.com)
2. Klik tombol **"New"** di kanan atas
3. Beri nama repository: `bstation` (atau nama yang Anda inginkan)
4. Pilih **Public** atau **Private**
5. **Jangan centang** "Add a README file" (karena sudah ada)
6. Klik **"Create repository"**

## Langkah 2: Connect dan Push ke GitHub

Setelah repository dibuat, GitHub akan menampilkan quick setup. Gunakan perintah berikut:

```bash
# Ganti USERNAME dengan username GitHub Anda
git remote add origin https://github.com/USERNAME/bstation.git
git branch -M main
git push -u origin main
```

## Langkah 3: Deploy ke Vercel (Opsional)

### Cara 1: Melalui Vercel Dashboard
1. Login ke [Vercel](https://vercel.com)
2. Klik **"Add New..."** → **"Project"**
3. Import repository GitHub `bstation`
4. Vercel akan otomatis mendeteksi Next.js project
5. Setup environment variables:
   - `NEXTAUTH_URL`: https://your-domain.vercel.app
   - `NEXTAUTH_SECRET`: Generate random string
   - `GOOGLE_CLIENT_ID`: Dari Google Cloud Console
   - `GOOGLE_CLIENT_SECRET`: Dari Google Cloud Console
   - `GITHUB_ID`: Dari GitHub OAuth App
   - `GITHUB_SECRET`: Dari GitHub OAuth App
6. Klik **"Deploy"**

### Cara 2: Melalui Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login ke Vercel
vercel login

# Deploy
vercel --prod
```

## Langkah 4: Deploy ke Netlify (Opsional)

### Cara 1: Melalui Netlify Dashboard
1. Login ke [Netlify](https://netlify.com)
2. Klik **"Add new site"** → **"Import an existing project"**
3. Connect ke GitHub
4. Pilih repository `bstation`
5. Setup build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Setup environment variables
7. Klik **"Deploy site"**

## Langkah 5: Setup Environment Variables

### Untuk Development (.env)
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_ID="your-github-client-id"
GITHUB_SECRET="your-github-client-secret"
```

### Untuk Production (Vercel/Netlify)
- `NEXTAUTH_URL`: https://your-domain.com
- `NEXTAUTH_SECRET`: Generate dengan `openssl rand -base64 32`
- OAuth credentials dari Google Cloud Console & GitHub

## 🎉 Selesai!

Setelah deploy, Anda bisa:
- Akses website melalui URL yang diberikan
- Setup OAuth credentials untuk Google & GitHub
- Konfigurasi payment gateway (Stripe/Midtrans)
- Upload video pertama Anda!

## 🔗 Useful Links

- **GitHub Repository**: https://github.com/USERNAME/bstation
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Netlify Dashboard**: https://app.netlify.com
- **Google Cloud Console**: https://console.cloud.google.com
- **GitHub Developer Settings**: https://github.com/settings/developers

## 🛠️ Troubleshooting

### Jika deploy gagal:
1. Pastikan semua dependencies terinstall: `npm install`
2. Check build errors: `npm run build`
3. Pastikan environment variables benar
4. Clear Next.js cache: `rm -rf .next`

### Jika auth tidak berfungsi:
1. Check NEXTAUTH_URL (harus exact URL)
2. Verify OAuth callback URLs
3. Pastikan NEXTAUTH_SECRET ada

### Jika video upload tidak berfungsi:
1. Check folder permissions
2. Pastikan FFmpeg terinstall (untuk production)
3. Verify max file size settings

---

🚀 **Selamat! BStation Anda siap digunakan!**