# 🦷 DrReport Dental AI - Voice Consultation Platform

> **AI-powered dental platform that converts voice recordings into structured clinical notes, referral letters, and treatment plans.**  
> Built with Next.js 14, TypeScript, Tailwind CSS, Prisma, and Stripe.

## ✨ Features

- 🎤 **Voice-to-Text AI** - Record consultations and get instant structured notes
- 📝 **Clinical Documentation** - Generate notes, referral letters, and treatment plans automatically
- 🔒 **HIPAA Compliant** - Enterprise-grade security and compliance
- ⚡ **Time Savings** - Reduce documentation time from hours to minutes
- 👥 **Patient Management** - Complete patient record system
- 💳 **Subscription Billing** - Stripe-powered secure payments

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- Stripe account (for payments)
- OpenAI API key (for AI transcription and analysis)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/husnainalyy/drReport.git
cd drReport
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```
Edit `.env` and add your configuration:
- Database URL
- JWT secret
- Stripe keys
- OpenAI API key
- Other service credentials

4. **Set up the database**
```bash
# Run Prisma migrations
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate
```

5. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
drReport/
├── app/                    # Next.js app directory
│   ├── api/                # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   └── stripe/        # Stripe integration
│   ├── dashboard/         # Doctor dashboard
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── prisma/
│   └── schema.prisma      # Database schema
├── public/                # Static assets
├── .env.example          # Environment variables template
└── README.md             # This file
```

## 🎯 Usage

### For Doctors

1. **Sign Up** - Create a free account
2. **Start Recording** - Click "Start Recording" during patient consultations
3. **AI Processing** - Our AI transcribes and structures the conversation
4. **Review & Save** - Edit if needed and save to patient records

### Demo Credentials

- Email: `demo@drreport.com`
- Password: `password`

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** JWT with bcrypt
- **Payments:** Stripe
- **AI/ML:** OpenAI (for transcription and analysis)
- **Deployment:** Vercel (recommended)

## 📦 Key Dependencies

- `next` - React framework
- `prisma` - Database ORM
- `stripe` - Payment processing
- `bcryptjs` - Password hashing
- `jsonwebtoken` - JWT authentication
- `date-fns` - Date manipulation
- `zod` - Schema validation

## 🔐 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- HTTPS-only cookies in production
- SQL injection protection (Prisma)
- Environment variable management
- HIPAA-compliant architecture

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables
4. Deploy

### Environment Variables for Production

```env
DATABASE_URL=<your-production-db-url>
JWT_SECRET=<strong-random-secret>
STRIPE_SECRET_KEY=<your-stripe-secret-key>
STRIPE_PUBLISHABLE_KEY=<your-stripe-publishable-key>
NEXT_PUBLIC_URL=<your-domain>
OPENAI_API_KEY=<your-openai-key>
```

## 💰 Subscription Plans

- **Starter** - $49/month (50 consultations)
- **Professional** - $99/month (200 consultations)
- **Enterprise** - $199/month (Unlimited)

## 📝 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For inquiries, please contact the maintainer.

## 📧 Contact

For questions or support, please reach out to the development team.

---

**Built with ❤️ for dental professionals**  
*Last updated: March 2025*
