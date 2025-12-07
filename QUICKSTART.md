# EXEQUON Quick Start Guide

## Prerequisites

1. **Node.js 18+** - [Download](https://nodejs.org/)
2. **PostgreSQL** - [Download](https://www.postgresql.org/download/)
3. **OpenAI API Key** - [Get one here](https://platform.openai.com/api-keys)
4. (Optional) **Stripe Account** - For billing
5. (Optional) **OAuth Credentials** - Google/Microsoft for SSO

## Setup Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE exequon1;
```

### 3. Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

**Required variables:**
- `DATABASE_URL` - Your PostgreSQL connection string
- `OPENAI_API_KEY` - Your OpenAI API key
- `NEXTAUTH_SECRET` - Generate with: `openssl rand -base64 32`

**Optional (for full functionality):**
- `STRIPE_SECRET_KEY` - For billing
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` - For Google SSO
- `MICROSOFT_CLIENT_ID` / `MICROSOFT_CLIENT_SECRET` - For Microsoft SSO

### 4. Initialize Database

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 6. Create Your First Account

1. Go to http://localhost:3000/auth/signup
2. Choose your user type (Solo, SMB, or Enterprise)
3. Fill in your details
4. You'll automatically get a 7-day free trial!

## Testing the Platform

### 1. Create a Task

- Go to Work Hub
- Click "+ New Task"
- Fill in details and save

### 2. Process a Communication

- Go to Communications
- Click "+ Process New"
- Paste email content or meeting notes
- AI will generate tasks automatically

### 3. Create a KPI

- Go to Metrics & KPIs
- Click "+ Create KPI"
- Set your target and track progress

### 4. Create a Presentation

- Go to Presentations
- Click "+ Create New"
- Enter topic and let AI generate content

## Desktop Application

### Development Mode

```bash
npm run electron:dev
```

### Build for Production

```bash
npm run build
npm run electron:build
```

## Key Features to Test

1. **Communication Intelligence**
   - Process emails/meetings
   - Auto-generate tasks
   - Get AI summaries

2. **Role-Based Dashboards**
   - Different views for different roles
   - Customizable metrics

3. **Integrations**
   - Connect email, calendar, ecommerce
   - Auto-sync data

4. **AI Features**
   - Task generation
   - Meeting summaries
   - Presentation creation

## Troubleshooting

### Database Connection Issues

- Verify PostgreSQL is running
- Check DATABASE_URL format: `postgresql://user:password@localhost:5432/exequon1`

### AI Not Working

- Verify OPENAI_API_KEY is set correctly
- Check API key has credits available

### Build Errors

- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## Next Steps

1. Set up OAuth for SSO (Google/Microsoft)
2. Configure Stripe for billing
3. Connect your email/calendar
4. Set up ecommerce integrations (Shopify, Etsy)
5. Customize KPIs for your workflow

## Support

For issues or questions, check the main README.md or create an issue in the repository.



