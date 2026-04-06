
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sparkles, RotateCcw, BrainCircuit, Lightbulb, CheckCircle2 } from "lucide-react"
import { buildSentence, type SentenceBuilderOutput } from "@/ai/flows/sentence-builder-flow"
import { useToast } from "@/hooks/use-toast"

export const maxDuration = 60;

export default function SentenceBuilderPage() {
  const [words, setWords] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<SentenceBuilderOutput | null>(null)
  const { toast } = useToast()

  const handleBuild = async () => {
    if (!words.trim()) return
    setIsGenerating(true)
    try {
      const res = await buildSentence({ words })
      setResult(res)
    } catch (err) {
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "Could not build a sentence from those words."
      })
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Rakshan AI Tutor - Sentence Builder</h1>
        <p className="text-muted-foreground">Give us a few words, and we'll help you construct a perfect sentence.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-primary" /> Input Words
            </CardTitle>
            <CardDescription>Enter a few words for Rakshan AI to connect.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Input 
              placeholder="e.g., apple, table, morning, eat" 
              className="h-16 rounded-2xl bg-muted/20 border-border/50 text-lg px-6"
              value={words}
              onChange={(e) => setWords(e.target.value)}
            />
            <p className="text-xs text-muted-foreground px-2">
              Tip: The more words you provide, the more complex the sentence will be.
            </p>
          </CardContent>
          <CardFooter className="bg-muted/30 p-6 flex justify-between gap-4">
            <Button variant="ghost" className="rounded-full" onClick={() => { setWords(""); setResult(null); }}>
              <RotateCcw className="h-4 w-4 mr-2" /> Reset
            </Button>
            <Button 
              className="rounded-full px-8 h-12 shadow-lg shadow-primary/20" 
              onClick={handleBuild}
              disabled={isGenerating || !words.trim()}
            >
              {isGenerating ? "Building..." : "Build Sentence"} <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-6">
          {!result && !isGenerating && (
            <div className="h-full min-h-[350px] flex flex-col items-center justify-center p-12 text-center space-y-4 opacity-50 border-2 border-dashed border-border rounded-[2.5rem] bg-white/30">
              <div className="bg-muted p-8 rounded-full">
                <BrainCircuit className="h-12 w-12 text-muted-foreground" />
              </div>
              <div>
                <p className="font-bold text-xl">Rakshan AI Result</p>
                <p className="text-sm max-w-xs mx-auto text-muted-foreground">
                  Construct perfect grammar from just a few fragments.
                </p>
              </div>
            </div>
          )}

          {isGenerating && (
            <Card className="border-none shadow-sm rounded-[2.5rem] animate-pulse h-full min-h-[350px] flex items-center justify-center">
              <div className="text-center space-y-4">
                <Sparkles className="h-12 w-12 text-primary animate-spin mx-auto" />
                <p className="font-bold text-lg">Rakshan AI is thinking...</p>
              </div>
            </Card>
          )}

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <Card className="border-none shadow-lg rounded-[2.5rem] bg-white border-l-8 border-primary">
                <CardHeader>
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                    <CheckCircle2 className="h-3 w-3" /> Suggested Sentence
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <p className="text-2xl font-medium leading-relaxed italic">"{result.suggestedSentence}"</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm rounded-[2rem] bg-accent/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Lightbulb className="h-3 w-3" /> Rakshan AI Explanation
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <p className="text-sm leading-relaxed text-muted-foreground">{result.explanation}</p>
                </CardContent>
              </Card>

              {result.alternative && (
                <Card className="border-none shadow-sm rounded-[2rem]">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Alternative Version</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <p className="text-sm italic text-muted-foreground">"{result.alternative}"</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
