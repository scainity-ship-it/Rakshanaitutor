
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Mic, PencilLine, Trophy, BookOpen, CheckCircle2, ArrowRight, BrainCircuit } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-student');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-6 py-4 flex items-center justify-between bg-white/50 backdrop-blur-md sticky top-0 z-50 border-b border-white/20">
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-lg p-1">
            <PencilLine className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-primary font-headline">Fluent Tutor AI</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
          <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
          <Link href="/login" className="text-sm font-medium text-primary hover:opacity-80">Log In</Link>
          <Button asChild className="rounded-full px-6">
            <Link href="/register">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-primary text-xs font-bold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                Powered by Advanced AI
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold font-headline leading-[1.1] text-foreground">
                Master English <br />
                <span className="text-primary italic">Faster</span> with AI
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Improve your pronunciation, grammar, and vocabulary with personalized AI coaching designed for students.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-full text-lg h-14 px-8 shadow-lg shadow-primary/20" asChild>
                  <Link href="/register">Start Learning Now <ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full text-lg h-14 px-8 border-primary/20" asChild>
                  <Link href="/dashboard">View Demo</Link>
                </Button>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-background overflow-hidden bg-muted">
                      <Image 
                        src={`https://picsum.photos/seed/user${i}/100/100`} 
                        alt="User" width={32} height={32} 
                        data-ai-hint="user avatar"
                      />
                    </div>
                  ))}
                </div>
                <span>Trusted by 5,000+ students worldwide</span>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 via-accent/20 to-transparent rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                {heroImage && (
                  <Image 
                    src={heroImage.imageUrl} 
                    alt={heroImage.description} 
                    fill 
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-white/30 backdrop-blur-sm px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl lg:text-5xl font-bold font-headline">Complete Language Toolkit</h2>
              <p className="text-muted-foreground">Everything you need to reach fluency in one intuitive platform.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { 
                  title: "Voice Practice", 
                  desc: "Record your speech and get instant feedback on pronunciation and pacing.", 
                  icon: Mic, 
                  color: "bg-blue-500" 
                },
                { 
                  title: "Grammar Correction", 
                  desc: "Intelligent automated analysis of your writing with detailed improvement tips.", 
                  icon: PencilLine, 
                  color: "bg-purple-500" 
                },
                { 
                  title: "Vocabulary Builder", 
                  desc: "Curated daily words with examples and definitions from our Firestore database.", 
                  icon: BookOpen, 
                  color: "bg-emerald-500" 
                },
                { 
                  title: "Interactive Quizzes", 
                  desc: "Dynamic exercises that adapt to your skill level and track your progress.", 
                  icon: Trophy, 
                  color: "bg-amber-500" 
                },
                { 
                  title: "Progress Tracking", 
                  desc: "Visual charts and milestones to keep you motivated and on track.", 
                  icon: CheckCircle2, 
                  color: "bg-primary" 
                },
                { 
                  title: "Dynamic AI Engine", 
                  desc: "Powered by Genkit to provide human-like feedback on complex language nuances.", 
                  icon: BrainCircuit, 
                  color: "bg-accent" 
                }
              ].map((feature, i) => (
                <div key={i} className="group p-8 rounded-3xl bg-white border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className={`w-12 h-12 ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-current/20`}>
                    <feature.icon className="text-white h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-headline">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 px-6">
          <div className="max-w-5xl mx-auto rounded-[3rem] bg-primary overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
            </div>
            <div className="relative z-10 p-12 lg:p-20 text-center space-y-8">
              <h2 className="text-4xl lg:text-6xl font-bold text-white font-headline">Ready to speak with confidence?</h2>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
                Join thousands of students at St. Joseph's College and beyond who are using Fluent Tutor AI to master English.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" variant="secondary" className="rounded-full px-12 h-14 font-bold text-lg" asChild>
                  <Link href="/register">Sign Up for Free</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-12 h-14 bg-white/10 text-white border-white/20 hover:bg-white/20" asChild>
                  <Link href="/login">Log In</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-border/50 bg-white/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-start">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary rounded-lg p-1">
                <PencilLine className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-primary">Fluent Tutor AI</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Designed by B. Rakshan, Grade 11D.<br />
              St. Joseph's College, Maskeliya.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">App</h4>
              <ul className="space-y-2">
                <li><Link href="/dashboard" className="text-sm hover:text-primary transition-colors">Dashboard</Link></li>
                <li><Link href="/vocabulary" className="text-sm hover:text-primary transition-colors">Vocabulary</Link></li>
                <li><Link href="/quizzes" className="text-sm hover:text-primary transition-colors">Quizzes</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Support</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm hover:text-primary transition-colors">Help Center</Link></li>
                <li><Link href="#" className="text-sm hover:text-primary transition-colors">Terms of Service</Link></li>
                <li><Link href="#" className="text-sm hover:text-primary transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Newsletter</h4>
            <p className="text-sm text-muted-foreground">Get weekly tips on mastering English.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email address" className="bg-white border border-border rounded-full px-4 py-2 text-sm flex-1 outline-none focus:ring-2 focus:ring-primary/20" />
              <Button size="sm" className="rounded-full">Join</Button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-border/50 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Fluent Tutor AI. All rights reserved. Built with Firebase and Genkit.
        </div>
      </footer>
    </div>
  );
}
