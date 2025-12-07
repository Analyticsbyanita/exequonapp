# EXEQUON Build Instructions

## Quick Build Commands

### 🖥️ Desktop Application

**Build for all platforms:**
```bash
npm run build:desktop
```

**Build for specific platform:**
```bash
# Windows
npm run build
npm run electron:build -- --win

# macOS
npm run build
npm run electron:build -- --mac

# Linux
npm run build
npm run electron:build -- --linux
```

**Output location:** `electron-dist/` folder

### 🌐 Web Application (SaaS)

**Production build:**
```bash
npm run build
npm start
```

**Docker build:**
```bash
npm run docker:build
npm run docker:run
```

**Vercel deployment:**
```bash
npm run deploy:vercel
```

## 📦 Distribution Files

After building, you'll find:

### Desktop App
- **Windows**: `electron-dist/EXEQUON Setup x.x.x.exe`
- **macOS**: `electron-dist/EXEQUON-x.x.x.dmg`
- **Linux**: `electron-dist/EXEQUON-x.x.x.AppImage`

### Web App
- **Standalone**: `.next/` folder (for Docker)
- **Static**: `out/` folder (if using static export)

## 🔧 Build Requirements

- Node.js 18+
- npm or yarn
- PostgreSQL (for database)
- OpenAI API key (for AI features)

## 📝 Pre-Build Checklist

- [ ] All environment variables set in `.env`
- [ ] Database connection configured
- [ ] Prisma client generated (`npx prisma generate`)
- [ ] Database migrations run (`npx prisma migrate dev`)
- [ ] Dependencies installed (`npm install --legacy-peer-deps`)

## 🚀 Deployment Options

### Desktop App Distribution
1. **Windows Store** - Package as MSIX
2. **Mac App Store** - Package as .pkg
3. **Direct Download** - Host installers on your website
4. **Auto-updates** - Configure in `electron-builder.config.js`

### Web App Deployment
1. **Vercel** (Recommended) - `vercel --prod`
2. **Docker** - `docker-compose up -d`
3. **Traditional Server** - `npm start` with PM2
4. **AWS/GCP/Azure** - Use container services

## 📱 PWA Support

The web app includes PWA manifest for installation as a web app:
- Installable on mobile devices
- Works offline (with service worker)
- App-like experience

## 🔐 Security Notes

Before deploying:
- [ ] Change all default secrets
- [ ] Enable HTTPS
- [ ] Configure CORS
- [ ] Set up rate limiting
- [ ] Enable security headers
- [ ] Configure firewall rules

## 📊 Post-Deployment

1. **Monitor**: Set up error tracking (Sentry)
2. **Analytics**: Configure analytics (Google Analytics)
3. **Backups**: Set up database backups
4. **Updates**: Configure auto-updates for desktop app
5. **Support**: Set up help desk system

## 🆘 Troubleshooting

**Build fails:**
- Clear cache: `rm -rf .next node_modules`
- Reinstall: `npm install --legacy-peer-deps`
- Check Node version: `node --version`

**Electron build fails:**
- Check electron-builder config
- Verify icons exist in `electron/assets/`
- Check platform-specific requirements

**Web deployment fails:**
- Verify environment variables
- Check database connection
- Review build logs

## 📞 Need Help?

See `DEPLOYMENT.md` for detailed deployment instructions.





