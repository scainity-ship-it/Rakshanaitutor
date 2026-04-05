
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Separator } from "@/components/ui/separator"
import { GraduationCap, Bell, Search, User } from "lucide-react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <DashboardSidebar />
        <SidebarInset className="flex flex-col w-full">
          <header className="flex h-16 shrink-0 items-center gap-2 px-6 border-b border-border/40 bg-white/50 backdrop-blur-sm sticky top-0 z-30">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <div className="flex-1 flex items-center gap-4">
              <div className="flex items-center gap-2 mr-4 lg:flex hidden">
                <div className="bg-primary rounded-lg p-1">
                  <GraduationCap className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-bold text-primary font-headline tracking-tight">Rakshan AI Tutor</span>
              </div>
              <div className="relative max-w-sm hidden sm:block w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input 
                  type="text" 
                  placeholder="Search lessons or quizzes..." 
                  className="w-full bg-white/80 border border-border/60 rounded-full pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="h-9 w-9 flex items-center justify-center rounded-full hover:bg-accent/20 transition-colors relative">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <span className="absolute top-2 right-2 h-2 w-2 bg-accent rounded-full border-2 border-white"></span>
              </button>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-2 pl-2">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold leading-none">Rakshan B.</p>
                  <p className="text-xs text-muted-foreground">Grade 11D</p>
                </div>
                <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                  <User className="h-5 w-5 text-primary" />
                </div>
              </div>
            </div>
          </header>
          <main className="flex-1 p-6 md:p-8 lg:p-10 max-w-7xl mx-auto w-full">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
