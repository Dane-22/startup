---
description: Deploy Helixia frontend to Vercel
---

# Deploy to Vercel

## Prerequisites

1. Create a Vercel account at https://vercel.com
2. Install Vercel CLI (optional but recommended):
   ```bash
   npm i -g vercel
   ```

## Deployment Steps

### Option 1: Using Vercel CLI (Recommended for development)

1. **Navigate to frontend directory:**
   ```bash
   cd c:\wamp64\www\startup\frontend
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **For production deployment:**
   ```bash
   vercel --prod
   ```

### Option 2: Using GitHub + Vercel Dashboard (Recommended for production)

1. **Push your code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/helixia.git
   git push -u origin main
   ```

2. **Import project in Vercel:**
   - Go to https://vercel.com/dashboard
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Select the `frontend` folder as root directory
   - Click "Deploy"

## Configuration

### Environment Variables (if needed)

In Vercel dashboard, go to Project Settings → Environment Variables:

- `REACT_APP_API_URL`: Your backend API URL (e.g., `https://your-backend.vercel.app` or `http://localhost:5000` for local)

### vercel.json (Optional)

Create `vercel.json` in `frontend` folder for custom configuration:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "build"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

## Troubleshooting

### Build Errors

If you get build errors, check:
1. `package.json` has correct build script: `"build": "react-scripts build"`
2. All dependencies are installed: `npm install`
3. No syntax errors in code

### API Connection Issues

If frontend can't connect to backend:
1. Update `REACT_APP_API_URL` environment variable in Vercel
2. Ensure backend allows CORS from your Vercel domain
3. Backend should be deployed separately (e.g., Railway, Render, or another Vercel instance)

## Backend Deployment Options

The Node.js backend needs separate deployment:

1. **Railway** (easiest for beginners): https://railway.app
2. **Render**: https://render.com
3. **Heroku**: https://heroku.com
4. **Vercel Serverless Functions**: Convert Express routes to API routes

## Important Notes

- Frontend and backend are separate deployments
- The MySQL database needs to be hosted (e.g., PlanetScale, Railway, AWS RDS)
- Update API URLs in frontend after backend deployment
- Use environment variables for sensitive data, never hardcode them
