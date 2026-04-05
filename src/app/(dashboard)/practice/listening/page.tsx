"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Headphones, 
  Play, 
  Sparkles, 
  RotateCcw, 
  Loader2, 
  Volume2, 
  CheckCircle2, 
  Trophy, 
  AlertCircle,
  BrainCircuit,
  Lightbulb,
  FileText
} from "lucide-react"
import { generateListeningAudio, generateRandomPassage, type RandomPassageOutput } from "@/ai/flows/listening-practice-flow"
import { evaluateListening, type ListeningEvaluationOutput } from "@/ai/flows/listening-evaluation-flow"
import { useToast } from "@/hooks/use-toast"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"

type ChallengeState = 'idle' | 'loading_content' | 'listening' | 'evaluating' | 'result'

export default function ListeningPage() {
  const [state, setState] = useState<ChallengeState>('idle')
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate')
  const [voice, setVoice] = useState<'Algenib' | 'Achernar' | 'Orion'>("Algenib")
  const [passage, setPassage] = useState<RandomPassageOutput | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [studentText, setStudentText] = useState("")
  const [result, setResult] = useState<ListeningEvaluationOutput | null>(null)
  const { toast } = useToast()

  const startNewChallenge = async () => {
    setState('loading_content')
    setStudentText("")
    setResult(null)
    setPassage(null)
    setAudioUrl(null)

    try {
      // 1. Generate random passage
      const passageData = await generateRandomPassage({ difficulty })
      setPassage(passageData)

      // 2. Generate audio for that passage
      const audioData = await generateListeningAudio({ 
        text: passageData.text, 
        voice 
      })
      setAudioUrl(audioData.audioDataUri)
      setState('listening')
      
      toast({
        title: "Challenge Ready",
        description: "Listen carefully and type what you hear."
      })
    } catch (err: any) {
      console.error(err)
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate challenge. Please try again."
      })
      setState('idle')
    }
  }

  const handleSubmit = async () => {
    if (!studentText.trim() || !passage) return
    setState('evaluating')
    
    try {
      const evaluation = await evaluateListening({
        originalText: passage.text,
        studentTranscription: studentText
      })
      setResult(evaluation)
      setState('result')
    } catch (err) {
      console.error(err)
      toast({
        variant: "destructive",
        title: "Evaluation Failed",
        description: "Could not evaluate your transcription."
      })
      setState('listening')
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto pb-12">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Listening Dictation Challenge</h1>
        <p className="text-muted-foreground">Improve your comprehension and writing by transcribing AI-generated native speech.</p>
      </div>

      {state === 'idle' && (
        <Card className="border-none shadow-xl rounded-[2.5rem] bg-white overflow-hidden">
          <CardHeader className="p-10 text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
              <Headphones className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-2xl font-headline">Ready for a Challenge?</CardTitle>
            <CardDescription className="max-w-md mx-auto">
              We'll generate a random English passage (1-2 minutes). Listen carefully and type exactly what you hear.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">Difficulty</label>
                <Select value={difficulty} onValueChange={(v: any) => setDifficulty(v)}>
                  <SelectTrigger className="rounded-2xl h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl">
                    <SelectItem value="beginner">Beginner (Slow & Simple)</SelectItem>
                    <SelectItem value="intermediate">Intermediate (Standard)</SelectItem>
                    <SelectItem value="advanced">Advanced (Fast & Complex)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-1">AI Voice</label>
                <Select value={voice} onValueChange={(v: any) => setVoice(v)}>
                  <SelectTrigger className="rounded-2xl h-12">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl">
                    <SelectItem value="Algenib">Native British (Algenib)</SelectItem>
                    <SelectItem value="Achernar">Native American (Achernar)</SelectItem>
                    <SelectItem value="Orion">Academic Voice (Orion)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
          <CardFooter className="p-10 justify-center">
            <Button className="rounded-full px-12 h-14 text-lg shadow-lg shadow-primary/20" onClick={startNewChallenge}>
              Start New Challenge <Sparkles className="ml-2 h-5 w-5" />
            </Button>
          </CardFooter>
        </Card>
      )}

      {state === 'loading_content' && (
        <Card className="border-none shadow-sm rounded-[2.5rem] h-[400px] flex items-center justify-center">
          <div className="text-center space-y-6">
            <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto" />
            <div className="space-y-2">
              <p className="font-bold text-xl">Creating your challenge...</p>
              <p className="text-sm text-muted-foreground">AI is writing a unique passage and generating native speech.</p>
            </div>
          </div>
        </Card>
      )}

      {(state === 'listening' || state === 'evaluating') && (
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
          <Card className="border-none shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
            <CardHeader className="bg-primary/5 p-8 border-b border-primary/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-primary p-2 rounded-xl">
                    <Volume2 className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Listen & Transcribe</CardTitle>
                    <CardDescription>Topic: {passage?.topic}</CardDescription>
                  </div>
                </div>
                <Button variant="ghost" className="rounded-full text-muted-foreground" onClick={() => setState('idle')}>
                  Cancel
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              {/* Audio Section */}
              <div className="bg-muted/30 p-8 rounded-[2rem] border-2 border-primary/5 text-center space-y-4">
                <audio key={audioUrl} controls className="w-full h-14 mx-auto rounded-full shadow-sm">
                  <source src={audioUrl!} type="audio/wav" />
                </audio>
                <p className="text-sm text-muted-foreground italic">
                  Tip: You can replay the audio as many times as you need.
                </p>
              </div>

              {/* Transcription Area */}
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-2">Your Transcription</label>
                <Textarea 
                  className="min-h-[300px] rounded-[2rem] p-8 text-lg leading-relaxed bg-white border-2 border-muted focus:border-primary/50 transition-all resize-none"
                  placeholder="Type what you hear here..."
                  value={studentText}
                  onChange={(e) => setStudentText(e.target.value)}
                  disabled={state === 'evaluating'}
                />
              </div>
            </CardContent>
            <CardFooter className="p-8 bg-muted/20 justify-end">
              <Button 
                className="rounded-full px-12 h-14 text-lg shadow-lg" 
                onClick={handleSubmit}
                disabled={!studentText.trim() || state === 'evaluating'}
              >
                {state === 'evaluating' ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Evaluating...
                  </>
                ) : (
                  <>Submit Transcription <CheckCircle2 className="ml-2 h-5 w-5" /></>
                )}
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}

      {state === 'result' && result && (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Score Summary */}
            <Card className="lg:col-span-1 border-none shadow-xl bg-primary text-white rounded-[2.5rem] overflow-hidden">
              <CardContent className="p-10 flex flex-col items-center justify-center h-full space-y-6">
                <div className="h-24 w-24 bg-white/20 rounded-full flex items-center justify-center border border-white/30 backdrop-blur-md">
                  <Trophy className="h-12 w-12 text-white" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-xs font-bold uppercase tracking-widest text-white/70">Accuracy Score</p>
                  <p className="text-7xl font-bold font-headline">{result.score}%</p>
                </div>
                <div className="w-full space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Precision</span>
                    <span>{result.accuracyPercentage}%</span>
                  </div>
                  <Progress value={result.accuracyPercentage} className="bg-white/20 h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="lg:col-span-2 border-none shadow-xl rounded-[2.5rem] bg-white">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Lightbulb className="h-6 w-6 text-amber-500" /> AI Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <div className="p-6 bg-muted/30 rounded-2xl border-l-4 border-primary">
                  <p className="text-sm leading-relaxed">{result.feedback}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {result.recommendations.map((rec, i) => (
                    <div key={i} className="flex gap-3 items-start p-4 bg-muted/10 rounded-xl">
                      <div className="h-2 w-2 mt-1.5 bg-primary rounded-full shrink-0" />
                      <p className="text-sm">{rec}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Comparison View */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none shadow-sm rounded-[2rem]">
              <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-primary">Original Passage</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <p className="text-lg leading-relaxed italic text-muted-foreground">{passage?.text}</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm rounded-[2rem]">
              <CardHeader>
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-primary">Your Attempt</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0">
                <p className="text-lg leading-relaxed italic">{studentText}</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center gap-4">
            <Button variant="outline" className="rounded-full px-8 h-12" onClick={() => setState('idle')}>
              <RotateCcw className="mr-2 h-4 w-4" /> Try Again
            </Button>
            <Button className="rounded-full px-8 h-12" onClick={startNewChallenge}>
              New Challenge <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

function ArrowRight(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}
