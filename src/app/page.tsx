import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-background overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="z-10 w-full max-w-5xl flex flex-col items-center text-center gap-8">
        <div className="flex items-center gap-3 bg-muted px-4 py-1.5 rounded-full border border-border/50 text-muted-foreground text-sm font-medium animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <Sparkles className="size-4 text-primary" />
          <span>AI-Powered Documentation Assistant</span>
        </div>
        <h1 className="text-7xl font-bold font-heading tracking-tight text-foreground animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
          docme
        </h1>
        <p className="text-xl text-muted-foreground max-w-xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
          Chat with your documentation. Seamlessly integrate and query knowledge from your favorite libraries in real-time.
        </p>
        <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
          <Button asChild size="lg" className="rounded-full h-12 px-8 text-base shadow-xl shadow-primary/20 group">
            <Link href="/chat">
              Get Started
              <ArrowRight className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="rounded-full h-12 px-8 text-base">
            <a href="https://github.com">Star on GitHub</a>
          </Button>
        </div>
      </div>
    </main>
  );
}
