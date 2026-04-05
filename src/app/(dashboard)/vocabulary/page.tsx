
"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { 
  BookOpen, 
  Search, 
  Volume2, 
  Bookmark, 
  CheckCircle2, 
  Languages, 
  Plus, 
  Sparkles, 
  Loader2,
  Trophy,
  TrendingUp,
  Star
} from "lucide-react"
import { useCollection, useUser, useFirestore, useMemoFirebase } from "@/firebase"
import { collection, query, doc, Timestamp } from "firebase/firestore"
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates"
import { Progress } from "@/components/ui/progress"
import { COMMON_VOCABULARY, type VocabularyWord } from "@/lib/vocabulary-data"

export default function VocabularyPage() {
  const { user } = useUser()
  const db = useFirestore()
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState<string>("beginner")

  // Fetch user's mastered words from Firestore
  const masteredQuery = useMemoFirebase(() => {
    if (!user) return null
    return query(collection(db, "users", user.uid, "vocabulary"))
  }, [db, user])
  const { data: masteredDocs, isLoading: isMasteredLoading } = useCollection(masteredQuery)

  const masteredIds = useMemo(() => {
    return new Set(masteredDocs?.map(d => d.vocabularyWordId) || [])
  }, [masteredDocs])

  const filteredWords = useMemo(() => {
    return COMMON_VOCABULARY.filter(word => {
      const matchesSearch = word.word.toLowerCase().includes(search.toLowerCase()) || 
                           word.definition.toLowerCase().includes(search.toLowerCase())
      const matchesTab = word.difficultyLevel === activeTab
      return matchesSearch && matchesTab
    })
  }, [search, activeTab])

  const toggleMastery = (word: VocabularyWord) => {
    if (!user) return
    
    const isMastered = masteredIds.has(word.id)
    const docId = `${word.id}`
    const docRef = doc(db, "users", user.uid, "vocabulary", docId)

    if (isMastered) {
      // Logic for unmastering would go here, but for MVP we usually just update level
      setDocumentNonBlocking(docRef, {
        masteryLevel: 0,
        lastReviewedDate: Timestamp.now().toDate().toISOString()
      }, { merge: true })
    } else {
      setDocumentNonBlocking(docRef, {
        id: docId,
        userId: user.uid,
        vocabularyWordId: word.id,
        masteryLevel: 5,
        learnedDate: Timestamp.now().toDate().toISOString(),
        lastReviewedDate: Timestamp.now().toDate().toISOString()
      }, { merge: true })
    }
  }

  const stats = useMemo(() => {
    const total = COMMON_VOCABULARY.length
    const mastered = masteredIds.size
    const percentage = Math.round((mastered / total) * 100)
    return { total, mastered, percentage }
  }, [masteredIds])

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      {/* Header & Stats */}
      <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold font-headline tracking-tight text-primary flex items-center gap-2">
            <BookOpen className="h-8 w-8" /> Vocabulary Master
          </h1>
          <p className="text-muted-foreground">Master {stats.total} essential English words across three difficulty levels.</p>
        </div>

        <Card className="w-full lg:max-w-md border-none shadow-lg rounded-[2rem] bg-primary text-white overflow-hidden">
          <CardContent className="p-6 flex items-center gap-6">
            <div className="h-16 w-16 rounded-full bg-white/20 flex items-center justify-center border border-white/30 backdrop-blur-md shrink-0">
              <Trophy className="h-8 w-8 text-white" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex justify-between text-sm font-bold">
                <span>Overall Mastery</span>
                <span>{stats.mastered} / {stats.total}</span>
              </div>
              <Progress value={stats.percentage} className="h-2 bg-white/20" />
              <p className="text-[10px] uppercase tracking-widest text-white/70 font-bold">
                {stats.percentage}% complete • Level up to reach next rank
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Sidebar: Controls */}
        <div className="space-y-6 lg:col-span-1">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search 1,000+ words..." 
              className="pl-12 h-14 rounded-2xl border-none shadow-sm bg-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <Card className="border-none shadow-sm rounded-[2rem] overflow-hidden bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Difficulty Levels</CardTitle>
            </CardHeader>
            <CardContent className="p-2">
              <div className="space-y-1">
                {[
                  { id: 'beginner', label: 'Beginner', icon: Star, color: 'text-emerald-500' },
                  { id: 'intermediate', label: 'Intermediate', icon: TrendingUp, color: 'text-blue-500' },
                  { id: 'advanced', label: 'Hard', icon: Sparkles, color: 'text-purple-500' }
                ].map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setActiveTab(level.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
                      activeTab === level.id 
                      ? 'bg-primary text-white shadow-lg' 
                      : 'hover:bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <level.icon className={`h-4 w-4 ${activeTab === level.id ? 'text-white' : level.color}`} />
                      <span className="font-bold text-sm">{level.label}</span>
                    </div>
                    <Badge variant={activeTab === level.id ? 'secondary' : 'outline'} className="rounded-full">
                      {COMMON_VOCABULARY.filter(v => v.difficultyLevel === level.id).length}
                    </Badge>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button className="w-full rounded-2xl h-14 gap-2 shadow-lg shadow-primary/20">
            <Plus className="h-5 w-5" /> Add New Word
          </Button>
        </div>

        {/* Right Content: Word Grid */}
        <div className="lg:col-span-3">
          {filteredWords.length === 0 ? (
            <div className="h-[400px] flex flex-col items-center justify-center p-12 text-center space-y-4 opacity-50 border-2 border-dashed border-border rounded-[2.5rem] bg-white/30">
              <Search className="h-12 w-12 text-muted-foreground" />
              <p className="text-xl font-bold">No words found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search or difficulty level.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredWords.map((word) => {
                const isMastered = masteredIds.has(word.id)
                return (
                  <Card key={word.id} className="border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-[2rem] overflow-hidden group bg-white border-2 border-transparent hover:border-primary/10">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <Badge className={`rounded-full px-3 py-0.5 text-[10px] uppercase font-bold tracking-wider ${
                          word.difficultyLevel === 'beginner' ? 'bg-emerald-500' :
                          word.difficultyLevel === 'intermediate' ? 'bg-blue-500' : 'bg-purple-500'
                        }`}>
                          {word.difficultyLevel}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className={`h-10 w-10 rounded-full transition-colors ${isMastered ? 'text-amber-500 bg-amber-50' : 'text-muted-foreground'}`}
                            onClick={() => toggleMastery(word)}
                          >
                            <Bookmark className={`h-5 w-5 ${isMastered ? 'fill-current' : ''}`} />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full text-primary hover:bg-primary/5">
                            <Volume2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                      <CardTitle className="text-2xl font-bold font-headline group-hover:text-primary transition-colors flex items-center gap-2">
                        {word.word}
                        {isMastered && <CheckCircle2 className="h-5 w-5 text-emerald-500" />}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground leading-relaxed italic">
                        "{word.definition}"
                      </p>
                      <div className="bg-muted/30 p-4 rounded-2xl border border-muted-foreground/10 group-hover:bg-primary/5 transition-colors">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1">
                          <Languages className="h-3 w-3" /> Usage Example
                        </p>
                        <p className="text-sm leading-relaxed">{word.exampleSentence}</p>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
