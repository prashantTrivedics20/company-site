# Nexaura Tech — Full MERN Stack Website with Real AI

## 🤖 AI-Powered Chatbot
This website features a **real AI chatbot** powered by Google's Gemini API. The chatbot provides intelligent, context-aware responses about your services, pricing, and company information.

## Structure
```
/
├── frontend/   → React + Vite (deploy to Vercel)
└── backend/    → Node.js + Express + MongoDB + Gemini AI (deploy to Render)
```

## Quick Start

### 1. Get Your Gemini API Key (FREE)
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Get API Key" or "Create API Key"
3. Copy your API key
4. Add it to `backend/.env` as `GEMINI_API_KEY=your_key_here`

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env   # Edit this file with your credentials
npm run dev            # runs on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev            # runs on http://localhost:5173
```

## Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb+srv://...
EMAIL_USER=prashant.trivedi07991@gmail.com
EMAIL_PASS=your_gmail_app_password
GEMINI_API_KEY=your_gemini_api_key_here
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

**Important:**
- **GEMINI_API_KEY**: Get from [Google AI Studio](https://makersuite.google.com/app/apikey) (FREE)
- **EMAIL_PASS**: Gmail App Password (not your regular password)
  - Go to Google Account → Security → 2-Step Verification → App Passwords
  - Generate a new app password for "Mail"

## Deployment

### Backend → Render.com
1. Push to GitHub
2. New Web Service on Render → connect repo → set root to `backend`
3. Build: `npm install` | Start: `node server.js`
4. Add all environment variables from `.env.example`
5. **Don't forget to add GEMINI_API_KEY!**

### Frontend → Vercel
1. New Project on Vercel → connect repo → set root to `frontend`
2. Add env variable: `VITE_API_URL=https://your-render-url.onrender.com`
3. Deploy!

## Features

✅ Real AI chatbot with Gemini API integration
✅ Intelligent, context-aware responses
✅ Lead capture & email notifications
✅ Contact form with validation
✅ Industries showcase with real images from Unsplash
✅ Responsive design
✅ Professional UI with unique design
✅ Fast performance
✅ SEO optimized

## Tech Stack

**Frontend:**
- React 18
- Vite
- Framer Motion
- Modern CSS

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- Google Gemini AI
- Nodemailer
- Rate limiting & security

## Industries Section

The website includes a beautiful "Across Industries" section showcasing 5 key sectors:
- 🗼 **Telecom** - Communication infrastructure
- ⚕️ **Healthcare** - Medical technology solutions
- 🛒 **E-Commerce** - Online shopping platforms
- 🎮 **Entertainment** - VR/AR and streaming tech
- 💰 **Finance** - Financial technology solutions

All images are professionally sourced from Unsplash (free for commercial use).

**Customization Guide**: See `INDUSTRY-IMAGES-INFO.md` for detailed instructions on changing images.

## Support

Contact: Prashant Kumar Trivedi
- 📞 +91 7991 666 248
- 📧 prashant.trivedi07991@gmail.com

