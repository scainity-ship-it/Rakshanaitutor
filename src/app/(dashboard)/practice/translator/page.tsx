
"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Languages, Sparkles, RotateCcw, Copy, Check } from "lucide-react"
import { translateText, type TranslationOutput } from "@/ai/flows/translation-flow"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"

export const maxDuration = 60;

export default function TranslatorPage() {
  const [text, setText] = useState("")
  const [targetLang, setTargetLang] = useState("Sinhala")
  const [isTranslating, setIsTranslating] = useState(false)
  const [result, setResult] = useState<TranslationOutput | null>(null)
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const handleTranslate = async () => {
    if (!text.trim()) return
    setIsTranslating(true)
    try {
      const res = await translateText({ text, targetLanguage: targetLang })
      setResult(res)
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Translation Error",
        description: "Could not complete the translation. Please try again."
      })
    } finally {
      setIsTranslating(false)
    }
  }

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result.translatedText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Rakshan AI Tutor - Translator</h1>
        <p className="text-muted-foreground">Translate English text into your native language with AI context.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Languages className="h-5 w-5 text-primary" /> English to {targetLang}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Target Language</label>
              <Select value={targetLang} onValueChange={setTargetLang}>
                <SelectTrigger className="rounded-2xl border-border/50 bg-muted/20">
                  <SelectValue placeholder="Select Language" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="Sinhala">Sinhala</SelectItem>
                  <SelectItem value="Tamil">Tamil</SelectItem>
                  <SelectItem value="French">French</SelectItem>
                  <SelectItem value="Spanish">Spanish</SelectItem>
                  <SelectItem value="German">German</SelectItem>
                  <SelectItem value="Japanese">Japanese</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Textarea 
              placeholder="Type English text here..." 
              className="min-h-[250px] rounded-3xl bg-muted/20 border-border/50 text-lg leading-relaxed resize-none p-6"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </CardContent>
          <CardFooter className="bg-muted/30 p-6 flex justify-between gap-4">
            <Button variant="ghost" className="rounded-full" onClick={() => { setText(""); setResult(null); }}>
              <RotateCcw className="h-4 w-4 mr-2" /> Reset
            </Button>
            <Button 
              className="rounded-full px-8 shadow-lg shadow-primary/20" 
              onClick={handleTranslate}
              disabled={isTranslating || !text.trim()}
            >
              {isTranslating ? "Translating..." : "Translate with Rakshan AI"} <Sparkles className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-6">
          {!result && !isTranslating && (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-12 text-center space-y-4 opacity-50 border-2 border-dashed border-border rounded-[2.5rem] bg-white/30">
              <div className="bg-muted p-8 rounded-full">
                <Languages className="h-12 w-12 text-muted-foreground" />
              </div>
              <div>
                <p className="font-bold text-xl">Rakshan AI Translation</p>
                <p className="text-sm max-w-xs mx-auto text-muted-foreground">
                  Your translation and context explanation will appear here.
                </p>
              </div>
            </div>
          )}

          {isTranslating && (
            <Card className="border-none shadow-sm rounded-[2.5rem] animate-pulse h-full min-h-[400px] flex items-center justify-center">
              <div className="text-center space-y-4">
                <Sparkles className="h-12 w-12 text-primary animate-spin mx-auto" />
                <p className="font-bold text-lg">Rakshan AI is translating...</p>
              </div>
            </Card>
          )}

          {result && (
            <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
              <Card className="border-none shadow-lg rounded-[2.5rem] bg-white border-l-8 border-primary">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-xs font-bold uppercase tracking-widest text-primary">Result</CardTitle>
                  <Button variant="ghost" size="icon" onClick={handleCopy} className="rounded-full">
                    {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <p className="text-2xl font-medium leading-relaxed">{result.translatedText}</p>
                </CardContent>
              </Card>

              {result.explanation && (
                <Card className="border-none shadow-sm rounded-[2rem] bg-accent/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Rakshan AI Context</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <p className="text-sm leading-relaxed text-muted-foreground">{result.explanation}</p>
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
