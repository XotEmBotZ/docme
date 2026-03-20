import Link from "next/link";
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Users, 
  Lock, 
  Search, 
  Zap, 
  CheckCircle2,
  MessageSquare,
  ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <Sparkles className="size-4 text-primary-foreground" />
            </div>
            <span className="font-bold font-heading text-lg tracking-tight">docme</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#proctor" className="hover:text-primary transition-colors">Proctor-Ready</a>
            <a href="#moderation" className="hover:text-primary transition-colors">Moderation</a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
            <Button size="sm" className="rounded-full shadow-lg shadow-primary/10 px-5" asChild>
              <Link href="/chat">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative px-6 py-24 md:py-32 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] bg-primary/5 rounded-full blur-[120px] -z-10" />
          
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge variant="outline" className="rounded-full py-1 px-4 bg-muted/50 border-primary/20 text-primary animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <ShieldCheck className="size-3.5 mr-2" />
              Built for Proctored Environments
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold font-heading tracking-tight text-foreground leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
              Secure Documentation Help, <br className="hidden md:block" />
              <span className="text-primary">Controlled</span> by You.
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
              Empower candidates with AI-assisted documentation while maintaining absolute integrity. docme is the first chatbot designed for exams, certifications, and high-stakes interviews.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
              <Button asChild size="lg" className="rounded-full h-14 px-8 text-base shadow-xl shadow-primary/20 group">
                <Link href="/chat">
                  Launch Chatbot
                  <ArrowRight className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full h-14 px-8 text-base bg-background/50" asChild>
                <Link href="/login">View Admin Demo</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Value Propositions */}
        <section id="features" className="px-6 py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: MessageSquare,
                  title: "AI Documentation Chat",
                  desc: "Instant, accurate answers pulled directly from whitelisted library documentation. No hallucination, just facts."
                },
                {
                  icon: ShieldAlert,
                  title: "Moderator Whitelisting",
                  desc: "Moderators set the exact scope of libraries allowed for each session. Users can't access docs you haven't approved."
                },
                {
                  icon: Lock,
                  title: "Proctor-Ready Isolation",
                  desc: "Zero external links. No browsing. Audit logs of every query. Designed to sit alongside any proctoring software."
                }
              ].map((feature, i) => (
                <Card key={i} className="border border-border/50 shadow-sm bg-card hover:shadow-md transition-shadow">
                  <CardContent className="p-4 space-y-5">
                    <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <feature.icon className="size-6" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="text-xl font-bold font-heading tracking-tight">{feature.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-sm">{feature.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Section: Moderation */}
        <section id="moderation" className="px-6 py-24">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="rounded-full px-4">Admin Controls</Badge>
              <h2 className="text-4xl font-bold font-heading tracking-tight leading-tight">
                Total Control Over <br /> the Knowledge Graph.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Global admins manage moderators, while moderators maintain per-user control. Enable or disable documentation for entire libraries or specific versions with a single toggle.
              </p>
              <ul className="space-y-4">
                {[
                  "Real-time library enabling/disabling",
                  "User-specific documentation scopes",
                  "Request system for new library integration",
                  "Audit-ready logs for moderation review"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle2 className="size-5 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button className="rounded-full px-8" variant="secondary" asChild>
                <Link href="/admin">Explore Admin Panel</Link>
              </Button>
            </div>
            
            {/* Visual Mockup */}
            <div className="relative aspect-square md:aspect-video rounded-2xl border bg-muted/50 shadow-2xl overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-50" />
               <div className="p-8 space-y-4">
                  <div className="h-8 w-48 bg-background rounded-md border border-border/50 shadow-sm" />
                  <div className="grid grid-cols-2 gap-4">
                     <div className="h-24 bg-background rounded-xl border border-border/50 shadow-sm animate-pulse" />
                     <div className="h-24 bg-background rounded-xl border border-border/50 shadow-sm animate-pulse" />
                  </div>
                  <div className="h-48 bg-background/80 rounded-xl border border-dashed border-primary/20 flex items-center justify-center text-primary/40 italic text-sm">
                    Interactive Admin Dashboard Preview
                  </div>
               </div>
               <div className="absolute bottom-6 right-6 p-4 bg-primary rounded-xl shadow-xl text-primary-foreground animate-bounce">
                  <Zap className="size-6" />
               </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 py-24 border-t">
          <div className="max-w-4xl mx-auto rounded-[32px] bg-primary p-12 md:p-20 text-center space-y-8 relative overflow-hidden shadow-2xl shadow-primary/20">
             <div className="absolute top-0 right-0 size-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
             <div className="relative space-y-6">
                <h2 className="text-3xl md:text-5xl font-bold font-heading text-primary-foreground tracking-tight">
                  Ready to secure your proctored environment?
                </h2>
                <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto">
                  Join hundreds of organizations using docme to provide safe, AI-assisted documentation for high-stakes assessments.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                   <Button size="lg" variant="secondary" className="rounded-full h-14 px-8 text-base font-semibold group" asChild>
                      <Link href="/register">
                        Create Free Account
                        <ArrowRight className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Link>
                   </Button>
                   <Button size="lg" className="rounded-full h-14 px-8 text-base bg-white/10 hover:bg-white/20 text-white border-white/20" asChild>
                      <Link href="/chat">Try Live Demo</Link>
                   </Button>
                </div>
             </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 px-6 bg-muted/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            <span className="font-bold font-heading tracking-tight">docme</span>
            <span className="text-xs text-muted-foreground ml-2">© 2026</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Contact</a>
            <a href="https://github.com" className="hover:text-foreground">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
