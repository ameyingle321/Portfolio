# Database

PostgreSQL database with Prisma ORM for the portfolio application.

## Setup

1. Copy `.env.example` to `.env` and update the `DATABASE_URL`
2. Run `npm install`
3. Run `npx prisma migrate dev` to apply migrations

## Schema

- **Contact** - Contact form submissions
- **Project** - Project metadata and details
- **VisitorAnalytics** - Visitor tracking and analytics

## Useful Commands

```bash
# Apply migrations
npx prisma migrate dev

# Generate Prisma client
npx prisma generate

# Open Prisma Studio (GUI)
npx prisma studio

# Reset database
npx prisma migrate reset
```
