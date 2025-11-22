#!/bin/bash

# GitHub Deployment Script for BStation
echo "🚀 BStation GitHub Deployment Script"
echo "=================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git repository not found. Initializing..."
    git init
fi

# Check current branch
CURRENT_BRANCH=$(git branch --show-current)
echo "📍 Current branch: $CURRENT_BRANCH"

# Add all files
echo "📦 Adding files to Git..."
git add .

# Commit changes
echo "💾 Committing changes..."
git commit -m "deploy: Ready for GitHub deployment

🎯 BStation - Professional Video Platform

✨ Complete Implementation:
- Modern UI/UX with Bstation-inspired design
- Authentication system (NextAuth v5 + OAuth)
- Advanced video player (HLS.js + multi-quality)
- Creator Studio with upload management
- Admin Panel with comprehensive controls
- Premium subscription system
- Complete API endpoints
- Database schema with relationships
- Deployment configurations
- Full documentation

🛠️ Tech Stack:
- Next.js 15 + TypeScript 5
- Tailwind CSS 4 + Shadcn/UI
- Prisma ORM + SQLite
- NextAuth.js v5
- HLS.js for streaming

🚀 Ready for deployment to:
- Vercel (recommended)
- Netlify
- Any Node.js hosting

📚 Complete documentation included"

# Check if remote exists
if ! git remote get-url origin 2>/dev/null; then
    echo "⚠️  No remote repository found."
    echo ""
    echo "📋 Setup Instructions:"
    echo "1. Buat repository baru di GitHub: https://github.com/new"
    echo "2. Beri nama: bstation (atau nama yang Anda inginkan)"
    echo "3. Copy repository URL (HTTPS)"
    echo "4. Jalankan perintah berikut (ganti USERNAME):"
    echo ""
    echo "   git remote add origin https://github.com/USERNAME/bstation.git"
    echo "   git branch -M main"
    echo "   git push -u origin main"
    echo ""
    echo "🔗 Atau ikuti panduan lengkap di DEPLOYMENT.md"
else
    echo "✅ Remote repository found"
    echo "🚀 Pushing to GitHub..."
    
    # Push to GitHub
    git push -u origin main
    
    if [ $? -eq 0 ]; then
        echo "🎉 Successfully pushed to GitHub!"
        echo ""
        echo "📋 Next Steps:"
        echo "1. Setup OAuth credentials (Google & GitHub)"
        echo "2. Deploy ke Vercel atau Netlify"
        echo "3. Configure environment variables"
        echo "4. Test semua fitur"
        echo ""
        echo "📚 Baca DEPLOYMENT.md untuk panduan lengkap"
    else
        echo "❌ Failed to push to GitHub"
        echo "💡 Pastikan Anda memiliki akses ke repository"
    fi
fi

echo ""
echo "🌟 Repository Status:"
echo "📁 Total files: $(find . -type f | wc -l)"
echo "📊 Repository size: $(du -sh . | cut -f1)"
echo "🔗 Current commit: $(git rev-parse --short HEAD)"
echo ""
echo "✨ BStation siap untuk deployment!"