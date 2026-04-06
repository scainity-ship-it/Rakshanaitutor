
# Rakshan AI Tutor

This is a Next.js 15 application designed to help students master English using AI-powered tools.

## Features
- **Voice Practice**: Pronunciation and fluency feedback.
- **Grammar Tool**: Instant writing corrections.
- **Listening Challenge**: AI-generated dictation exercises.
- **Vocabulary Master**: A 1,000-word syllabus with mastery tracking.
- **Interactive Quizzes**: Graded assessments for all skill levels.

## Deployment Instructions

### One-line explanation for Netlify
👉 “AI works in Firebase but not Netlify because browser blocks direct API calls, so I use **Next.js Server Actions** as a backend proxy to fix it.”

### Netlify Deployment (Recommended Fix)

1. **Push your code to GitHub**.
2. **Import to Netlify**: Go to [Netlify Dashboard](https://app.netlify.com/start).
3. **Environment Variables**:
   - Go to **Site Settings > Environment Variables**.
   - Add `GOOGLE_GENAI_API_KEY` with your Google AI Studio key.
4. **Build Settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. **Important**: The app uses Server Actions as a secure backend to call the Gemini AI. Ensure the `GOOGLE_GENAI_API_KEY` is set in the Netlify dashboard so the server-side proxy can authenticate.

### Vercel Deployment

1. **Push your code to GitHub**.
2. **Import to Vercel**: Go to [Vercel Dashboard](https://vercel.com/new).
3. **Environment Variables**: Add `GOOGLE_GENAI_API_KEY` (or `GEMINI_API_KEY`).
4. **Deploy**: Vercel handles Next.js Server Actions automatically.

## Local Development
1. Run `npm install`
2. Run `npm run dev` to start the development server at `http://localhost:9002`
# Rakshanaitutor
