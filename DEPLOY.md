# Deployment Guide

## Quick Deploy to Vercel

1. **Push your code to GitHub**
```bash
git add .
git commit -m "Initial commit - DrReport Dental AI"
git push origin main
```

2. **Import to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables (see below)

3. **Set Environment Variables**
```
DATABASE_URL=your-production-db-url
JWT_SECRET=your-random-secret-key
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...
NEXT_PUBLIC_URL=https://your-domain.com
OPENAI_API_KEY=sk-...
```

4. **Deploy**
   - Vercel will automatically deploy
   - Your app will be live at `https://your-project.vercel.app`

## Database Setup

### Option 1: Vercel Postgres
- Go to Vercel dashboard
- Add Vercel Postgres integration
- Run migrations: `vercel db pull`

### Option 2: Supabase
- Create project at https://supabase.com
- Copy connection string
- Add to environment variables

### Run Migrations
```bash
npx prisma migrate deploy
npx prisma generate
```

## Stripe Setup

1. Create account at https://stripe.com
2. Get API keys from dashboard
3. Create products and prices for your subscription plans
4. Set up webhook endpoint: `/api/stripe/webhook`
5. Add webhook in Stripe dashboard

## Custom Domain

1. In Vercel dashboard, go to Project Settings
2. Click "Domains"
3. Add your domain
4. Update DNS records as instructed

## Monitoring

- Set up Sentry for error tracking
- Use Vercel Analytics
- Monitor Stripe events in dashboard
- Set up database backups

## Security Checklist

- [ ] Use strong JWT_SECRET
- [ ] Enable HTTPS only
- [ ] Set secure cookie flags
- [ ] Implement rate limiting
- [ ] Set up CORS properly
- [ ] Enable Stripe webhook signature verification
- [ ] Regular dependency updates
- [ ] Environment variables secured

## Scaling

- Vercel automatically scales
- Use database connection pooling
- Implement caching where appropriate
- Monitor performance metrics
- Consider CDN for static assets

---

For support, contact: support@drreport.com
