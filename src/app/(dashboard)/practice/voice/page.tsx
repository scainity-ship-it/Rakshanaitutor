"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mic, Square, Sparkles, Volume2, RotateCcw, CheckCircle2, Trophy, Clock, Target } from "lucide-react"
import { voicePracticeFeedback, type VoicePracticeFeedbackOutput } from "@/ai/flows/voice-practice-feedback-flow"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useUser, useFirestore } from "@/firebase"
import { collection, doc, Timestamp } from "firebase/firestore"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"

export default function VoicePracticePage() {
  const { user } = useUser()
  const db = useFirestore()
  const [isRecording, setIsRecording] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<VoicePracticeFeedbackOutput | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [referenceText] = useState("Technology plays a vital role in modern education by providing students with access to a vast array of resources and information.")
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])

  const startRecording = async () => {
    setError(null)
    setResult(null)
    chunksRef.current = []
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      mediaRecorderRef.current = recorder
      
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }
      
      recorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' })
        await processAudio(audioBlob)
      }
      
      recorder.start()
      setIsRecording(true)
    } catch (err) {
      console.error(err)
      setError("Please allow microphone access to practice speaking.")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop())
    }
  }

  const processAudio = async (blob: Blob) => {
    if (!user) return
    setIsAnalyzing(true)
    try {
      const reader = new FileReader()
      reader.readAsDataURL(blob)
      reader.onloadend = async () => {
        const dataUri = reader.result as string
        const response = await voicePracticeFeedback({
          audioDataUri: dataUri,
          referenceText: referenceText
        })
        setResult(response)

        // Save to Firestore
        const sessionId = doc(collection(db, "users", user.uid, "voicePracticeSessions")).id
        const sessionRef = doc(db, "users", user.uid, "voicePracticeSessions", sessionId)
        
        setDocumentNonBlocking(sessionRef, {
          id: sessionId,
          userId: user.uid,
          promptText: referenceText,
          recordedAudioUrl: "local-blob", // In real app, upload to storage first
          aiFeedback: response.pronunciationFeedback + "\n" + response.fluencyFeedback,
          pronunciationScore: response.overallScore, // Simplified
          fluencyScore: response.overallScore,
          overallScore: response.overallScore,
          practiceDate: Timestamp.now().toDate().toISOString()
        }, { merge: true })
      }
    } catch (err) {
      console.error(err)
      setError("Failed to analyze audio. Please try speaking clearly.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">AI Voice Practice</h1>
        <p className="text-muted-foreground">Speak the sentence below and receive instant feedback on your fluency and pronunciation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Practice Card */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm overflow-hidden bg-white/50 backdrop-blur-md rounded-[2.5rem]">
            <CardHeader className="p-10 pb-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-primary px-3 py-1 bg-primary/10 rounded-full">Practice Phrase</span>
              </div>
              <CardTitle className="text-2xl font-headline leading-relaxed text-center italic">
                "{referenceText}"
              </CardTitle>
            </CardHeader>
            <CardContent className="p-10 pt-6 flex flex-col items-center gap-10">
              <div className="relative">
                {isRecording && (
                  <div className="absolute inset-0 -m-4 rounded-full border-4 border-primary/20 animate-ping"></div>
                )}
                <button 
                  onClick={isRecording ? stopRecording : startRecording}
                  disabled={isAnalyzing}
                  className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl ${
                    isRecording 
                    ? 'bg-destructive text-white scale-110' 
                    : 'bg-primary text-white hover:scale-105 hover:bg-primary/90'
                  } disabled:opacity-50 disabled:cursor-not-allowed shadow-current/20`}
                >
                  {isRecording ? <Square className="h-10 w-10" /> : <Mic className="h-10 w-10" />}
                </button>
              </div>

              <div className="text-center space-y-2">
                <p className="font-bold text-lg">
                  {isRecording ? "Listening..." : isAnalyzing ? "AI is analyzing your voice..." : "Tap to record"}
                </p>
                <p className="text-sm text-muted-foreground max-w-[280px] mx-auto">
                  {isRecording ? "Speak clearly at a natural pace." : "Rakshan AI Tutor will grade your fluency."}
                </p>
              </div>
            </CardContent>
          </Card>

          {error && (
            <Alert variant="destructive" className="rounded-3xl animate-in zoom-in duration-300">
              <AlertTitle>Microphone Issue</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>

        {/* Feedback Area */}
        <div className="space-y-6">
          {!isAnalyzing && !result && (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-4 opacity-50 border-2 border-dashed border-border rounded-[2.5rem] bg-white/30">
              <div className="bg-muted p-8 rounded-full">
                <Mic className="h-12 w-12 text-muted-foreground" />
              </div>
              <div>
                <p className="font-bold text-xl">Feedback will appear here</p>
                <p className="text-sm max-w-xs mx-auto text-muted-foreground leading-relaxed">
                  After you finish speaking, we'll show your transcription, pronunciation score, and fluency feedback.
                </p>
              </div>
            </div>
          )}

          {isAnalyzing && (
            <Card className="border-none shadow-sm animate-pulse rounded-[2.5rem]">
              <CardContent className="p-12 text-center space-y-6">
                <div className="mx-auto w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center">
                  <Sparkles className="h-10 w-10 text-primary animate-spin" />
                </div>
                <div className="space-y-2">
                  <p className="font-bold text-2xl">Analyzing Fluency</p>
                  <p className="text-sm text-muted-foreground">Measuring pacing, rhythm, and accent.</p>
                </div>
                <Progress value={65} className="h-2 w-full max-w-xs mx-auto" />
              </CardContent>
            </Card>
          )}

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              {/* Score Card */}
              <Card className="border-none shadow-lg bg-primary text-white overflow-hidden rounded-[2.5rem]">
                <CardContent className="p-8 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-white/60">Overall Score</p>
                    <p className="text-6xl font-bold font-headline">{result.overallScore}</p>
                    <p className="text-sm font-medium text-white/80">Fantastic work! Keep it up.</p>
                  </div>
                  <div className="h-24 w-24 bg-white/20 rounded-full flex items-center justify-center border border-white/20 backdrop-blur-md">
                    <Trophy className="h-12 w-12 text-white" />
                  </div>
                </CardContent>
              </Card>

              {/* Transcription */}
              <Card className="border-none shadow-sm rounded-[2.5rem]">
                <CardHeader>
                  <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">AI Transcription</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <p className="text-xl italic font-medium leading-relaxed">
                    "{result.transcribedText}"
                  </p>
                </CardContent>
              </Card>

              {/* Detailed Feedback */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-none shadow-sm rounded-3xl">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 text-blue-500 font-bold text-xs uppercase tracking-wider">
                      <Clock className="h-4 w-4" /> Fluency
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed">
                    {result.fluencyFeedback}
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm rounded-3xl">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase tracking-wider">
                      <Target className="h-4 w-4" /> Pronunciation
                    </div>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed">
                    {result.pronunciationFeedback}
                  </CardContent>
                </Card>
              </div>

              {result.suggestions && (
                <Alert className="rounded-3xl bg-accent/20 border-accent/30">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <AlertTitle className="text-primary font-bold">Improvement Suggestion</AlertTitle>
                  <AlertDescription className="text-sm leading-relaxed">{result.suggestions}</AlertDescription>
                </Alert>
              )}

              <Button variant="outline" className="w-full rounded-full h-14 border-primary/20 bg-white" onClick={() => setResult(null)}>
                <RotateCcw className="h-4 w-4 mr-2" /> Try Again
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
