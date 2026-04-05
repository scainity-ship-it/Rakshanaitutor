"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Trophy, ArrowRight, Timer, HelpCircle, BrainCircuit, Play, Sparkles, Loader2, CheckCircle2, XCircle } from "lucide-react"
import { useCollection, useUser, useFirestore, useMemoFirebase } from "@/firebase"
import { collection, doc, query, orderBy, Timestamp } from "firebase/firestore"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"

export default function QuizzesPage() {
  const { user } = useUser()
  const db = useFirestore()
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)

  // Fetch all quizzes
  const quizzesQuery = useMemoFirebase(() => query(collection(db, "quizzes")), [db])
  const { data: quizzes, isLoading: quizzesLoading } = useCollection(quizzesQuery)

  // Fetch questions for active quiz
  const questionsQuery = useMemoFirebase(() => {
    if (!activeQuizId) return null
    return query(collection(db, "quizzes", activeQuizId, "questions"), orderBy("order", "asc"))
  }, [db, activeQuizId])
  const { data: questions, isLoading: questionsLoading } = useCollection(questionsQuery)

  const activeQuiz = useMemo(() => quizzes?.find(q => q.id === activeQuizId), [quizzes, activeQuizId])

  const handleStartQuiz = (id: string) => {
    setActiveQuizId(id)
    setCurrentQuestionIndex(0)
    setScore(0)
    setIsFinished(false)
    setSelectedAnswer(null)
  }

  const handleNext = () => {
    if (!questions) return

    const isCorrect = selectedAnswer === questions[currentQuestionIndex].correctAnswer
    if (isCorrect) setScore(prev => prev + 1)

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
      setSelectedAnswer(null)
    } else {
      setIsFinished(true)
      saveResults(score + (isCorrect ? 1 : 0))
    }
  }

  const saveResults = (finalScore: number) => {
    if (!user || !activeQuizId || !questions) return
    
    const attemptId = doc(collection(db, "users", user.uid, "quizAttempts")).id
    const attemptRef = doc(db, "users", user.uid, "quizAttempts", attemptId)
    
    const percentage = Math.round((finalScore / questions.length) * 100)
    
    setDocumentNonBlocking(attemptRef, {
      id: attemptId,
      userId: user.uid,
      quizId: activeQuizId,
      startTime: Timestamp.now().toDate().toISOString(),
      endTime: Timestamp.now().toDate().toISOString(),
      score: percentage,
      isCompleted: true
    }, { merge: true })
  }

  if (activeQuizId && questionsLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="h-10 w-10 text-primary animate-spin" />
        <p className="text-muted-foreground">Loading quiz questions...</p>
      </div>
    )
  }

  if (activeQuizId && isFinished) {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="h-32 w-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
          <Trophy className="h-16 w-16 text-primary" />
        </div>
        <div className="space-y-2">
          <h2 className="text-4xl font-bold font-headline">Quiz Completed!</h2>
          <p className="text-xl text-muted-foreground">You scored {Math.round((score / (questions?.length || 1)) * 100)}%</p>
        </div>
        <Card className="border-none shadow-sm p-8 bg-muted/30 rounded-3xl">
          <div className="flex justify-around items-center">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Correct</p>
              <p className="text-3xl font-bold text-emerald-500">{score}</p>
            </div>
            <div className="h-12 w-px bg-border"></div>
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Total Questions</p>
              <p className="text-3xl font-bold">{questions?.length}</p>
            </div>
          </div>
        </Card>
        <Button onClick={() => setActiveQuizId(null)} className="rounded-full px-12 h-12 text-lg">
          Back to Quizzes
        </Button>
      </div>
    )
  }

  if (activeQuizId && questions && questions.length > 0) {
    const currentQuestion = questions[currentQuestionIndex]
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100

    return (
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setActiveQuizId(null)} className="rounded-full">
            ← Exit Quiz
          </Button>
          <div className="flex items-center gap-4">
            <div className="text-sm font-bold text-muted-foreground">
              Question {currentQuestionIndex + 1} of {questions.length}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden">
          <CardHeader className="p-10 pb-6 text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full mx-auto inline-block">
              {activeQuiz?.difficulty} • {activeQuiz?.title}
            </span>
            <CardTitle className="text-3xl font-headline leading-tight">{currentQuestion.questionText}</CardTitle>
          </CardHeader>
          <CardContent className="px-10 pb-10 space-y-4">
            {currentQuestion.options?.map((option: string, i: number) => (
              <button 
                key={i} 
                onClick={() => setSelectedAnswer(option)}
                className={`w-full p-6 text-left rounded-3xl border-2 transition-all duration-300 group flex items-center gap-4 ${
                  selectedAnswer === option 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border/50 hover:border-primary hover:bg-primary/5'
                }`}
              >
                <div className={`h-10 w-10 rounded-2xl flex items-center justify-center font-bold transition-colors ${
                  selectedAnswer === option 
                  ? 'bg-primary text-white' 
                  : 'bg-muted group-hover:bg-primary group-hover:text-white'
                }`}>
                  {String.fromCharCode(65 + i)}
                </div>
                <span className="text-lg font-medium">{option}</span>
              </button>
            ))}
          </CardContent>
          <CardFooter className="bg-muted/30 p-6 flex justify-between items-center px-10">
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <HelpCircle className="h-4 w-4" /> Select the best answer
            </p>
            <Button 
              className="rounded-full px-10 h-12 shadow-lg shadow-primary/20"
              disabled={!selectedAnswer}
              onClick={handleNext}
            >
              {currentQuestionIndex === questions.length - 1 ? "Finish Quiz" : "Next Question"} <ArrowRight className="ml-2 h-4 w-4" />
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

      {quizzesLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => <Card key={i} className="h-64 animate-pulse bg-muted" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quizzes?.length === 0 ? (
             <Card className="col-span-full p-12 text-center space-y-4 opacity-50 border-2 border-dashed border-border rounded-3xl">
               <BrainCircuit className="h-12 w-12 mx-auto text-muted-foreground" />
               <p className="text-xl font-bold">No quizzes available yet.</p>
               <p className="text-sm text-muted-foreground">Contact your administrator to add some content.</p>
             </Card>
          ) : (
            quizzes?.map((quiz) => (
              <Card key={quiz.id} className="border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-[2rem] overflow-hidden group">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-start mb-4">
                    <div className="h-12 w-12 rounded-2xl bg-muted group-hover:bg-primary/10 transition-colors flex items-center justify-center">
                      <BrainCircuit className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="outline" className="rounded-full uppercase text-[10px] tracking-widest">{quiz.difficulty}</Badge>
                  </div>
                  <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">{quiz.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{quiz.description}</CardDescription>
                </CardHeader>
                <CardFooter className="px-6 py-4 bg-muted/30 group-hover:bg-primary/5 transition-colors">
                  <Button variant="ghost" className="w-full rounded-full gap-2 font-bold group-hover:text-primary" onClick={() => handleStartQuiz(quiz.id)}>
                    <Play className="h-4 w-4 fill-current" /> Start Quiz
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
        </div>
      )}
    </div>
  )
}
