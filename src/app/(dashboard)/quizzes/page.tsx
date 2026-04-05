
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Trophy, ArrowRight, CheckCircle2, Timer, HelpCircle, BrainCircuit, Play, Sparkles } from "lucide-react"
import { MOCK_QUIZZES } from "@/lib/firebase-mock"

export default function QuizzesPage() {
  const [activeQuiz, setActiveQuiz] = useState<string | null>(null)

  if (activeQuiz) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setActiveQuiz(null)} className="rounded-full">
            ← Exit Quiz
          </Button>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm font-bold bg-muted px-4 py-2 rounded-full">
              <Timer className="h-4 w-4 text-primary" /> 12:45
            </div>
            <div className="text-sm font-bold text-muted-foreground">Question 3 of 10</div>
          </div>
        </div>

        <div className="space-y-4">
          <Progress value={30} className="h-2" />
        </div>

        <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
          <CardHeader className="p-10 pb-6 text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full mx-auto inline-block">Grammar • Intermediate</span>
            <CardTitle className="text-3xl font-headline leading-tight">Which of the following sentences uses the "Present Perfect" tense correctly?</CardTitle>
          </CardHeader>
          <CardContent className="px-10 pb-10 space-y-4">
            {[
              "I have went to the store yesterday.",
              "She has already finished her homework.",
              "They was eating lunch when I arrived.",
              "We have being living here for three years."
            ].map((option, i) => (
              <button 
                key={i} 
                className="w-full p-6 text-left rounded-3xl border-2 border-border/50 hover:border-primary hover:bg-primary/5 transition-all duration-300 group flex items-center gap-4"
              >
                <div className="h-10 w-10 rounded-2xl bg-muted group-hover:bg-primary group-hover:text-white flex items-center justify-center font-bold transition-colors">
                  {String.fromCharCode(65 + i)}
                </div>
                <span className="text-lg font-medium">{option}</span>
              </button>
            ))}
          </CardContent>
          <CardFooter className="bg-muted/30 p-6 flex justify-between items-center px-10">
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <HelpCircle className="h-4 w-4" /> Need a hint? (-5 pts)
            </p>
            <Button className="rounded-full px-10 h-12 shadow-lg shadow-primary/20">
              Next Question <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Interactive Quizzes</h1>
        <p className="text-muted-foreground">Test your skills and earn points to climb the leaderboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Featured Quiz */}
        <Card className="md:col-span-2 lg:col-span-3 border-none shadow-sm bg-gradient-to-r from-primary to-blue-600 text-white overflow-hidden relative group">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/quiz-bg/1200/400')] opacity-10 mix-blend-overlay group-hover:scale-105 transition-transform duration-700"></div>
          <CardContent className="p-10 lg:p-16 relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="space-y-6 max-w-xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="h-3 w-3" /> Weekly Challenge
              </div>
              <h2 className="text-4xl lg:text-6xl font-bold font-headline leading-tight">Mastering Phrasal Verbs</h2>
              <p className="text-white/80 text-lg leading-relaxed">The most comprehensive quiz on phrasal verbs. 20 questions, 15 minutes, double points today!</p>
              <Button size="lg" variant="secondary" className="rounded-full px-12 h-14 text-lg font-bold shadow-xl" onClick={() => setActiveQuiz("featured")}>
                Start Challenge Now
              </Button>
            </div>
            <div className="flex-shrink-0 bg-white/10 backdrop-blur-xl p-8 rounded-[3rem] border border-white/20 text-center space-y-4">
              <div className="h-20 w-20 bg-accent rounded-3xl mx-auto flex items-center justify-center text-primary shadow-xl">
                <Trophy className="h-10 w-10" />
              </div>
              <div>
                <p className="text-3xl font-bold">1,500 XP</p>
                <p className="text-xs font-bold uppercase tracking-widest text-white/60">Reward Potential</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quiz List */}
        {MOCK_QUIZZES.map((quiz, i) => (
          <Card key={quiz.id} className="border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-[2rem] overflow-hidden group">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start mb-4">
                <div className="h-12 w-12 rounded-2xl bg-muted group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                  {quiz.category === 'Grammar' ? <BrainCircuit className="h-6 w-6 text-primary" /> : <Trophy className="h-6 w-6 text-primary" />}
                </div>
                <Badge variant="outline" className="rounded-full uppercase text-[10px] tracking-widest">{quiz.category}</Badge>
              </div>
              <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">{quiz.title}</CardTitle>
              <CardDescription className="line-clamp-2">{quiz.description}</CardDescription>
            </CardHeader>
            <CardContent className="pb-6 space-y-4">
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5 font-medium">
                  <HelpCircle className="h-4 w-4" /> {quiz.questionsCount} Qs
                </div>
                <div className="flex items-center gap-1.5 font-medium">
                  <Timer className="h-4 w-4" /> 10m
                </div>
              </div>
              <div className="pt-4 border-t border-border/40">
                <div className="flex justify-between items-center mb-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  <span>Best Score</span>
                  <span className="text-primary">85%</span>
                </div>
                <Progress value={85} className="h-1.5" />
              </div>
            </CardContent>
            <div className="px-6 py-4 bg-muted/30 group-hover:bg-primary/5 transition-colors">
              <Button variant="ghost" className="w-full rounded-full gap-2 font-bold group-hover:text-primary" onClick={() => setActiveQuiz(quiz.id)}>
                <Play className="h-4 w-4 fill-current" /> Continue Quiz
              </Button>
            </div>
          </Card>
        ))}

        {/* Achievement Card */}
        <Card className="border-none shadow-sm bg-accent text-primary flex flex-col justify-center items-center p-8 text-center space-y-4 rounded-[2rem]">
          <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Trophy className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold font-headline">Quiz Master Level 4</h3>
          <p className="text-sm font-medium opacity-80">You've completed 24 quizzes this month. 6 more to reach Level 5!</p>
          <Button variant="outline" className="rounded-full border-primary/20 bg-white/20 hover:bg-white/30 text-primary font-bold">
            View Achievements
          </Button>
        </Card>
      </div>
    </div>
  )
}
