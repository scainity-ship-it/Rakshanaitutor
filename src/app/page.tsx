
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Mic, PencilLine, Trophy, BookOpen, CheckCircle2, ArrowRight, BrainCircuit, GraduationCap } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-student');

  return (
    <div className="flex flex-col min-h-screen bg-[#f8fafc]">
      {/* Navigation - Floating Sticky Header */}
      <header className="px-6 py-3 flex items-center justify-between bg-white/80 backdrop-blur-xl sticky top-0 z-50 border-b border-white/20 shadow-sm transition-all duration-300">
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-lg p-1.5 shadow-sm">
            <ProjectIcon className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-primary font-headline tracking-tight">Rakshan AI Tutor</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
          <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Log In</Link>
          <Button asChild className="rounded-full px-6 shadow-md hover:shadow-lg transition-all">
            <Link href="/register">Start Learning Now</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 lg:pt-16 lg:pb-32 overflow-hidden px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-4 relative z-10">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Powered by Advanced AI
                </div>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold font-headline leading-[1.05] text-foreground tracking-tight">
                Master English <br />
                <span className="text-primary italic">Faster</span> with AI
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed pt-2">
                Improve your pronunciation, grammar, and vocabulary with personalized AI coaching designed for students.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="rounded-full text-lg h-14 px-10 shadow-xl shadow-primary/20 group" asChild>
                  <Link href="/register">
                    Start Learning Now 
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/10 via-accent/10 to-transparent rounded-[3rem] blur-3xl group-hover:blur-[4rem] transition-all duration-700"></div>
              <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-[12px] border-white">
                {heroImage && (
                  <Image 
                    src={heroImage.imageUrl} 
                    alt={heroImage.description} 
                    fill 
                    className="object-cover hover:scale-105 transition-transform duration-1000"
                    priority
                    data-ai-hint={heroImage.imageHint}
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-white/50 backdrop-blur-sm px-6 border-y border-border/40">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl lg:text-5xl font-bold font-headline tracking-tight">Complete Language Toolkit</h2>
              <p className="text-muted-foreground text-lg">Everything you need to reach fluency in one intuitive platform.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { 
                  title: "Voice Practice", 
                  desc: "Record your speech and get instant feedback on pronunciation and pacing.", 
                  icon: Mic, 
                  color: "bg-blue-500",
                  bg: "bg-blue-50"
                },
                { 
                  title: "Grammar Correction", 
                  desc: "Intelligent automated analysis of your writing with detailed improvement tips.", 
                  icon: PencilLine, 
                  color: "bg-purple-500",
                  bg: "bg-purple-50"
                },
                { 
                  title: "Vocabulary Builder", 
                  desc: "Curated daily words with examples and definitions from our learning database.", 
                  icon: BookOpen, 
                  color: "bg-emerald-500",
                  bg: "bg-emerald-50"
                },
                { 
                  title: "Interactive Quizzes", 
                  desc: "Dynamic exercises that adapt to your skill level and track your progress.", 
                  icon: Trophy, 
                  color: "bg-amber-500",
                  bg: "bg-amber-50"
                },
                { 
                  title: "Progress Tracking", 
                  desc: "Visual charts and milestones to keep you motivated and on track.", 
                  icon: CheckCircle2, 
                  color: "bg-primary",
                  bg: "bg-primary/10"
                },
                { 
                  title: "Dynamic AI Engine", 
                  desc: "Powered by Genkit to provide human-like feedback on complex language nuances.", 
                  icon: BrainCircuit, 
                  color: "bg-accent",
                  bg: "bg-accent/10"
                }
              ].map((feature, i) => (
                <div key={i} className="group p-8 rounded-[2rem] bg-white border border-border/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                  <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:rotate-6 transition-transform`}>
                    <feature.icon className={`${feature.color.replace('bg-', 'text-')} h-7 w-7`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-headline tracking-tight">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto rounded-[4rem] bg-primary overflow-hidden relative shadow-2xl shadow-primary/20">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
            </div>
            <div className="relative z-10 p-12 lg:p-24 text-center space-y-10">
              <h2 className="text-4xl lg:text-7xl font-bold text-white font-headline tracking-tighter">Ready to speak with confidence?</h2>
              <p className="text-primary-foreground/90 text-xl max-w-2xl mx-auto font-medium">
                Start your journey with Rakshan AI Tutor to master English today.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
                <Button size="lg" variant="secondary" className="rounded-full px-14 h-16 font-bold text-xl shadow-xl hover:scale-105 transition-transform" asChild>
                  <Link href="/register">Sign Up for Free</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-14 h-16 bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm text-xl font-bold" asChild>
                  <Link href="/login">Log In</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-16 px-6 border-t border-border/40 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16 items-start">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary rounded-lg p-1.5 shadow-sm">
                <ProjectIcon className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-primary tracking-tight font-headline">Rakshan AI Tutor</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Designed by B. Rakshan, Grade 11D.<br />
              St. Joseph's College, Maskeliya.<br />
              Your personal partner in English fluency.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-6">
              <h4 className="font-bold text-xs uppercase tracking-widest text-muted-foreground/80">Resources</h4>
              <ul className="space-y-3">
                <li><Link href="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">Dashboard</Link></li>
                <li><Link href="/vocabulary" className="text-sm font-medium hover:text-primary transition-colors">Vocabulary</Link></li>
                <li><Link href="/quizzes" className="text-sm font-medium hover:text-primary transition-colors">Quizzes</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold text-xs uppercase tracking-widest text-muted-foreground/80">Support</h4>
              <ul className="space-y-3">
                <li><Link href="#" className="text-sm font-medium hover:text-primary transition-colors">Help Center</Link></li>
                <li><Link href="#" className="text-sm font-medium hover:text-primary transition-colors">Terms of Service</Link></li>
                <li><Link href="#" className="text-sm font-medium hover:text-primary transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-bold text-xs uppercase tracking-widest text-muted-foreground/80">Stay Updated</h4>
            <p className="text-sm text-muted-foreground">Get weekly tips on mastering English with AI.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-muted/50 border border-border/60 rounded-full px-5 py-2.5 text-sm flex-1 outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
              <Button size="sm" className="rounded-full px-6">Join</Button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-border/30 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">
          © {new Date().getFullYear()} Rakshan AI Tutor.
        </div>
      </footer>
    </div>
  );
}

function ProjectIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}
