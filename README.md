
# Rakshan AI Tutor

This is a Next.js 15 application designed to help students master English using AI-powered tools.

## Features
- **Voice Practice**: Pronunciation and fluency feedback.
- **Grammar Tool**: Instant writing corrections.
- **Listening Challenge**: AI-generated dictation exercises.
- **Vocabulary Master**: A 1,000-word syllabus with mastery tracking.
- **Interactive Quizzes**: Graded assessments for all skill levels.

## Deployment to Vercel

To publish **Rakshan AI Tutor** to Vercel, follow these steps:

1. **Push your code to GitHub**: Ensure all your latest changes are pushed to a repository.
2. **Import to Vercel**: Go to [Vercel Dashboard](https://vercel.com/new) and import your repository.
3. **Configure Environment Variables**:
   - During the import process, you **MUST** add your API keys in the "Environment Variables" section.
   - Add `GOOGLE_GENAI_API_KEY` (or `GEMINI_API_KEY` depending on your Genkit setup) with your Google AI Studio key.
4. **Deploy**: Click "Deploy". Vercel will automatically detect the Next.js framework and build your project.

## Local Development
1. Run `npm install`
2. Run `npm run dev` to start the development server at `http://localhost:9002`
