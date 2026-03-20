import { ChatSidebar } from "@/components/chat-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { 
  SendHorizontal, 
  Paperclip, 
  Mic, 
  Settings, 
  Sparkles,
  ChevronDown
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ChatPage() {
  return (
    <SidebarProvider>
      <ChatSidebar />
      <SidebarInset className="flex flex-col bg-background">
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/80 backdrop-blur px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="flex items-center gap-2 flex-1">
            <Badge variant="secondary" className="rounded-full px-3 py-0.5 font-medium flex gap-1.5 items-center bg-muted/50 border-border/50">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Next.js 15
            </Badge>
            <Badge variant="outline" className="rounded-full px-3 py-0.5 font-medium text-muted-foreground border-dashed">
              + 2 more
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="size-8 text-muted-foreground">
              <Settings className="size-4" />
            </Button>
            <Avatar className="size-8 border border-border">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </header>
        
        <ScrollArea className="flex-1 p-4">
          <div className="max-w-3xl mx-auto py-8 space-y-8">
            {/* AI Welcome Message */}
            <div className="flex gap-4 group">
              <div className="size-8 rounded-lg bg-primary flex items-center justify-center shrink-0 mt-1 shadow-lg shadow-primary/20">
                <Sparkles className="size-4 text-primary-foreground" />
              </div>
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">docme AI</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest bg-muted px-1 rounded">System</span>
                </div>
                <div className="text-sm leading-relaxed text-foreground/90 bg-muted/30 p-4 rounded-2xl rounded-tl-none border border-border/50">
                  <p>Hello! I'm your documentation assistant. I've loaded the context for <b>Next.js</b> and <b>shadcn/ui</b>. How can I help you build something amazing today?</p>
                </div>
              </div>
            </div>

            {/* Empty State / Suggestions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4">
              {[
                "How do I use Server Actions in Next.js 15?",
                "Show me a shadcn data table example",
                "Explain the new Tailwind 4 configuration",
                "Best practices for tRPC with App Router"
              ].map((suggestion, i) => (
                <button 
                  key={i}
                  className="text-left p-4 rounded-xl border border-border/50 bg-card hover:bg-accent hover:border-accent transition-all group relative overflow-hidden"
                >
                  <p className="text-sm font-medium pr-6">{suggestion}</p>
                  <ChevronDown className="size-4 absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-40 transition-opacity -rotate-90" />
                </button>
              ))}
            </div>
          </div>
        </ScrollArea>

        <footer className="p-4 bg-gradient-to-t from-background via-background to-transparent">
          <div className="max-w-3xl mx-auto relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-primary/5 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
            <div className="relative bg-background border border-border/80 rounded-2xl shadow-sm focus-within:shadow-md focus-within:border-primary/30 transition-all p-2">
              <Textarea 
                placeholder="Ask anything about documentation..." 
                className="min-h-[80px] w-full resize-none border-none focus-visible:ring-0 p-3 text-sm placeholder:text-muted-foreground/60"
              />
              <div className="flex items-center justify-between px-2 pb-1">
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="size-8 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg">
                    <Paperclip className="size-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="size-8 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg">
                    <Mic className="size-4" />
                  </Button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-muted-foreground hidden sm:inline-block">Press ⌘ + Enter to send</span>
                  <Button size="sm" className="rounded-lg h-8 px-3 gap-1.5 shadow-sm active:scale-95 transition-transform">
                    <span className="text-xs font-medium">Send</span>
                    <SendHorizontal className="size-3.5" />
                  </Button>
                </div>
              </div>
            </div>
            <p className="text-[10px] text-center text-muted-foreground/50 mt-3">
              docme can make mistakes. Check important information.
            </p>
          </div>
        </footer>
      </SidebarInset>
    </SidebarProvider>
  );
}
