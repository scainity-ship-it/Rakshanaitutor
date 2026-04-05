"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BookOpen, Search, Volume2, Bookmark, CheckCircle2, Languages, Plus, Sparkles, Loader2 } from "lucide-react"
import { useCollection, useUser, useFirestore, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy } from "firebase/firestore"

export default function VocabularyPage() {
  const { user } = useUser()
  const db = useFirestore()
  const [search, setSearch] = useState("")

  const vocabQuery = useMemoFirebase(() => query(collection(db, "vocabularyWords"), orderBy("addedDate", "desc")), [db])
  const { data: vocabWords, isLoading } = useCollection(vocabQuery)
  
  const filteredWords = vocabWords?.filter(word => 
    word.word.toLowerCase().includes(search.toLowerCase()) || 
    word.definition.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Vocabulary Builder</h1>
          <p className="text-muted-foreground">Expand your English lexicon with daily words and usage examples.</p>
        </div>
        <Button className="rounded-full gap-2 shadow-lg shadow-primary/20">
          <Plus className="h-4 w-4" /> Add Personal Word
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar / Filters */}
        <div className="space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search words..." 
              className="pl-10 rounded-full border-border/60 bg-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <Card className="border-none shadow-sm overflow-hidden">
            <CardHeader className="bg-primary/5">
              <CardTitle className="text-sm font-bold uppercase tracking-widest text-primary">Filters</CardTitle>
            </CardHeader>
            <CardContent className="p-4 space-y-2">
              <button className="flex items-center justify-between w-full px-4 py-2 text-sm rounded-xl hover:bg-muted transition-colors font-medium">
                All Words
                <span className="bg-muted px-2 py-0.5 rounded-full text-xs font-bold">{vocabWords?.length || 0}</span>
              </button>
            </CardContent>
          </Card>
        </div>

        {/* Word Grid */}
        <div className="lg:col-span-3 space-y-6">
          {isLoading ? (
            <div className="flex justify-center p-20">
              <Loader2 className="h-10 w-10 text-primary animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredWords && filteredWords.length > 0 ? filteredWords.map((word) => (
                <Card key={word.id} className="border-none shadow-sm group hover:shadow-md transition-all duration-300 rounded-3xl overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <Badge variant="secondary" className="rounded-full px-3 py-0.5 text-[10px] uppercase font-bold tracking-wider">
                        {word.difficultyLevel}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                          <Bookmark className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                          <Volume2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <CardTitle className="text-2xl font-bold font-headline group-hover:text-primary transition-colors">
                      {word.word}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground leading-relaxed italic">
                      "{word.definition}"
                    </p>
                    <div className="bg-muted/30 p-4 rounded-2xl border border-muted-foreground/10">
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1">
                        <Languages className="h-3 w-3" /> Usage Example
                      </p>
                      <p className="text-sm leading-relaxed">{word.exampleSentence}</p>
                    </div>
                  </CardContent>
                </Card>
              )) : (
                <div className="col-span-2 py-20 text-center opacity-50 space-y-4">
                  <BookOpen className="h-12 w-12 mx-auto text-muted-foreground" />
                  <p className="font-bold text-lg">No words found</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
