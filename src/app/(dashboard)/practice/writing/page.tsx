
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Sparkles, RotateCcw, Copy, Check, Lightbulb } from "lucide-react"
import { writingAssistant, type WritingAssistantOutput } from "@/ai/flows/writing-assistant-flow"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Textarea } from "@/components/ui/textarea"

export const maxDuration = 60;

export default function WritingAssistantPage() {
  const [topic, setTopic] = useState("")
  const [format, setFormat] = useState<'essay' | 'email' | 'formal_letter' | 'creative'>("essay")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<WritingAssistantOutput | null>(null)
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const handleAnalyze = async () => {
    if (!topic.trim()) return
    setIsAnalyzing(true)
    try {
      const res = await writingAssistant({ topic, format })
      setResult(res)
    } catch (err) {
      toast({
        variant: "destructive",
        title: "AI Analysis Error",
        description: "Could not generate writing suggestions."
      })
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Rakshan AI Tutor - Writing Assistant</h1>
        <p className="text-muted-foreground">Improve your writing structure and style with AI coaching.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> Draft your Content
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Format</label>
              <Select value={format} onValueChange={(v: any) => setFormat(v)}>
                <SelectTrigger className="rounded-2xl border-border/50 bg-muted/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="essay">Academic Essay</SelectItem>
                  <SelectItem value="email">Professional Email</SelectItem>
                  <SelectItem value="formal_letter">Formal Letter</SelectItem>
                  <SelectItem value="creative">Creative Writing</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Textarea 
              className="w-full min-h-[250px] rounded-3xl bg-muted/20 border-border/50 text-lg leading-relaxed resize-none p-6 outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Enter your topic or draft for Rakshan AI..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </CardContent>
          <CardFooter className="bg-muted/30 p-6 flex justify-between gap-4">
            <Button variant="ghost" className="rounded-full" onClick={() => { setTopic(""); setResult(null); }}>
              <RotateCcw className="h-4 w-4 mr-2" /> Reset
            </Button>
            <Button 
              className="rounded-full px-8 shadow-lg shadow-primary/20" 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !topic.trim()}
            >
              {isAnalyzing ? "Coaching..." : "Get Rakshan AI Help"} <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-6">
          {!result && !isAnalyzing && (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-12 text-center space-y-4 opacity-50 border-2 border-dashed border-border rounded-[2.5rem] bg-white/30">
              <div className="bg-muted p-8 rounded-full">
                <FileText className="h-12 w-12 text-muted-foreground" />
              </div>
              <div>
                <p className="font-bold text-xl">Rakshan AI Coach</p>
                <p className="text-sm max-w-xs mx-auto text-muted-foreground">
                  Choose a format and enter your text to see how Rakshan AI improves it.
                </p>
              </div>
            </div>
          )}

          {isAnalyzing && (
            <Card className="border-none shadow-sm rounded-[2.5rem] animate-pulse h-full min-h-[400px] flex items-center justify-center">
              <div className="text-center space-y-4">
                <Sparkles className="h-12 w-12 text-primary animate-spin mx-auto" />
                <p className="font-bold text-lg">Rakshan AI is drafting...</p>
              </div>
            </Card>
          )}

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <Card className="border-none shadow-lg rounded-[2.5rem] bg-white border-l-8 border-primary">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-primary">Suggested Draft</CardTitle>
                  <Button variant="ghost" size="icon" onClick={() => { navigator.clipboard.writeText(result.suggestedDraft); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="rounded-full">
                    {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <p className="text-lg leading-relaxed">{result.suggestedDraft}</p>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-none shadow-sm rounded-[2rem] bg-blue-50/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-blue-600 flex items-center gap-2">
                      <FileText className="h-3 w-3" /> Structure
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <ul className="text-sm space-y-2 list-disc list-inside text-muted-foreground">
                      {result.structureTips.map((tip, i) => <li key={i}>{tip}</li>)}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm rounded-[2rem] bg-emerald-50/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-emerald-600 flex items-center gap-2">
                      <Lightbulb className="h-3 w-3" /> Vocabulary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <div className="flex flex-wrap gap-2">
                      {result.vocabularySuggestions.map((word, i) => (
                        <span key={i} className="bg-white px-2 py-1 rounded-lg text-xs font-medium border border-emerald-100">{word}</span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
