# BStation Development Guide

## 🛠️ Development Setup

### Quick Start
```bash
# Clone and setup
git clone <repository-url>
cd bstation
./setup.sh

# Start development
npm run dev
```

### Manual Setup
```bash
# Install dependencies
npm install

# Setup database
npm run db:push

# Create directories
mkdir -p public/videos public/uploads db

# Copy environment file
cp .env.example .env

# Start dev server
npm run dev
```

## 🏗️ Project Architecture

### Database Schema
```
Users (FREE, PREMIUM, CREATOR, ADMIN)
├── Videos (APPROVED, PENDING, REJECTED, PROCESSING)
│   ├── Transcoded (360p, 480p, 720p, 1080p)
│   ├── Comments
│   ├── Likes
│   ├── Views
│   └── Reports
├── Categories
├── Subscriptions (MONTHLY, YEARLY)
└── Sessions, Accounts, VerificationTokens
```

### API Routes Structure
```
/api/
├── auth/[...nextauth]/     # NextAuth.js
├── videos/                 # CRUD videos
├── categories/             # CRUD categories
├── upload/                 # Video upload & transcoding
├── subscription/           # Premium subscriptions
└── users/                 # User management
```

### Component Hierarchy
```
src/components/
├── ui/                     # Shadcn/UI base components
├── video-player.tsx       # Custom HLS video player
├── providers.tsx          # Session & context providers
└── layout/                # Layout components
```

## 🔧 Development Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint

# Database
npm run db:push          # Push schema changes
npm run db:generate      # Generate Prisma client
npm run db:studio        # Open Prisma Studio
npm run db:seed          # Seed database (if available)

# Testing (when implemented)
npm run test             # Run tests
npm run test:watch       # Watch mode
```

## 🎨 UI/UX Guidelines

### Design System
- **Colors**: Primary blue (#3B82F6), Secondary purple (#8B5CF6)
- **Typography**: Geist font family
- **Spacing**: Tailwind's default spacing scale
- **Components**: Shadcn/UI component library

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly targets (min 44px)

### Accessibility
- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility

## 📝 Code Standards

### TypeScript
- Strict mode enabled
- Proper type definitions
- Interface for all data structures
- Generic types where appropriate

### React Patterns
- Functional components with hooks
- Custom hooks for complex logic
- Context providers for global state
- Error boundaries for error handling

### File Naming
- Components: PascalCase (VideoPlayer.tsx)
- Utilities: camelCase (apiClient.ts)
- Pages: kebab-case for folders (video-player/)

## 🔐 Security Best Practices

### Authentication
- NextAuth.js for secure auth
- JWT tokens with expiration
- CSRF protection
- Secure password hashing

### API Security
- Input validation and sanitization
- Rate limiting (to be implemented)
- CORS configuration
- Environment variable protection

### File Upload Security
- File type validation
- Size limits
- Virus scanning (production)
- Secure file storage

## 📊 Performance Optimization

### Frontend
- Code splitting with Next.js
- Image optimization
- Lazy loading components
- Service worker caching

### Backend
- Database indexing
- Query optimization
- Caching strategies
- CDN for static assets

### Video Streaming
- HLS adaptive streaming
- Multiple quality options
- CDN distribution
- Progressive loading

## 🚀 Deployment Strategy

### Development
- Local development with SQLite
- Hot reload with Next.js
- Environment-specific configs

### Staging
- Vercel/Netlify preview deployments
- Production database clone
- Automated testing

### Production
- Vercel/Netlify hosting
- PostgreSQL database
- CDN integration
- Monitoring and logging

## 🐛 Debugging Guide

### Common Issues

1. **Database Connection**
   ```bash
   # Reset database
   rm -f db/dev.db
   npm run db:push
   ```

2. **Auth Issues**
   ```bash
   # Check NextAuth config
   # Verify NEXTAUTH_URL
   # Clear browser cookies
   ```

3. **Build Errors**
   ```bash
   # Clear Next.js cache
   rm -rf .next
   npm run build
   ```

### Debug Tools
- Prisma Studio: `npm run db:studio`
- Next.js dev tools
- Browser dev tools
- React DevTools

## 📈 Monitoring & Analytics

### Client-side
- User interaction tracking
- Performance metrics
- Error reporting

### Server-side
- API response times
- Database query performance
- Error logging

### Business Metrics
- User engagement
- Video completion rates
- Subscription conversions
- Revenue tracking

## 🔄 CI/CD Pipeline

### GitHub Actions (Recommended)
```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: npm ci
      - run: npm run build
      - run: npm run test
      - deploy-to-vercel
```

### Pre-commit Hooks
```json
{
  "husky": {
    "hooks": {
      "pre-commit": "npm run lint && npm run test"
    }
  }
}
```

## 📚 Learning Resources

### Next.js
- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)

### Prisma
- [Prisma Docs](https://www.prisma.io/docs)
- [Database Schema Design](https://www.prisma.io/docs/concepts/components/prisma-schema)

### Video Streaming
- [HLS.js Documentation](https://hls-js.com/)
- [FFmpeg Guide](https://ffmpeg.org/ffmpeg-filters.html)

### UI/UX
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Shadcn/UI](https://ui.shadcn.com/)

## 🤝 Contributing Guidelines

### Before Contributing
1. Read the code of conduct
2. Setup development environment
3. Create an issue for your feature
4. Fork the repository

### Making Changes
1. Create feature branch
2. Write clean, documented code
3. Add tests if applicable
4. Update documentation
5. Submit pull request

### Code Review Process
- Automated checks pass
- Manual review by maintainers
- Feedback addressed
- Merge to main branch

---

Happy coding! 🎉