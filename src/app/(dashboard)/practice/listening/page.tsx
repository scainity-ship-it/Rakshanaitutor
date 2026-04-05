"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Headphones, Play, Sparkles, RotateCcw, Loader2, Volume2, AlertCircle } from "lucide-react"
import { generateListeningAudio, type ListeningOutput } from "@/ai/flows/listening-practice-flow"
import { useToast } from "@/hooks/use-toast"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function ListeningPage() {
  const [text, setText] = useState("Hello! Welcome to Rakshan AI Tutor. Let's practice your English listening skills today. Can you understand what I'm saying?")
  const [voice, setVoice] = useState<'Algenib' | 'Achernar' | 'Orion'>("Algenib")
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<ListeningOutput | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  const handleGenerate = async () => {
    if (!text.trim()) return
    setIsGenerating(true)
    setResult(null)
    setError(null)
    
    try {
      const res = await generateListeningAudio({ text, voice })
      setResult(res)
      toast({
        title: "Success",
        description: "Audio practice generated successfully."
      })
    } catch (err: any) {
      console.error(err)
      const errorMessage = err.message || "Could not generate audio. Please try again with different text."
      setError(errorMessage)
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "There was an error creating the audio."
      })
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Listening Practice</h1>
        <p className="text-muted-foreground">Improve your comprehension by listening to AI-generated native speech.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card className="border-none shadow-sm rounded-[2.5rem] overflow-hidden">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-primary" /> Practice Content
            </CardTitle>
            <CardDescription>Enter the text you want to hear or use the default script.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Select AI Voice</label>
              <Select value={voice} onValueChange={(v: any) => setVoice(v)}>
                <SelectTrigger className="rounded-2xl border-border/50 bg-muted/20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="rounded-2xl">
                  <SelectItem value="Algenib">Native British (Algenib)</SelectItem>
                  <SelectItem value="Achernar">Native American (Achernar)</SelectItem>
                  <SelectItem value="Orion">Academic Voice (Orion)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <textarea 
              className="w-full min-h-[200px] rounded-3xl bg-muted/20 border-border/50 text-lg leading-relaxed resize-none p-6 outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Enter text here..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isGenerating}
            />
          </CardContent>
          <CardFooter className="bg-muted/30 p-6 flex justify-between gap-4">
            <Button variant="ghost" className="rounded-full" onClick={() => { setText(""); setResult(null); setError(null); }} disabled={isGenerating}>
              <RotateCcw className="h-4 w-4 mr-2" /> Reset
            </Button>
            <Button 
              className="rounded-full px-8 shadow-lg shadow-primary/20" 
              onClick={handleGenerate}
              disabled={isGenerating || !text.trim()}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Synthesizing...
                </>
              ) : (
                <>
                  Generate Audio <Sparkles className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-6">
          {error && (
            <Alert variant="destructive" className="rounded-[2.5rem]">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Problem Generating Audio</AlertTitle>
              <AlertDescription>
                {error}
                <div className="mt-4">
                   <Button variant="outline" size="sm" className="rounded-full" onClick={handleGenerate}>
                     Try Again
                   </Button>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {!result && !isGenerating && !error && (
            <div className="h-full min-h-[300px] flex flex-col items-center justify-center p-12 text-center space-y-4 opacity-50 border-2 border-dashed border-border rounded-[2.5rem] bg-white/30">
              <div className="bg-muted p-8 rounded-full">
                <Headphones className="h-12 w-12 text-muted-foreground" />
              </div>
              <div>
                <p className="font-bold text-xl">Audio Player will appear here</p>
                <p className="text-sm max-w-xs mx-auto text-muted-foreground">
                  Generate audio to start your listening practice.
                </p>
              </div>
            </div>
          )}

          {isGenerating && (
            <Card className="border-none shadow-sm rounded-[2.5rem] animate-pulse h-full min-h-[300px] flex items-center justify-center">
              <div className="text-center space-y-4">
                <Loader2 className="h-12 w-12 text-primary animate-spin mx-auto" />
                <p className="font-bold text-lg">Synthesizing Voice...</p>
                <p className="text-sm text-muted-foreground">Converting your text to high-quality speech.</p>
              </div>
            </Card>
          )}

          {result && (
            <Card className="border-none shadow-lg rounded-[2.5rem] bg-white overflow-hidden animate-in fade-in slide-in-from-right-4">
              <CardHeader className="bg-primary text-white p-10">
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <Play className="h-8 w-8 fill-current" /> Listening Session
                </CardTitle>
                <CardDescription className="text-white/80">Listen carefully to the pronunciation and pacing.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 flex flex-col items-center gap-8">
                <div className="w-full bg-muted/30 p-8 rounded-[2rem] border-2 border-primary/10">
                   <audio key={result.audioDataUri} controls className="w-full h-14 shadow-sm rounded-full">
                     <source src={result.audioDataUri} type="audio/wav" />
                     Your browser does not support the audio element.
                   </audio>
                </div>
                <div className="space-y-4 text-center">
                  <p className="text-sm text-muted-foreground italic">"Focus on the rhythm and natural pauses in the speech."</p>
                  <div className="flex gap-2 justify-center">
                    <Button variant="outline" className="rounded-full gap-2 border-primary/20" onClick={handleGenerate}>
                      <RotateCcw className="h-4 w-4" /> Regenerate
                    </Button>
                    <Button variant="ghost" className="rounded-full gap-2" onClick={() => setResult(null)}>
                      Close Player
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
