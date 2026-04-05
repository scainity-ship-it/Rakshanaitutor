"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { 
  LayoutDashboard, 
  Mic, 
  PencilLine, 
  BookOpen, 
  Trophy, 
  Settings, 
  LogOut,
  GraduationCap,
  Languages,
  Headphones,
  FileText,
  ScanText,
  Lightbulb,
  Sparkles,
  BrainCircuit
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { useAuth } from "@/firebase"

const menuItems = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { title: "Voice Practice", icon: Mic, href: "/practice/voice" },
  { title: "Grammar Tool", icon: PencilLine, href: "/practice/grammar" },
  { title: "AI Translator", icon: Languages, href: "/practice/translator" },
  { title: "Listening", icon: Headphones, href: "/practice/listening" },
  { title: "Writing Assistant", icon: FileText, href: "/practice/writing" },
  { title: "Reading", icon: ScanText, href: "/practice/reading" },
  { title: "Idioms & Phrases", icon: Lightbulb, href: "/practice/idioms" },
  { title: "Sentence Builder", icon: BrainCircuit, href: "/practice/sentence-builder" },
  { title: "Vocabulary", icon: BookOpen, href: "/vocabulary" },
  { title: "Quizzes", icon: Trophy, href: "/quizzes" },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const auth = useAuth()
  const router = useRouter()

  const handleSignOut = async () => {
    await auth.signOut()
    router.push("/")
  }

  return (
    <Sidebar className="border-r border-border/50">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3 px-2">
          <div className="bg-primary rounded-lg p-1.5">
            <GraduationCap className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold tracking-tight text-primary font-headline">Rakshan AI Tutor</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-2 py-4">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.title}>
                <Link href={item.href} className="flex items-center gap-3 py-6">
                  <item.icon className={cn("h-5 w-5", pathname === item.href ? "text-primary" : "text-muted-foreground")} />
                  <span className="text-sm font-medium">{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <SidebarSeparator className="mb-4" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Settings">
              <Link href="/settings" className="flex items-center gap-3">
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Button variant="ghost" onClick={handleSignOut} className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive p-2">
              <LogOut className="h-5 w-5" />
              <span>Sign Out</span>
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
