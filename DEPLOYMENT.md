# EXEQUON Deployment Guide

This guide covers deploying EXEQUON as both a desktop application and a web SaaS platform.

## 🖥️ Desktop Application Deployment

### Prerequisites
- Node.js 18+
- All dependencies installed

### Build Steps

1. **Build the desktop app:**
   ```bash
   npm run build
   npm run electron:build
   ```

   Or use the build script:
   ```bash
   node scripts/build-desktop.js
   ```

2. **Output Location:**
   - Windows: `electron-dist/EXEQUON Setup x.x.x.exe`
   - macOS: `electron-dist/EXEQUON-x.x.x.dmg`
   - Linux: `electron-dist/EXEQUON-x.x.x.AppImage`

3. **Distribution:**
   - The installer will be in the `electron-dist` folder
   - You can distribute this installer to users
   - For code signing and auto-updates, configure in `electron-builder.config.js`

### Desktop App Configuration

Edit `electron-builder.config.js` to customize:
- App icons
- Installer options
- Auto-update URLs
- Code signing certificates

## 🌐 Web SaaS Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel --prod
   ```

3. **Environment Variables:**
   Set these in Vercel dashboard:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `OPENAI_API_KEY`
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_APP_URL`
   - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`
   - `MICROSOFT_CLIENT_ID` / `MICROSOFT_CLIENT_SECRET`

4. **Database:**
   - Use Vercel Postgres or external PostgreSQL
   - Run migrations: `npx prisma migrate deploy`

### Option 2: Docker

1. **Build and run:**
   ```bash
   docker-compose up -d
   ```

2. **Run migrations:**
   ```bash
   docker-compose exec exequon-web npx prisma migrate deploy
   ```

3. **Access:**
   - Web app: http://localhost:3000
   - Database: localhost:5432

### Option 3: Traditional Server

1. **Build the app:**
   ```bash
   npm run build
   ```

2. **Start production server:**
   ```bash
   npm start
   ```

3. **Use PM2 for process management:**
   ```bash
   npm install -g pm2
   pm2 start npm --name "exequon" -- start
   pm2 save
   pm2 startup
   ```

### Environment Setup

Create `.env.production` with:
```env
DATABASE_URL="postgresql://user:password@host:5432/exequon"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="https://your-domain.com"
OPENAI_API_KEY="your-openai-key"
STRIPE_SECRET_KEY="your-stripe-key"
NEXT_PUBLIC_APP_URL="https://your-domain.com"
```

### Database Migration

For production:
```bash
npx prisma migrate deploy
```

## 🔒 Security Checklist

- [ ] Use strong `NEXTAUTH_SECRET`
- [ ] Enable HTTPS
- [ ] Set up CORS properly
- [ ] Use environment variables (never commit secrets)
- [ ] Enable rate limiting
- [ ] Set up monitoring and logging
- [ ] Configure firewall rules
- [ ] Use database connection pooling
- [ ] Enable CSRF protection

## 📊 Monitoring

### Recommended Services
- **Uptime**: UptimeRobot, Pingdom
- **Errors**: Sentry, LogRocket
- **Analytics**: Google Analytics, Plausible
- **Performance**: Vercel Analytics, New Relic

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy EXEQUON

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install --legacy-peer-deps
      - run: npm run build
      - run: npx prisma generate
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 📦 Distribution

### Desktop App Distribution
- **Windows**: Upload to Microsoft Store or distribute installer
- **macOS**: Upload to Mac App Store or distribute DMG
- **Linux**: Upload to Snap Store, Flathub, or distribute AppImage

### Web App Distribution
- **Domain**: Point your domain to the deployment
- **SSL**: Configure SSL certificate (automatic with Vercel)
- **CDN**: Use Vercel Edge Network or Cloudflare

## 🆘 Troubleshooting

### Build Errors
- Clear cache: `rm -rf .next node_modules`
- Reinstall: `npm install --legacy-peer-deps`
- Check Node version: `node --version` (should be 18+)

### Database Issues
- Verify connection string
- Check database is accessible
- Run migrations: `npx prisma migrate dev`

### Deployment Issues
- Check environment variables
- Verify build logs
- Check server logs

## 📞 Support

For deployment issues, check:
- Next.js deployment docs
- Vercel documentation
- Docker documentation
- Electron Builder docs





