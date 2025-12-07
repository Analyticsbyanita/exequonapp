# EXEQUON - AI Executive Assistant

An AI-powered enterprise & individual productivity platform that transforms communications into actionable tasks, workflows, and insights.

## Features

- **Communication Intelligence**: Automatically processes emails, meetings, calls, and documents
- **AI-Powered Task Generation**: Converts communications into actionable tasks with priorities
- **Role-Based Dashboards**: Adaptive views for CEOs, department heads, employees, SMB owners, and solo entrepreneurs
- **Work Hub**: Centralized task management with calendar integration
- **External Integrations**: Connect email, calendar, Shopify, Etsy, CRM tools, and more
- **Custom KPIs & Metrics**: Build your own productivity metrics and track performance
- **Presentation Designer**: Create AI-powered presentations and proposals with voiceovers
- **7-Day Free Trial**: All new users get a 7-day free trial before subscription

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **AI**: OpenAI GPT-4, Google Gemini
- **Authentication**: NextAuth.js with SSO (Google, Microsoft)
- **Desktop App**: Electron
- **Styling**: Custom sci-fi theme with futuristic UI elements

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- OpenAI API key (for AI features)
- Google/Microsoft OAuth credentials (for SSO)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd exequon
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your credentials
```

4. Set up the database:
```bash
npx prisma generate
npx prisma migrate dev
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

### Desktop Application

To run the desktop app:
```bash
npm run electron:dev
```

To build the desktop app:
```bash
npm run electron:build
```

## Project Structure

```
exequon/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   └── globals.css        # Global styles
├── components/            # React components
├── lib/                   # Utility functions
├── prisma/               # Database schema
├── electron/             # Electron main process
└── public/               # Static assets
```

## Key Features Implementation

### Communication Intelligence
- Email processing with AI task extraction
- Meeting transcription and summary
- Document analysis
- Automatic response draft generation

### Role-Based Dashboards
- **CEO/Executive**: Company-wide productivity metrics, department summaries
- **Department Head**: Department KPIs, team progress, outstanding follow-ups
- **Employee**: Personal tasks, KPI progress, calendar
- **SMB/Solo**: Business metrics, ecommerce integrations, content planning

### Integrations
- Email (Gmail, Outlook)
- Calendar (Google Calendar, Outlook)
- Ecommerce (Shopify, Etsy)
- CRM (HubSpot, Klaviyo, Zoho)
- Social Media platforms

### AI Features
- Task generation from communications
- Meeting summaries and action items
- Productivity insights
- Response draft generation
- Presentation creation with voiceovers

## Environment Variables

See `.env.example` for all required environment variables.

## Database Schema

The application uses Prisma ORM with PostgreSQL. Key models include:
- User (with roles and trial status)
- Organization & Department
- Task
- Communication
- Integration
- Metric & KPI
- Workflow
- Presentation

## Building & Deployment

### Desktop Application

Build the desktop app:
```bash
npm run build:desktop
```

The installer will be in the `electron-dist/` folder.

### Web SaaS Application

**Option 1: Vercel (Recommended)**
```bash
npm run deploy:vercel
```

**Option 2: Docker**
```bash
npm run docker:build
npm run docker:run
```

**Option 3: Traditional Server**
```bash
npm run build
npm start
```

See `BUILD_INSTRUCTIONS.md` and `DEPLOYMENT.md` for detailed instructions.

## Distribution

- **Desktop**: Windows (.exe), macOS (.dmg), Linux (.AppImage)
- **Web**: Vercel, Docker, or traditional Node.js server
- **PWA**: Installable web app with offline support

## License

Proprietary - All rights reserved

## Support

For support, email support@exequon.com

For build and deployment help, see:
- `BUILD_INSTRUCTIONS.md`
- `DEPLOYMENT.md`
- `EXEQUON_BUILD_SUMMARY.md`



