
"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  Trophy, 
  ArrowLeft, 
  ArrowRight, 
  Timer, 
  HelpCircle, 
  BrainCircuit, 
  Play, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  XCircle,
  Search,
  Filter
} from "lucide-react"
import { useUser, useFirestore } from "@/firebase"
import { collection, doc, Timestamp } from "firebase/firestore"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"
import { SYSTEM_QUIZZES, type Quiz } from "@/lib/quizzes-data"

export default function QuizzesPage() {
  const { user } = useUser()
  const db = useFirestore()
  
  // State for Navigation and Search
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null)
  const [search, setSearch] = useState("")
  const [activeLevel, setActiveLevel] = useState<string>("all")
  
  // State for Quiz Progress
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)

  // Derived Quizzes based on search and filters
  const filteredQuizzes = useMemo(() => {
    return SYSTEM_QUIZZES.filter(quiz => {
      const matchesSearch = quiz.title.toLowerCase().includes(search.toLowerCase()) || 
                           quiz.description.toLowerCase().includes(search.toLowerCase())
      const matchesLevel = activeLevel === "all" || quiz.difficulty === activeLevel
      return matchesSearch && matchesLevel
    })
  }, [search, activeLevel])

  const activeQuiz = useMemo(() => 
    SYSTEM_QUIZZES.find(q => q.id === activeQuizId), 
    [activeQuizId]
  )

  const handleStartQuiz = (id: string) => {
    setActiveQuizId(id)
    setCurrentQuestionIndex(0)
    setScore(0)
    setIsFinished(false)
    setSelectedAnswer(null)
  }

  const handleNext = () => {
    if (!activeQuiz) return

    const isCorrect = selectedAnswer === activeQuiz.questions[currentQuestionIndex].correctAnswer
    const newScore = score + (isCorrect ? 1 : 0)
    setScore(newScore)

    if (currentQuestionIndex < activeQuiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
      setSelectedAnswer(null)
    } else {
      setIsFinished(true)
      saveResults(newScore)
    }
  }

  const saveResults = (finalScore: number) => {
    if (!user || !activeQuiz) return
    
    const attemptId = doc(collection(db, "users", user.uid, "quizAttempts")).id
    const attemptRef = doc(db, "users", user.uid, "quizAttempts", attemptId)
    
    const percentage = Math.round((finalScore / activeQuiz.questions.length) * 100)
    
    setDocumentNonBlocking(attemptRef, {
      id: attemptId,
      userId: user.uid,
      quizId: activeQuiz.id,
      startTime: Timestamp.now().toDate().toISOString(),
      endTime: Timestamp.now().toDate().toISOString(),
      score: percentage,
      isCompleted: true
    }, { merge: true })
  }

  // Quiz Taking UI
  if (activeQuiz && !isFinished) {
    const currentQuestion = activeQuiz.questions[currentQuestionIndex]
    const progress = ((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100

    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500 pb-12">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setActiveQuizId(null)} className="rounded-full hover:bg-white/50">
            <ArrowLeft className="mr-2 h-4 w-4" /> Exit Quiz
          </Button>
          <div className="flex items-center gap-4">
            <div className="text-sm font-bold text-muted-foreground bg-white/50 px-4 py-1 rounded-full">
              Question {currentQuestionIndex + 1} of {activeQuiz.questions.length}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Progress value={progress} className="h-3 rounded-full bg-white shadow-inner" />
        </div>

        <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white/90 backdrop-blur-sm">
          <CardHeader className="p-10 pb-6 text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-primary px-4 py-1.5 bg-primary/10 rounded-full mx-auto inline-block border border-primary/20">
              {activeQuiz.difficulty} • {activeQuiz.title}
            </span>
            <CardTitle className="text-3xl font-headline leading-tight font-bold text-foreground">
              {currentQuestion.questionText}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-10 pb-10 space-y-4">
            {currentQuestion.options.map((option, i) => (
              <button 
                key={i} 
                onClick={() => setSelectedAnswer(option)}
                className={`w-full p-6 text-left rounded-[2rem] border-2 transition-all duration-300 group flex items-center gap-4 ${
                  selectedAnswer === option 
                  ? 'border-primary bg-primary/5 shadow-md scale-[1.02]' 
                  : 'border-border/30 bg-white hover:border-primary/50 hover:bg-primary/5'
                }`}
              >
                <div className={`h-10 w-10 rounded-2xl flex items-center justify-center font-bold transition-all shadow-sm ${
                  selectedAnswer === option 
                  ? 'bg-primary text-white rotate-6' 
                  : 'bg-muted group-hover:bg-primary group-hover:text-white'
                }`}>
                  {String.fromCharCode(65 + i)}
                </div>
                <span className="text-lg font-medium">{option}</span>
              </button>
            ))}
          </CardContent>
          <CardFooter className="bg-primary/5 p-8 flex justify-between items-center px-10 border-t border-primary/10">
            <p className="text-sm text-muted-foreground flex items-center gap-2 font-medium">
              <HelpCircle className="h-4 w-4 text-primary" /> Select the best answer to proceed
            </p>
            <Button 
              className="rounded-full px-12 h-14 text-lg shadow-xl shadow-primary/20 font-bold"
              disabled={!selectedAnswer}
              onClick={handleNext}
            >
              {currentQuestionIndex === activeQuiz.questions.length - 1 ? "Finish Quiz" : "Next Question"} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  // Quiz Result UI
  if (activeQuiz && isFinished) {
    const finalPercentage = Math.round((score / activeQuiz.questions.length) * 100)
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="relative inline-block">
          <div className="h-40 w-40 bg-primary/10 rounded-full flex items-center justify-center mx-auto border-4 border-white shadow-xl">
            <Trophy className="h-20 w-20 text-primary animate-bounce" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-accent text-white h-12 w-12 rounded-full flex items-center justify-center font-bold text-xl shadow-lg border-2 border-white">
            <Sparkles className="h-6 w-6" />
          </div>
        </div>
        <div className="space-y-2">
          <h2 className="text-4xl font-bold font-headline text-foreground">Outstanding Effort!</h2>
          <p className="text-xl text-muted-foreground">You mastered {finalPercentage}% of the {activeQuiz.title} assessment.</p>
        </div>
        <Card className="border-none shadow-xl p-10 bg-white/80 backdrop-blur-sm rounded-[3rem] border border-white">
          <div className="flex justify-around items-center">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Correct Answers</p>
              <p className="text-5xl font-black text-emerald-500 font-headline">{score}</p>
            </div>
            <div className="h-20 w-px bg-gradient-to-b from-transparent via-border to-transparent"></div>
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Total Score</p>
              <p className="text-5xl font-black text-primary font-headline">{finalPercentage}%</p>
            </div>
          </div>
        </Card>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" onClick={() => handleStartQuiz(activeQuiz.id)} className="rounded-full px-10 h-14 text-lg border-primary/20">
            Retake Quiz
          </Button>
          <Button onClick={() => setActiveQuizId(null)} className="rounded-full px-12 h-14 text-lg shadow-lg shadow-primary/20">
            Explore More Quizzes
          </Button>
        </div>
      </div>
    )
  }

  // Quiz Selection Dashboard
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black font-headline tracking-tight text-primary">Interactive Quizzes</h1>
          <p className="text-muted-foreground text-lg">Test your skills and climb the ranks from Beginner to Advanced.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:max-w-xl">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search by topic or title..." 
              className="pl-12 h-14 rounded-2xl border-none shadow-lg bg-white focus-visible:ring-primary/20"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {['all', 'beginner', 'intermediate', 'advanced'].map((lvl) => (
              <Button
                key={lvl}
                variant={activeLevel === lvl ? "default" : "outline"}
                onClick={() => setActiveLevel(lvl)}
                className="rounded-full px-6 h-14 capitalize font-bold shadow-sm transition-all"
              >
                {lvl}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredQuizzes.length === 0 ? (
          <Card className="col-span-full p-20 text-center space-y-6 opacity-50 border-4 border-dashed border-white rounded-[3rem] bg-white/20 backdrop-blur-sm">
            <div className="mx-auto w-24 h-24 bg-white/50 rounded-full flex items-center justify-center">
              <BrainCircuit className="h-12 w-12 text-muted-foreground" />
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold">No quizzes match your criteria</p>
              <p className="text-sm text-muted-foreground">Try adjusting your filters or search terms.</p>
            </div>
            <Button variant="outline" className="rounded-full" onClick={() => { setSearch(""); setActiveLevel("all"); }}>
              Reset Filters
            </Button>
          </Card>
        ) : (
          filteredQuizzes.map((quiz) => (
            <Card 
              key={quiz.id} 
              className="border-none shadow-lg hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 rounded-[2.5rem] overflow-hidden group bg-white border-2 border-transparent hover:border-primary/5"
            >
              <CardHeader className="p-8 pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-14 w-14 rounded-2xl bg-primary/5 group-hover:bg-primary/10 transition-colors flex items-center justify-center shadow-sm">
                    <BrainCircuit className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <Badge className={`rounded-full px-4 py-1.5 uppercase text-[10px] font-black tracking-[0.1em] shadow-sm ${
                    quiz.difficulty === 'beginner' ? 'bg-emerald-500' :
                    quiz.difficulty === 'intermediate' ? 'bg-blue-500' : 'bg-purple-500'
                  }`}>
                    {quiz.difficulty}
                  </Badge>
                </div>
                <CardTitle className="font-headline text-2xl font-bold group-hover:text-primary transition-colors mb-2">
                  {quiz.title}
                </CardTitle>
                <CardDescription className="text-sm leading-relaxed line-clamp-2 min-h-[3rem]">
                  {quiz.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-6">
                <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground bg-muted/30 px-4 py-3 rounded-2xl">
                  <span className="flex items-center gap-1"><HelpCircle className="h-3 w-3" /> {quiz.questions.length} Questions</span>
                  <span className="flex items-center gap-1"><Timer className="h-3 w-3" /> ~5 mins</span>
                </div>
              </CardContent>
              <CardFooter className="px-8 py-6 bg-gradient-to-b from-white to-primary/5 group-hover:to-primary/10 transition-colors border-t border-primary/5">
                <Button 
                  className="w-full rounded-2xl h-14 gap-2 font-bold shadow-xl shadow-primary/10 group-hover:scale-[1.02] transition-transform" 
                  onClick={() => handleStartQuiz(quiz.id)}
                >
                  <Play className="h-4 w-4 fill-current" /> Take Quiz
                </Button>
              </CardFooter>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
