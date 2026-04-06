
# Rakshan AI Tutor

This is a Next.js 15 application designed to help students master English using AI-powered tools.

## Features
- **Voice Practice**: Pronunciation and fluency feedback.
- **Grammar Tool**: Instant writing corrections.
- **Listening Challenge**: AI-generated dictation exercises.
- **Vocabulary Master**: A 1,000-word syllabus with mastery tracking.
- **Interactive Quizzes**: Graded assessments for all skill levels.

## Deployment Instructions

### Vercel Deployment (Recommended)

1. **Push your code to GitHub**.
2. **Import to Vercel**: Go to [Vercel Dashboard](https://vercel.com/new) and import your repository.
3. **Environment Variables**: Add `GOOGLE_GENAI_API_KEY` (or `GEMINI_API_KEY`) with your Google AI Studio key.
4. **Deploy**: Vercel will automatically detect the Next.js framework.

### Netlify Deployment

1. **Push your code to GitHub**.
2. **Import to Netlify**: Go to [Netlify Dashboard](https://app.netlify.com/start) and "Import an existing project".
3. **Build Settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. **Environment Variables**:
   - Go to **Site Settings > Environment Variables**.
   - Add `GOOGLE_GENAI_API_KEY` with your API key.
5. **Important**: Since AI generations can take time, ensure you are using the Next.js Runtime on Netlify which handles Server Actions correctly.

## Local Development
1. Run `npm install`
2. Run `npm run dev` to start the development server at `http://localhost:9002`
