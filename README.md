# BStation - Platform Video Streaming

Platform video streaming profesional mirip Bstation/Bilibili dengan fitur lengkap termasuk Creator Studio, Admin Panel, dan sistem Premium.

## 🚀 Fitur Utama

### 🎥 Video Streaming
- Video player modern dengan HLS.js support
- Multi-quality streaming (360p, 480p, 720p, 1080p)
- Auto-play dan auto-next episode
- Komentar, like, dan share
- Dark/Light mode

### 👤 Sistem Auth
- Login dengan Email & Password
- OAuth Google & GitHub
- Role-based access (Free, Premium, Creator, Admin)

### 🎨 Creator Studio
- Upload video (MP4, MKV, MOV)
- Upload thumbnail
- Metadata management (title, description, tags, category)
- Dashboard statistik
- Video management

### 🛡️ Admin Panel
- User management (ban/unban)
- Video approval system
- Category management
- Report handling
- Platform analytics

### 💎 Premium System
- Subscription-based model
- Premium content access
- Payment integration (Stripe/Midtrans)
- Ad-free experience

## 🛠️ Teknologi

### Frontend
- **Next.js 15** dengan App Router
- **TypeScript 5**
- **Tailwind CSS 4**
- **Shadcn/UI** components
- **Zustand** untuk state management
- **HLS.js** untuk video streaming

### Backend
- **Next.js API Routes**
- **Prisma ORM** dengan SQLite
- **NextAuth.js v5** untuk auth
- **bcryptjs** untuk password hashing

### Database
- **SQLite** untuk development
- Mudah migrate ke PostgreSQL/MySQL

## 📋 Prerequisites

- Node.js 18+ 
- npm atau yarn
- Git

## 🚀 Instalasi

### 1. Clone Repository
```bash
git clone https://github.com/username/bstation.git
cd bstation
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Copy file `.env.example` ke `.env`:
```bash
cp .env.example .env
```

Edit file `.env`:
```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"

# OAuth Providers
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_ID="your-github-client-id"
GITHUB_SECRET="your-github-client-secret"

# Payment (Optional)
STRIPE_PUBLIC_KEY="pk_test_your-stripe-public-key"
STRIPE_SECRET_KEY="sk_test_your-stripe-secret-key"
```

### 4. Setup Database
```bash
# Push schema ke database
npm run db:push

# Generate Prisma client
npm run db:generate
```

### 5. Jalankan Development Server
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## 📁 Struktur Folder

```
bstation/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API Routes
│   │   │   ├── auth/         # NextAuth endpoints
│   │   │   ├── videos/       # Video API
│   │   │   ├── upload/       # Upload API
│   │   │   └── subscription/ # Subscription API
│   │   ├── admin/            # Admin Panel
│   │   ├── studio/           # Creator Studio
│   │   ├── video/[id]/       # Video Player
│   │   └── auth/signin/      # Auth pages
│   ├── components/           # React Components
│   │   ├── ui/              # Shadcn/UI components
│   │   ├── video-player.tsx # Custom video player
│   │   └── providers.tsx    # Session provider
│   └── lib/                 # Utility libraries
│       ├── db.ts           # Prisma client
│       └── auth.ts         # NextAuth config
├── prisma/
│   └── schema.prisma        # Database schema
├── public/
│   ├── videos/              # Video files
│   └── uploads/             # Thumbnail files
├── vercel.json             # Vercel config
├── netlify.toml           # Netlify config
└── README.md
```

## 🔧 Konfigurasi OAuth

### Google OAuth
1. Kunjungi [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru
3. Enable Google+ API
4. Buat OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

### GitHub OAuth
1. Kunjungi [GitHub Developer Settings](https://github.com/settings/developers)
2. Buat OAuth App baru
3. Set Authorization callback URL: `http://localhost:3000/api/auth/callback/github`

## 💳 Payment Setup (Optional)

