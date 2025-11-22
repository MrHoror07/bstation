# 🚀 Deploy BStation ke GitHub - MrHoror07

## 📋 Langkah-Langkah Deploy

### 1. Buat Repository di GitHub
1. **Login ke GitHub**: https://github.com/login
2. **Buat Repository Baru**: Klik tombol **"New"** (hijau) di kanan atas
3. **Setup Repository**:
   - Repository name: `bstation`
   - Description: `Professional video streaming platform mirip Bstation`
   - Pilih **Public** atau **Private**
   - **JANGAN CENTANG** "Add a README file" (karena sudah ada)
   - **JANGAN CENTANG** "Add .gitignore"
   - **JANGAN CENTANG** "Choose a license"
4. Klik **"Create repository"**

### 2. Copy Repository URL
Setelah repository dibuat, GitHub akan menampilkan URL. Copy **HTTPS URL**:
```
https://github.com/MrHoror07/bstation.git
```

### 3. Push ke GitHub (Terminal)
Buka terminal di direktori project dan jalankan:

```bash
# Jika sudah ada remote, hapus dulu
git remote remove origin

# Tambahkan remote baru dengan username Anda
git remote add origin https://github.com/MrHoror07/bstation.git

# Push ke GitHub
git push -u origin main
```

### 4. Authentication
GitHub akan meminta:
- **Username**: MrHoror07
- **Password**: Gunakan **Personal Access Token** bukan password

#### Membuat Personal Access Token:
1. Pergi ke GitHub Settings: https://github.com/settings/tokens
2. Klik **"Generate new token"** → **"Generate new token (classic)"**
3. Beri nama: `bstation-deploy`
4. Pilih expiration: `90 days`
5. Centang: `repo` (Full control of private repositories)
6. Klik **"Generate token"**
7. **Copy token** (hanya muncul sekali!)

### 5. Push dengan Token
```bash
# Saat diminta password, masukkan token yang sudah di-copy
git push -u origin main
```

## 🎯 Setelah Push Berhasil

### Repository Anda akan ada di:
https://github.com/MrHoror07/bstation

### Langkah Selanjutnya:

#### 1. Deploy ke Vercel (Recommended)
1. Kunjungi: https://vercel.com/new
2. Import repository: `MrHoror07/bstation`
3. Vercel akan otomatis:
   - Mendeteksi Next.js project
   - Setup build command: `npm run build`
   - Setup output directory: `.next`
4. Setup **Environment Variables**:
   ```
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXTAUTH_SECRET=generate-random-string
   DATABASE_URL=sqlite:///tmp/dev.db
   ```
5. Klik **"Deploy"**

#### 2. Setup OAuth Credentials

##### Google OAuth:
1. Kunjungi: https://console.cloud.google.com
2. Buat project baru: `bstation`
3. Enable **Google+ API**
4. Buat **OAuth 2.0 Credentials**
5. Authorized redirect URI: `https://your-domain.vercel.app/api/auth/callback/google`
6. Copy Client ID & Client Secret ke Vercel environment

##### GitHub OAuth:
1. Kunjungi: https://github.com/settings/developers
2. Buat **OAuth App** baru
3. Application name: `BStation`
4. Homepage URL: `https://your-domain.vercel.app`
5. Authorization callback URL: `https://your-domain.vercel.app/api/auth/callback/github`
6. Copy Client ID & Client Secret ke Vercel environment

#### 3. Production Database (Optional)
Untuk production, ganti SQLite dengan PostgreSQL:
1. Buat database di [Supabase](https://supabase.com) (gratis)
2. Update DATABASE_URL di environment variables
3. Jalankan migration: `npm run db:push`

## 🔧 Troubleshooting

### Error: "could not read Username"
**Solution**: Gunakan Personal Access Token, bukan password GitHub

### Error: "Permission denied"
**Solution**: Pastikan token memiliki permission `repo`

### Error: "remote already exists"
**Solution**: 
```bash
git remote remove origin
git remote add origin https://github.com/MrHoror07/bstation.git
```

### Error: "failed to push"
**Solution**: 
```bash
git pull origin main --allow-unrelated-histories
git push origin main
```

## 🎉 Hasil Akhir

Setelah berhasil:
- ✅ Repository GitHub aktif: https://github.com/MrHoror07/bstation
- ✅ Source code ter-upload lengkap
- ✅ Siap untuk deploy ke Vercel/Netlify
- ✅ Documentation lengkap tersedia

## 📱 Quick Deploy Commands

```bash
# Setup awal
git remote add origin https://github.com/MrHoror07/bstation.git
git branch -M main

# Push dengan token (saat diminta password, masukkan token)
git push -u origin main

# Deploy ke Vercel (setelah repository ada di GitHub)
vercel --prod
```

---

**Selamat! BStation Anda siap go live!** 🚀

Repository: https://github.com/MrHoror07/bstation
Documentation: Lihat file README.md, DEPLOYMENT.md, DEVELOPMENT.md