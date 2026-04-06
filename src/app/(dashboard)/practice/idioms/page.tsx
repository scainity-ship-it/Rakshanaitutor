
"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lightbulb, Sparkles, RotateCcw, Volume2, Search } from "lucide-react"
import { getIdioms, type IdiomsOutput } from "@/ai/flows/idioms-explanation-flow"
import { useToast } from "@/hooks/use-toast"
import { Input } from "@/components/ui/input"

export const maxDuration = 60;

export default function IdiomsPage() {
  const [topic, setTopic] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<IdiomsOutput | null>(null)
  const { toast } = useToast()

  const fetchIdioms = async () => {
    setIsGenerating(true)
    try {
      const res = await getIdioms({ topic: topic || undefined })
      setResult(res)
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch idioms."
      })
    } finally {
      setIsGenerating(false)
    }
  }

  useEffect(() => {
    fetchIdioms()
  }, [])

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Rakshan AI Tutor - Idioms</h1>
          <p className="text-muted-foreground">Master the nuances of English through common expressions.</p>
        </div>
        <div className="flex gap-2 w-full md:max-w-sm">
           <Input 
             placeholder="Search by topic (e.g., Business, Nature)" 
             className="rounded-full bg-white"
             value={topic}
             onChange={(e) => setTopic(e.target.value)}
           />
           <Button className="rounded-full shadow-lg" onClick={fetchIdioms} disabled={isGenerating}>
             <Search className="h-4 w-4" />
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {isGenerating ? (
          [1,2,3].map(i => (
            <Card key={i} className="h-64 animate-pulse bg-muted/20 rounded-[2rem] border-none" />
          ))
        ) : (
          result?.idioms.map((idiom, i) => (
            <Card key={i} className="border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-[2rem] overflow-hidden group">
              <CardHeader className="bg-primary/5 pb-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                    <Lightbulb className="h-5 w-5 text-amber-500" />
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full h-8 w-8">
                    <Volume2 className="h-4 w-4" />
                  </Button>
                </div>
                <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">
                  "{idiom.phrase}"
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Meaning</p>
                  <p className="text-sm leading-relaxed">{idiom.meaning}</p>
                </div>
                <div className="bg-muted/30 p-4 rounded-2xl border border-muted-foreground/10 italic">
                   <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Example</p>
                   <p className="text-sm">"{idiom.example}"</p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {!isGenerating && result?.idioms.length === 0 && (
        <div className="py-20 text-center opacity-50 space-y-4">
          <RotateCcw className="h-12 w-12 mx-auto text-muted-foreground" />
          <p className="font-bold text-lg">No idioms found for this topic.</p>
          <Button variant="outline" className="rounded-full" onClick={() => { setTopic(""); fetchIdioms(); }}>View All Idioms</Button>
        </div>
      )}
    </div>
  )
}
