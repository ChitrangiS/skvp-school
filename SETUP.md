# 🏫 School Website - Complete Setup Guide

## 📋 Prerequisites
- Node.js 18+ installed
- A Supabase account (free tier works)
- A Vercel account for deployment

## 🚀 Step-by-Step Setup

### 1. Clone and Install

```bash
cd school-website
npm install
```

### 2. Set Up Supabase

#### A. Create a Supabase Project
1. Go to [https://supabase.com](https://supabase.com)
2. Create a new project
3. Wait for the project to be provisioned

#### B. Run Database Schema
1. Go to **SQL Editor** in your Supabase dashboard
2. Copy the entire contents of `database/schema.sql`
3. Paste and click **Run**
4. This creates all tables, policies, and default data

#### C. Create Storage Bucket
1. Go to **Storage** in Supabase dashboard
2. You should see the `school-uploads` bucket (created by schema)
3. Verify it's set to **Public**

#### D. Get Your API Keys
1. Go to **Settings > API**
2. Copy:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (keep secret!)

#### E. Create Admin User
1. Go to **Authentication > Users** in Supabase
2. Click **Add User > Create New User**
3. Enter admin email and password
4. Make sure **Auto Confirm User** is ON
5. Then go to **SQL Editor** and run:

```sql
INSERT INTO users (email, full_name, role, is_active)
VALUES ('your-admin@email.com', 'Admin Name', 'super_admin', true);
```

### 3. Configure Environment Variables

Copy `.env.local` and fill in your values:

```bash
cp .env.local .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SCHOOL_NAME="Your School Name"
NEXT_PUBLIC_SCHOOL_MOTTO="Excellence in Education"
NEXT_PUBLIC_SCHOOL_PHONE="+91-XXXXXXXXXX"
NEXT_PUBLIC_SCHOOL_EMAIL="info@yourschool.com"
NEXT_PUBLIC_SCHOOL_ADDRESS="Your School Address, City, State"
NEXT_PUBLIC_WHATSAPP_NUMBER="91XXXXXXXXXX"
NEXT_PUBLIC_GOOGLE_MAPS_EMBED="https://www.google.com/maps/embed?..."
```

### 4. Run Development Server

```bash
npm run dev
```

Visit:
- **Website**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin/login

### 5. Build for Production

```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel

### Method 1: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Method 2: GitHub Integration
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click **New Project > Import Git Repository**
4. Select your repo
5. Add environment variables (all from `.env.local`)
6. Click **Deploy**

### Custom Domain
1. In Vercel dashboard, go to **Settings > Domains**
2. Add your domain (e.g., `yourschool.com`)
3. Update DNS records as shown

---

## 📁 File Structure

```
school-website/
├── database/
│   └── schema.sql              # Complete database schema
├── public/
│   ├── robots.txt              # SEO
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage
│   │   ├── loading.tsx         # Loading state
│   │   ├── not-found.tsx       # 404 page
│   │   ├── globals.css         # Global styles
│   │   ├── sitemap.ts          # Dynamic sitemap
│   │   ├── about/              # About page
│   │   ├── admissions/         # Admission form
│   │   ├── results/            # Results search
│   │   ├── gallery/            # Photo gallery
│   │   ├── notices/            # Notice board
│   │   ├── faculty/            # Faculty listing
│   │   ├── events/             # Events page
│   │   ├── achievements/       # Achievements timeline
│   │   ├── contact/            # Contact form
│   │   ├── downloads/          # Download center
│   │   ├── plus-two-science/   # +2 Science section
│   │   └── admin/              # Admin Dashboard
│   │       ├── layout.tsx      # Admin layout with auth
│   │       ├── page.tsx        # Dashboard overview
│   │       ├── login/          # Login page
│   │       ├── admissions/     # Manage applications
│   │       ├── notices/        # CRUD notices
│   │       ├── results/        # CRUD results
│   │       ├── toppers/        # CRUD toppers
│   │       ├── gallery/        # Manage albums & photos
│   │       ├── events/         # CRUD events
│   │       ├── faculty/        # CRUD faculty
│   │       ├── achievements/   # CRUD achievements
│   │       ├── testimonials/   # CRUD testimonials
│   │       ├── downloads/      # CRUD downloads
│   │       ├── contacts/       # View messages
│   │       ├── users/          # User management
│   │       ├── homepage/       # Toggle sections
│   │       ├── settings/       # Site settings
│   │       └── plus-two-science/ # +2 Science settings
│   ├── components/
│   │   ├── admin/              # Admin components
│   │   ├── home/               # Homepage sections
│   │   ├── layout/             # Header, Footer, etc.
│   │   └── ui/                 # Reusable UI components
│   ├── context/
│   │   └── AuthContext.tsx      # Auth state management
│   ├── hooks/
│   │   └── useAnimations.ts    # Animation hooks
│   ├── lib/
│   │   ├── api.ts              # All API functions
│   │   ├── auth.ts             # Auth functions
│   │   ├── supabase-client.ts  # Supabase client
│   │   └── utils.ts            # Utility functions
│   └── types/
│       └── index.ts            # TypeScript types
├── .env.local                   # Environment variables
├── next.config.js               # Next.js config
├── tailwind.config.ts           # Tailwind CSS config
├── tsconfig.json                # TypeScript config
└── package.json                 # Dependencies
```

---

## 🔐 Security Notes

1. **Never expose** `SUPABASE_SERVICE_ROLE_KEY` in client-side code
2. **Always use** Row Level Security (RLS) - already configured
3. **Change default passwords** after first login
4. **Enable rate limiting** via Vercel or middleware
5. **Use HTTPS** in production (automatic with Vercel)

---

## 📱 Features Summary

| Feature | Status |
|---------|--------|
| Hero Section with Animations | ✅ |
| Animated Counters | ✅ |
| Admission Popup (timed) | ✅ |
| Online Admission Form | ✅ |
| Result Search | ✅ |
| Topper Showcase | ✅ |
| Notice Board | ✅ |
| Photo Gallery with Lightbox | ✅ |
| Event Management | ✅ |
| Faculty Directory | ✅ |
| Achievements Timeline | ✅ |
| Testimonials | ✅ |
| Download Center | ✅ |
| Contact Form | ✅ |
| +2 Science Section | ✅ |
| Floating Quick Actions | ✅ |
| Announcement Bar | ✅ |
| Admin Dashboard | ✅ |
| Role-based Auth | ✅ |
| SEO Optimization | ✅ |
| Responsive Design | ✅ |
| CSV Export | ✅ |
| File Upload (Images & PDFs) | ✅ |
| Drag & Drop Upload | ✅ |

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **Auth**: Supabase Auth
- **Icons**: Lucide React
- **Deployment**: Vercel
