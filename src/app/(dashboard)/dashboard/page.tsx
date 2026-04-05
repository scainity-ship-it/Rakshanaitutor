"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { 
  Trophy, 
  Target, 
  Flame, 
  BookOpen, 
  TrendingUp,
  Mic,
  PencilLine,
  Loader2,
  Languages,
  Headphones,
  FileText,
  ScanText,
  Lightbulb,
  ArrowRight,
  Sparkles,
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

const weeklyProgressData = [
  { day: "Mon", lessons: 4, hours: 1.2 },
  { day: "Tue", lessons: 2, hours: 0.5 },
  { day: "Wed", lessons: 6, hours: 2.1 },
  { day: "Thu", lessons: 3, hours: 0.8 },
  { day: "Fri", lessons: 5, hours: 1.5 },
  { day: "Sat", lessons: 1, hours: 0.3 },
  { day: "Sun", lessons: 3, hours: 1.0 },
]

const chartConfig = {
  lessons: {
    label: "Lessons Completed",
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

  const quizQuery = useMemoFirebase(() => {
    if (!user) return null
    return query(collection(db, "users", user.uid, "quizAttempts"), orderBy("startTime", "desc"), limit(3))
  }, [db, user])
  const { data: recentQuizzes } = useCollection(quizQuery)

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Hi{user?.displayName ? `, ${user.displayName}` : ''}! 👋</h1>
        <p className="text-muted-foreground">Ready to continue your English adventure?</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Current Level", value: "Intermediate", icon: Target, color: "text-blue-500", bg: "bg-blue-50" },
          { label: "Learning Streak", value: "5 Days", icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
          { label: "Vocabulary", value: "1,240 Words", icon: BookOpen, color: "text-emerald-500", bg: "bg-emerald-50" },
          { label: "Quizzes", value: recentQuizzes?.length || 0, icon: Trophy, color: "text-amber-500", bg: "bg-amber-50" },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow duration-300 rounded-3xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold font-headline">{stat.value}</p>
                </div>
                <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Practice Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold font-headline">Practice Tools</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceTools.map((tool, i) => (
            <Link href={tool.href} key={i}>
              <Card className="border-none shadow-sm hover:shadow-lg transition-all duration-300 rounded-[2rem] group h-full">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className={`${tool.bg} ${tool.color} p-4 rounded-3xl group-hover:scale-110 transition-transform`}>
                    <tool.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{tool.title}</h3>
                    <p className="text-sm text-muted-foreground">{tool.desc}</p>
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
        <Card className="lg:col-span-2 border-none shadow-sm rounded-[2rem]">
          <CardHeader>
            <CardTitle className="font-headline">Activity Overview</CardTitle>
            <CardDescription>Your weekly learning engagement</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyProgressData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar 
                    dataKey="lessons" 
                    fill="hsl(var(--primary))" 
                    radius={[4, 4, 0, 0]} 
                    barSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Level Up Progress */}
        <Card className="border-none shadow-sm flex flex-col rounded-[2rem] bg-accent/10">
          <CardHeader>
            <CardTitle className="font-headline">Next Milestone</CardTitle>
            <CardDescription>Reach Upper Intermediate</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 flex-1 flex flex-col justify-center">
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Overall Progress</span>
                <span className="text-primary font-bold">78%</span>
              </div>
              <Progress value={78} className="h-3" />
            </div>
            <Button className="w-full rounded-full gap-2">
              Continue Learning <ArrowRight className="h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
