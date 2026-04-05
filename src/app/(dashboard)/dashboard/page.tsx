
"use client"

import { useMemo } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { 
  Trophy, 
  Target, 
  Flame, 
  BookOpen, 
  Mic,
  PencilLine,
  Loader2,
  Languages,
  Headphones,
  FileText,
  ScanText,
  Lightbulb,
  ArrowRight,
  BrainCircuit
} from "lucide-react"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, ResponsiveContainer } from "recharts"
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy, limit } from "firebase/firestore"
import { COMMON_VOCABULARY } from "@/lib/vocabulary-data"
import { format, subDays, isSameDay, startOfDay } from "date-fns"

const chartConfig = {
  activity: {
    label: "Total Activities",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const practiceTools = [
  { title: "Voice Practice", desc: "Speak and get feedback", icon: Mic, href: "/practice/voice", color: "text-blue-500", bg: "bg-blue-50" },
  { title: "Grammar Tool", desc: "Correct your writing", icon: PencilLine, href: "/practice/grammar", color: "text-purple-500", bg: "bg-purple-50" },
  { title: "AI Translator", desc: "Multilingual translation", icon: Languages, href: "/practice/translator", color: "text-orange-500", bg: "bg-orange-50" },
  { title: "Listening", desc: "AI voice comprehension", icon: Headphones, href: "/practice/listening", color: "text-emerald-500", bg: "bg-emerald-50" },
  { title: "Writing Assistant", desc: "Guided essay writing", icon: FileText, href: "/practice/writing", color: "text-amber-500", bg: "bg-amber-50" },
  { title: "Reading", desc: "Content analysis", icon: ScanText, href: "/practice/reading", color: "text-rose-500", bg: "bg-rose-50" },
  { title: "Idioms", desc: "Learn expressions", icon: Lightbulb, href: "/practice/idioms", color: "text-cyan-500", bg: "bg-cyan-50" },
  { title: "Vocabulary", desc: "Word bank builder", icon: BookOpen, href: "/vocabulary", color: "text-indigo-500", bg: "bg-indigo-50" },
  { title: "Quizzes", desc: "Test your skills", icon: Trophy, href: "/quizzes", color: "text-pink-500", bg: "bg-pink-50" },
  { title: "Sentence Builder", desc: "Construct from fragments", icon: BrainCircuit, href: "/practice/sentence-builder", color: "text-violet-500", bg: "bg-violet-50" },
]

export default function DashboardPage() {
  const { user, isUserLoading } = useUser()
  const db = useFirestore()

  // Real data fetching
  const vocabQuery = useMemoFirebase(() => {
    if (!user) return null
    return query(collection(db, "users", user.uid, "vocabulary"))
  }, [db, user])
  const { data: masteredVocab } = useCollection(vocabQuery)

  const quizQuery = useMemoFirebase(() => {
    if (!user) return null
    return query(collection(db, "users", user.uid, "quizAttempts"), orderBy("startTime", "desc"))
  }, [db, user])
  const { data: quizAttempts } = useCollection(quizQuery)

  const voiceQuery = useMemoFirebase(() => {
    if (!user) return null
    return query(collection(db, "users", user.uid, "voicePracticeSessions"))
  }, [db, user])
  const { data: voiceSessions } = useCollection(voiceQuery)

  const grammarQuery = useMemoFirebase(() => {
    if (!user) return null
    return query(collection(db, "users", user.uid, "grammarCorrectionSessions"))
  }, [db, user])
  const { data: grammarSessions } = useCollection(grammarQuery)

  // Compute Stats
  const stats = useMemo(() => {
    const masteredCount = masteredVocab?.filter(v => v.masteryLevel >= 5).length || 0
    const totalVocab = COMMON_VOCABULARY.length
    const vocabPercentage = Math.round((masteredCount / totalVocab) * 100)
    
    // Determine Level
    let level = "Beginner"
    if (masteredCount > 20 || (quizAttempts?.length || 0) > 10) level = "Advanced"
    else if (masteredCount > 10 || (quizAttempts?.length || 0) > 5) level = "Intermediate"

    return {
      masteredCount,
      vocabPercentage,
      level,
      quizCount: quizAttempts?.length || 0,
      totalActivity: (quizAttempts?.length || 0) + (voiceSessions?.length || 0) + (grammarSessions?.length || 0)
    }
  }, [masteredVocab, quizAttempts, voiceSessions, grammarSessions])

  // Compute Weekly Chart Data
  const weeklyChartData = useMemo(() => {
    const days = Array.from({ length: 7 }, (_, i) => subDays(new Date(), 6 - i))
    
    return days.map(day => {
      const dayStart = startOfDay(day)
      const count = [
        ...(quizAttempts || []),
        ...(voiceSessions || []),
        ...(grammarSessions || [])
      ].filter(item => {
        const date = item.startTime || item.practiceDate || item.correctionDate
        return date && isSameDay(new Date(date), dayStart)
      }).length

      return {
        day: format(day, "EEE"),
        activity: count,
      }
    })
  }, [quizAttempts, voiceSessions, grammarSessions])

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground font-medium">Syncing your progress...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Hi{user?.displayName ? `, ${user.displayName}` : ''}! 👋</h1>
        <p className="text-muted-foreground">Your real-time progress is synchronized across all devices.</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Current Rank" value={stats.level} icon={Target} color="text-blue-500" bg="bg-blue-50" />
        <StatCard label="Total Activities" value={stats.totalActivity} icon={Flame} color="text-orange-500" bg="bg-orange-50" />
        <StatCard label="Vocabulary" value={`${stats.masteredCount} Words`} icon={BookOpen} color="text-emerald-500" bg="bg-emerald-50" />
        <StatCard label="Quizzes Done" value={stats.quizCount} icon={Trophy} color="text-amber-500" bg="bg-amber-50" />
      </div>

      {/* Practice Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold font-headline">Language Toolkit</h2>
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest bg-muted px-3 py-1 rounded-full">10 Tools Available</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceTools.map((tool, i) => (
            <Link href={tool.href} key={i}>
              <Card className="border-none shadow-sm hover:shadow-xl transition-all duration-300 rounded-[2rem] group h-full">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`${tool.bg} ${tool.color} p-4 rounded-3xl group-hover:scale-110 transition-transform`}>
                    <tool.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{tool.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-1">{tool.desc}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Chart */}
        <Card className="lg:col-span-2 border-none shadow-sm rounded-[2rem] overflow-hidden">
          <CardHeader className="bg-white">
            <CardTitle className="font-headline text-lg">Weekly Activity</CardTitle>
            <CardDescription>Daily engagement across all practice tools</CardDescription>
          </CardHeader>
          <CardContent className="pt-4 px-6 pb-6">
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyChartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar 
                    dataKey="activity" 
                    fill="hsl(var(--primary))" 
                    radius={[6, 6, 0, 0]} 
                    barSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Level Up Progress */}
        <Card className="border-none shadow-sm flex flex-col rounded-[2.5rem] bg-primary text-white overflow-hidden">
          <CardHeader>
            <CardTitle className="font-headline text-white/90">Vocabulary Mastery</CardTitle>
            <CardDescription className="text-white/60">Your progress through {COMMON_VOCABULARY.length} key words</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8 flex-1 flex flex-col justify-center p-8">
            <div className="text-center space-y-2">
              <p className="text-6xl font-black font-headline">{stats.vocabPercentage}%</p>
              <p className="text-sm font-bold uppercase tracking-widest text-white/70">Overall Completion</p>
            </div>
            <div className="space-y-2">
              <Progress value={stats.vocabPercentage} className="h-3 bg-white/20" />
              <div className="flex justify-between text-xs font-bold text-white/80">
                <span>{stats.masteredCount} Words Learned</span>
                <span>{COMMON_VOCABULARY.length - stats.masteredCount} To Go</span>
              </div>
            </div>
            <Button variant="secondary" className="w-full rounded-full h-12 font-bold shadow-lg" asChild>
              <Link href="/vocabulary">Continue Building <ArrowRight className="h-4 w-4 ml-2" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function StatCard({ label, value, icon: Icon, color, bg }: { label: string, value: string | number, icon: any, color: string, bg: string }) {
  return (
    <Card className="border-none shadow-sm hover:shadow-md transition-shadow duration-300 rounded-[2rem] bg-white">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
            <p className="text-2xl font-black font-headline">{value}</p>
          </div>
          <div className={`${bg} ${color} p-4 rounded-2xl`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
