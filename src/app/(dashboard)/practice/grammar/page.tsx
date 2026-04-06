"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { PencilLine, Sparkles, CheckCircle, RotateCcw, AlertCircle } from "lucide-react"
import { grammarCorrection, type GrammarCorrectionOutput } from "@/ai/flows/grammar-correction-flow"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useUser, useFirestore } from "@/firebase"
import { collection, doc, Timestamp } from "firebase/firestore"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"

export const maxDuration = 60;

export default function GrammarPage() {
  const { user } = useUser()
  const db = useFirestore()
  const [text, setText] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<GrammarCorrectionOutput | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleCorrect = async () => {
    if (!text.trim() || !user) return
    
    setIsAnalyzing(true)
    setError(null)
    setResult(null)
    
    try {
      const response = await grammarCorrection({ text })
      setResult(response)

      // Save to Firestore
      const sessionId = doc(collection(db, "users", user.uid, "grammarCorrectionSessions")).id
      const sessionRef = doc(db, "users", user.uid, "grammarCorrectionSessions", sessionId)
      
      setDocumentNonBlocking(sessionRef, {
        id: sessionId,
        userId: user.uid,
        originalText: text,
        correctedText: response.correctedText,
        feedback: response.suggestions.join("\n"),
        correctionDate: Timestamp.now().toDate().toISOString()
      }, { merge: true })

    } catch (err: any) {
      console.error(err)
      setError(err.message || "Failed to analyze text. Please try again.")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleReset = () => {
    setText("")
    setResult(null)
    setError(null)
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Rakshan AI Tutor - Grammar Tool</h1>
        <p className="text-muted-foreground">Type or paste your text below to get instant corrections and feedback.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Input Card */}
        <Card className="border-none shadow-sm h-full flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PencilLine className="h-5 w-5 text-primary" /> Your Text
            </CardTitle>
            <CardDescription>Enter up to 1000 characters of English text.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <Textarea 
              placeholder="e.g., I has went to the market yesterday for buy some apple." 
              className="min-h-[300px] text-lg leading-relaxed resize-none focus:ring-primary/20 bg-muted/20"
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isAnalyzing}
            />
            <div className="flex justify-end text-xs text-muted-foreground">
              {text.length} / 1000 characters
            </div>
          </CardContent>
          <CardFooter className="flex justify-between gap-4 py-6 border-t border-border/40">
            <Button variant="ghost" onClick={handleReset} disabled={isAnalyzing || !text}>
              <RotateCcw className="h-4 w-4 mr-2" /> Reset
            </Button>
            <Button 
              className="px-8 rounded-full shadow-lg shadow-primary/20" 
              onClick={handleCorrect}
              disabled={isAnalyzing || !text.trim()}
            >
              {isAnalyzing ? (
                <>
                  <span className="animate-spin mr-2">◌</span> Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 mr-2" /> Analyze Grammar
                </>
              )}
            </Button>
          </CardFooter>
        </Card>

        {/* Output Area */}
        <div className="space-y-6">
          {isAnalyzing && (
            <Card className="border-none shadow-sm animate-pulse">
              <CardContent className="p-12 text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-primary animate-bounce" />
                </div>
                <div className="space-y-2">
                  <p className="font-bold text-lg">AI is processing...</p>
                  <p className="text-sm text-muted-foreground">Identifying errors and generating suggestions.</p>
                </div>
                <Progress value={45} className="h-2 w-full max-w-xs mx-auto" />
              </CardContent>
            </Card>
          )}

          {error && (
            <Alert variant="destructive" className="animate-in fade-in zoom-in duration-300">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {!isAnalyzing && !result && !error && (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center space-y-4 opacity-50 border-2 border-dashed border-border rounded-3xl">
              <div className="bg-muted p-6 rounded-full">
                <Sparkles className="h-10 w-10 text-muted-foreground" />
              </div>
              <div>
                <p className="font-bold text-lg">Results will appear here</p>
                <p className="text-sm max-w-xs mx-auto text-muted-foreground leading-relaxed">
                  Once you submit your text, Rakshan AI Tutor will show you the corrected version and detailed suggestions.
                </p>
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              <Card className="border-none shadow-sm border-l-4 border-l-primary overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-bold uppercase tracking-widest text-primary">Corrected Text</CardTitle>
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <p className="text-xl leading-relaxed font-medium">
                    {result.correctedText}
                  </p>
                </CardContent>
                <CardFooter className="bg-primary/5 py-4">
                  <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 rounded-full" onClick={() => navigator.clipboard.writeText(result.correctedText)}>
                    Copy to Clipboard
                  </Button>
                </CardFooter>
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader>
                  <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">AI Insights & Suggestions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {result.suggestions.map((suggestion, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-2xl bg-muted/30">
                      <div className="h-6 w-6 rounded-full bg-accent text-primary flex items-center justify-center shrink-0 font-bold text-xs">
                        {i + 1}
                      </div>
                      <p className="text-sm leading-relaxed">{suggestion}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
