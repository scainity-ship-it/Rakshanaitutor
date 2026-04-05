"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { 
  Trophy, 
  Target, 
  Flame, 
  BookOpen, 
  TrendingUp,
  Clock,
  CheckCircle2,
  Calendar,
  Mic,
  PencilLine,
  Loader2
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
  score: {
    label: "Quiz Score",
    color: "hsl(var(--accent))",
  }
} satisfies ChartConfig

export default function DashboardPage() {
  const { user, isUserLoading } = useUser()
  const db = useFirestore()

  // Fetch recent activities
  const quizQuery = useMemoFirebase(() => {
    if (!user) return null
    return query(collection(db, "users", user.uid, "quizAttempts"), orderBy("startTime", "desc"), limit(3))
  }, [db, user])
  const { data: recentQuizzes } = useCollection(quizQuery)

  const voiceQuery = useMemoFirebase(() => {
    if (!user) return null
    return query(collection(db, "users", user.uid, "voicePracticeSessions"), orderBy("practiceDate", "desc"), limit(3))
  }, [db, user])
  const { data: recentVoice } = useCollection(voiceQuery)

  const grammarQuery = useMemoFirebase(() => {
    if (!user) return null
    return query(collection(db, "users", user.uid, "grammarCorrectionSessions"), orderBy("correctionDate", "desc"), limit(3))
  }, [db, user])
  const { data: recentGrammar } = useCollection(grammarQuery)

  const recentActivity = [
    ...(recentQuizzes?.map(q => ({ title: "Grammar Quiz", type: "Quiz", score: `${q.score}%`, date: new Date(q.startTime).toLocaleDateString(), icon: Trophy, color: "text-amber-500", bg: "bg-amber-50" })) || []),
    ...(recentVoice?.map(v => ({ title: v.promptText.substring(0, 20) + "...", type: "Voice", score: `${v.overallScore}%`, date: new Date(v.practiceDate).toLocaleDateString(), icon: Mic, color: "text-blue-500", bg: "bg-blue-50" })) || []),
    ...(recentGrammar?.map(g => ({ title: "Grammar Tool", type: "Correction", score: "Checked", date: new Date(g.correctionDate).toLocaleDateString(), icon: PencilLine, color: "text-emerald-500", bg: "bg-emerald-50" })) || []),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5)

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Welcome back{user?.displayName ? `, ${user.displayName}` : ''}! 👋</h1>
        <p className="text-muted-foreground">You're making great progress in your English journey.</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Current Level", value: "Intermediate", icon: Target, color: "text-blue-500", bg: "bg-blue-50" },
          { label: "Learning Streak", value: "5 Days", icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
          { label: "Vocabulary", value: "1,240 Words", icon: BookOpen, color: "text-emerald-500", bg: "bg-emerald-50" },
          { label: "Quizzes Taken", value: recentQuizzes?.length || 0, icon: Trophy, color: "text-amber-500", bg: "bg-amber-50" },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow duration-300">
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Chart */}
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-headline">Activity Overview</CardTitle>
                <CardDescription>Your weekly learning engagement</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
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
        <Card className="border-none shadow-sm flex flex-col">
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
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Exercises */}
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-white">
            <div className="flex items-center justify-between">
              <CardTitle className="font-headline">Recent Activity</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/50">
              {recentActivity.length > 0 ? recentActivity.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-5 hover:bg-muted/30 transition-colors">
                  <div className={`${item.bg} ${item.color} p-2.5 rounded-xl`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.type} • {item.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{item.score}</p>
                  </div>
                </div>
              )) : (
                <div className="p-12 text-center text-muted-foreground">
                  No recent activities found. Start practicing!
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Daily Recommendations */}
        <Card className="border-none shadow-sm bg-primary text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full -mr-10 -mt-10 blur-2xl"></div>
          <CardHeader>
            <CardTitle className="font-headline text-white flex items-center gap-2">
              <Calendar className="h-5 w-5" /> Recommended for You
            </CardTitle>
            <CardDescription className="text-white/70">Based on your learning history</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 relative z-10">
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 hover:bg-white/15 transition-colors cursor-pointer group">
              <h4 className="font-bold text-lg group-hover:underline underline-offset-4">Advanced Connectors</h4>
              <p className="text-sm text-white/80 line-clamp-2">Master however, nevertheless, and notwithstanding to sound more natural in writing.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 hover:bg-white/15 transition-colors cursor-pointer group">
              <h4 className="font-bold text-lg group-hover:underline underline-offset-4">The Job Interview</h4>
              <p className="text-sm text-white/80 line-clamp-2">Practice speaking sentences commonly used during professional interviews.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
