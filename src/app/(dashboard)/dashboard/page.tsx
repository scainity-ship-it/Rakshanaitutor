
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
  PencilLine
} from "lucide-react"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, ResponsiveContainer } from "recharts"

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
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Welcome back, Rakshan! 👋</h1>
        <p className="text-muted-foreground">You're on a 5-day learning streak. Keep it up!</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Current Level", value: "Intermediate", icon: Target, color: "text-blue-500", bg: "bg-blue-50" },
          { label: "Learning Streak", value: "5 Days", icon: Flame, color: "text-orange-500", bg: "bg-orange-50" },
          { label: "Vocabulary", value: "1,240 Words", icon: BookOpen, color: "text-emerald-500", bg: "bg-emerald-50" },
          { label: "Quizzes Taken", value: "24", icon: Trophy, color: "text-amber-500", bg: "bg-amber-50" },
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
              <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-lg text-xs font-medium">
                <button className="px-3 py-1 bg-white rounded shadow-sm">Weekly</button>
                <button className="px-3 py-1 text-muted-foreground">Monthly</button>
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
            
            <div className="space-y-4 pt-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Requirements</h4>
              <ul className="space-y-3">
                {[
                  { text: "Complete 10 Voice Practices", done: true },
                  { text: "Score > 90% in 5 Grammar Quizzes", done: false },
                  { text: "Learn 50 new academic words", done: true },
                  { text: "Achieve Fluency Score of 85", done: false },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    {item.done ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                    ) : (
                      <div className="h-5 w-5 rounded-full border-2 border-muted shrink-0" />
                    )}
                    <span className={item.done ? "text-muted-foreground line-through" : "font-medium"}>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Exercises */}
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-white">
            <div className="flex items-center justify-between">
              <CardTitle className="font-headline">Recent Practice</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/50">
              {[
                { title: "Article Usage", type: "Grammar", score: "92/100", date: "2 hours ago", icon: PencilLine, color: "text-emerald-500", bg: "bg-emerald-50" },
                { title: "Ordering Food", type: "Voice", score: "88/100", date: "Yesterday", icon: Mic, color: "text-blue-500", bg: "bg-blue-50" },
                { title: "Science Vocabulary", type: "Quiz", score: "75/100", date: "May 20, 2024", icon: Trophy, color: "text-amber-500", bg: "bg-amber-50" },
              ].map((item, i) => (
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
                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Score</p>
                  </div>
                </div>
              ))}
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
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-accent text-primary">Priority</span>
                <Clock className="h-4 w-4 opacity-60" />
              </div>
              <h4 className="font-bold text-lg group-hover:underline underline-offset-4">Advanced Connectors</h4>
              <p className="text-sm text-white/80 line-clamp-2">Master however, nevertheless, and notwithstanding to sound more natural in writing.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 hover:bg-white/15 transition-colors cursor-pointer group">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-blue-400 text-primary">Challenge</span>
                <Target className="h-4 w-4 opacity-60" />
              </div>
              <h4 className="font-bold text-lg group-hover:underline underline-offset-4">The Job Interview</h4>
              <p className="text-sm text-white/80 line-clamp-2">Practice speaking sentences commonly used during professional interviews.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
