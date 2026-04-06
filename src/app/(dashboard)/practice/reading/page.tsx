
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScanText, Sparkles, RotateCcw, BookOpen, HelpCircle } from "lucide-react"
import { analyzeReading, type ReadingOutput } from "@/ai/flows/reading-comprehension-flow"
import { useToast } from "@/hooks/use-toast"
import { Textarea } from "@/components/ui/textarea"

export const maxDuration = 60;

export default function ReadingPage() {
  const [passage, setPassage] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<ReadingOutput | null>(null)
  const { toast } = useToast()

  const handleAnalyze = async () => {
    if (!passage.trim()) return
    setIsAnalyzing(true)
    try {
      const res = await analyzeReading({ passage })
      setResult(res)
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Analysis Error",
        description: "Could not process the reading passage."
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Rakshan AI Tutor - Reading Analysis</h1>
        <p className="text-muted-foreground">Deepen your understanding of complex English texts with AI analysis.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-primary" /> Reading Passage
            </CardTitle>
            <CardDescription>Paste an article or essay for Rakshan AI to analyze.</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea 
              className="w-full min-h-[300px] rounded-3xl bg-muted/20 border-border/50 text-lg leading-relaxed resize-none p-6 outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Paste your text here..."
              value={passage}
              onChange={(e) => setPassage(e.target.value)}
            />
          </CardContent>
          <CardFooter className="bg-muted/30 p-6 flex justify-between gap-4">
            <Button variant="ghost" className="rounded-full" onClick={() => { setPassage(""); setResult(null); }}>
              <RotateCcw className="h-4 w-4 mr-2" /> Reset
            </Button>
            <Button 
              className="rounded-full px-8 shadow-lg shadow-primary/20" 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !passage.trim()}
            >
              {isAnalyzing ? "Analyzing..." : "Analyze with AI"} <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-6">
          {!result && !isAnalyzing && (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-12 text-center space-y-4 opacity-50 border-2 border-dashed border-border rounded-[2.5rem] bg-white/30">
              <div className="bg-muted p-8 rounded-full">
                <ScanText className="h-12 w-12 text-muted-foreground" />
              </div>
              <div>
                <p className="font-bold text-xl">Rakshan AI Results</p>
                <p className="text-sm max-w-xs mx-auto text-muted-foreground">
                  Get a summary, comprehension questions, and vocabulary definitions instantly.
                </p>
              </div>
            </div>
          )}

          {isAnalyzing && (
            <Card className="border-none shadow-sm rounded-[2.5rem] animate-pulse h-full min-h-[400px] flex items-center justify-center">
              <div className="text-center space-y-4">
                <Sparkles className="h-12 w-12 text-primary animate-spin mx-auto" />
                <p className="font-bold text-lg">Rakshan AI is reading...</p>
              </div>
            </Card>
          )}

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <Card className="border-none shadow-lg rounded-[2.5rem] bg-white">
                <CardHeader>
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-primary">Summary</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <p className="text-sm leading-relaxed text-muted-foreground">{result.summary}</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm rounded-[2rem] bg-accent/5">
                <CardHeader>
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <HelpCircle className="h-3 w-3" /> Comprehension Check
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 p-8 pt-0">
                  {result.questions.map((q, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-white shadow-sm space-y-2">
                      <p className="font-bold text-sm">{q.question}</p>
                      <p className="text-xs text-muted-foreground italic">Hint: {q.hint}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm rounded-[2rem]">
                <CardHeader>
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Key Terms</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 p-8 pt-0">
                  {result.keyTerms.map((term, i) => (
                    <div key={i} className="p-3 rounded-xl bg-muted/20">
                      <p className="font-bold text-primary text-sm">{term.term}</p>
                      <p className="text-xs text-muted-foreground">{term.meaning}</p>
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