### Stripe Integration
1. Buat account di [Stripe](https://stripe.com/)
2. Dapatkan API keys dari dashboard
3. Update environment variables:
   ```env
   STRIPE_PUBLIC_KEY="pk_test_..."
   STRIPE_SECRET_KEY="sk_test_..."
   ```

### Midtrans Integration (Indonesia)
1. Buat account di [Midtrans](https://midtrans.com/)
2. Dapatkan server key dan client key
3. Update environment variables

## 🎬 Video Transcoding

Untuk transcoding video ke HLS format:

### Install FFmpeg
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install ffmpeg

# macOS
brew install ffmpeg

# Windows
# Download dari https://ffmpeg.org/download.html
```

### Script Transcoding
```bash
#!/bin/bash
# transcoding.sh

INPUT_VIDEO=$1
OUTPUT_DIR=$2
VIDEO_ID=$3

# Create different qualities
ffmpeg -i $INPUT_VIDEO \
  -vf scale=640:360 -c:a aac -ar 48000 -b:a 96k -c:v h264 -profile:v main -crf 20 -g 48 -hls_time 4 -hls_playlist_type vod -hls_segment_filename $OUTPUT_DIR/${VIDEO_ID}_360p_%03d.ts $OUTPUT_DIR/${VIDEO_ID}_360p.m3u8

ffmpeg -i $INPUT_VIDEO \
  -vf scale=854:480 -c:a aac -ar 48000 -b:a 128k -c:v h264 -profile:v main -crf 20 -g 48 -hls_time 4 -hls_playlist_type vod -hls_segment_filename $OUTPUT_DIR/${VIDEO_ID}_480p_%03d.ts $OUTPUT_DIR/${VIDEO_ID}_480p.m3u8

ffmpeg -i $INPUT_VIDEO \
  -vf scale=1280:720 -c:a aac -ar 48000 -b:a 128k -c:v h264 -profile:v main -crf 20 -g 48 -hls_time 4 -hls_playlist_type vod -hls_segment_filename $OUTPUT_DIR/${VIDEO_ID}_720p_%03d.ts $OUTPUT_DIR/${VIDEO_ID}_720p.m3u8

ffmpeg -i $INPUT_VIDEO \
  -vf scale=1920:1080 -c:a aac -ar 48000 -b:a 192k -c:v h264 -profile:v main -crf 20 -g 48 -hls_time 4 -hls_playlist_type vod -hls_segment_filename $OUTPUT_DIR/${VIDEO_ID}_1080p_%03d.ts $OUTPUT_DIR/${VIDEO_ID}_1080p.m3u8
```

## 🚀 Deployment

### Vercel Deployment
1. Push code ke GitHub
2. Connect repository ke Vercel
3. Setup environment variables di Vercel dashboard
4. Deploy

```bash
# Deploy manual
vercel --prod
```

### Netlify Deployment
1. Push code ke GitHub
2. Connect repository ke Netlify
3. Setup build command: `npm run build`
4. Setup publish directory: `.next`
5. Setup environment variables

### Manual Deployment
```bash
# Build
npm run build

# Start production server
npm start
```

## 📊 API Documentation

### Authentication
- `POST /api/auth/signin` - Login user
- `POST /api/auth/signup` - Register user
- `GET /api/auth/session` - Get current session

### Videos
- `GET /api/videos` - Get all videos
- `POST /api/videos` - Create new video
- `GET /api/videos/[id]` - Get specific video
- `PUT /api/videos/[id]` - Update video
- `DELETE /api/videos/[id]` - Delete video

### Upload
- `POST /api/upload` - Upload video with transcoding

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create new category

### Subscription
- `POST /api/subscription` - Create subscription
- `GET /api/subscription?userId=xxx` - Check subscription status

## 🔒 Security Features

- Password hashing dengan bcryptjs
- CSRF protection dengan NextAuth
- Input validation dan sanitization
- File upload security
- Rate limiting (dapat ditambahkan)
- HTTPS enforcement di production

## 🎨 Customization

### Theming
Edit `tailwind.config.js` untuk custom theme:
```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          // Custom colors
        }
      }
    }
  }
}
```

### Components
Semua components menggunakan Shadcn/UI, dapat dikustomisasi di:
- `src/components/ui/` - Base components
- `src/components/` - Custom components

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   ```bash
   npm run db:push
   ```

2. **NextAuth Session Issues**
   - Check NEXTAUTH_URL dan NEXTAUTH_SECRET
   - Pastikan callback URLs benar

3. **Video Upload Issues**
   - Check folder permissions
   - Verify max file size settings

4. **FFmpeg Not Found**
   - Install FFmpeg sesuai OS
   - Update PATH environment variable

## 🤝 Contributing

1. Fork repository
2. Buat feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push ke branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📄 License

MIT License - lihat [LICENSE](LICENSE) file untuk details.

## 🆘 Support

Jika ada pertanyaan atau issues:
- Open GitHub Issue
- Email: support@bstation.com
- Discord: [Join Community](https://discord.gg/bstation)

---

**BStation** - Platform Video Streaming Terbaik 🚀