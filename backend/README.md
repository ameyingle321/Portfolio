# Backend

Express.js API server for the portfolio application.

## Setup

1. Copy `.env.example` to `.env`
2. Run `npm install`
3. Run `npm run dev` to start the development server

## API Endpoints

### Health Check
- `GET /api/health` - Server health status

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact submissions

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project

## Environment Variables

- `PORT` - Server port (default: 3000)
- `FRONTEND_URL` - Frontend URL for CORS
- `DATABASE_URL` - PostgreSQL connection string
