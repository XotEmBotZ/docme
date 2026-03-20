"use client";

import Link from "next/link";
import { Sparkles, Github, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10">
        <div className="absolute top-[-10%] right-[-10%] size-[40%] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] size-[40%] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-[450px] space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="flex flex-col items-center gap-2 text-center mb-4">
          <div className="size-11 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 mb-2">
            <Sparkles className="size-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight font-heading">Create your account</h1>
          <p className="text-sm text-muted-foreground">Start chatting with your documentation in seconds</p>
        </div>

        <Card className="border-border/50 shadow-xl bg-card/50 backdrop-blur-sm">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl">Register</CardTitle>
            <CardDescription>
              Enter your details to create your workspace
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="first-name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">First name</Label>
                  <Input id="first-name" placeholder="John" className="h-10 bg-background/50 focus-visible:ring-primary/20" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="last-name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">Last name</Label>
                  <Input id="last-name" placeholder="Doe" className="h-10 bg-background/50 focus-visible:ring-primary/20" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">Email</Label>
                <Input id="email" type="email" placeholder="m@example.com" className="h-10 bg-background/50 focus-visible:ring-primary/20" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80">Password</Label>
                <Input id="password" type="password" className="h-10 bg-background/50 focus-visible:ring-primary/20" />
              </div>
              <div className="flex items-start space-x-2 mt-1">
                <Checkbox id="terms" className="rounded-sm border-muted-foreground/30 mt-1" />
                <label
                  htmlFor="terms"
                  className="text-xs text-muted-foreground leading-relaxed peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  I agree to the{" "}
                  <Link href="/terms" className="text-primary hover:underline font-medium">Terms of Service</Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-primary hover:underline font-medium">Privacy Policy</Link>.
                </label>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full h-10 rounded-lg font-semibold shadow-lg shadow-primary/20 group">
              Create Account
              <ArrowRight className="size-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <div className="flex items-center gap-2 justify-center text-[10px] text-muted-foreground uppercase tracking-widest">
              <ShieldCheck className="size-3 text-emerald-500" />
              <span>Secure, encrypted authentication</span>
            </div>
          </CardFooter>
        </Card>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline font-semibold">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
