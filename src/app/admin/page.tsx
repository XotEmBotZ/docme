"use client";

import * as React from "react";
import { 
  Users, 
  ShieldCheck, 
  Search, 
  MoreHorizontal, 
  Plus, 
  CheckCircle2, 
  XCircle,
  Sparkles,
  LayoutDashboard,
  ShieldAlert,
  UserPlus,
  ArrowUpRight,
  PackageCheck
} from "lucide-react";

import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { AdminSidebar } from "@/components/admin-sidebar";
import { cn } from "@/lib/utils";

// --- Mock Data ---
const MODERATORS = [
  { id: "mod_1", name: "Sarah Chen", email: "sarah@docme.ai", assignedUsers: 42, status: "Active" },
  { id: "mod_2", name: "Alex Rivera", email: "alex@docme.ai", assignedUsers: 12, status: "Active" },
  { id: "mod_3", name: "Jordan Smith", email: "jordan@docme.ai", assignedUsers: 0, status: "Pending" },
];

const GLOBAL_REQUESTS = [
  { id: "req_1", name: "TanStack Query", version: "v5", moderator: "Sarah Chen", date: "2h ago", priority: "High" },
  { id: "req_2", name: "Zustand", version: "latest", moderator: "Alex Rivera", date: "5h ago", priority: "Medium" },
  { id: "req_3", name: "Valibot", version: "v0.42", moderator: "Sarah Chen", date: "1d ago", priority: "Low" },
];

export default function GlobalAdminPage() {
  return (
    <SidebarProvider>
      <AdminSidebar role="Admin" />
      <SidebarInset className="bg-background">
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-4 border-b bg-background/80 backdrop-blur px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-4" />
          <div className="flex-1">
             <h1 className="text-sm font-semibold font-heading uppercase tracking-wider text-primary">Global Admin Panel</h1>
          </div>
        </header>

        <main className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold font-heading tracking-tight">System Governance</h2>
            <p className="text-muted-foreground text-sm">Manage moderator accounts and provide final approval for documentation packages.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <Card className="bg-primary/5 border-primary/10">
                <CardHeader className="pb-2">
                   <CardDescription className="text-primary/70">Total Moderators</CardDescription>
                   <CardTitle className="text-3xl">12</CardTitle>
                </CardHeader>
             </Card>
             <Card>
                <CardHeader className="pb-2">
                   <CardDescription>Pending Requests</CardDescription>
                   <CardTitle className="text-3xl">8</CardTitle>
                </CardHeader>
             </Card>
             <Card>
                <CardHeader className="pb-2">
                   <CardDescription>Active Docs</CardDescription>
                   <CardTitle className="text-3xl">142</CardTitle>
                </CardHeader>
             </Card>
          </div>

          <Tabs defaultValue="moderators" className="space-y-6">
            <TabsList className="bg-muted/50 border">
              <TabsTrigger value="moderators" className="gap-2">
                <ShieldAlert className="size-3.5" /> Moderator Accounts
              </TabsTrigger>
              <TabsTrigger value="requests" className="gap-2">
                <PackageCheck className="size-3.5" /> Package Approvals
                <Badge className="ml-1 h-4 px-1 bg-primary text-[10px]">3</Badge>
              </TabsTrigger>
            </TabsList>

            {/* Moderator Management */}
            <TabsContent value="moderators" className="space-y-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div className="space-y-1">
                    <CardTitle>Moderators</CardTitle>
                    <CardDescription>Assign and manage staff who handle user moderation.</CardDescription>
                  </div>
                  <Button size="sm" className="gap-2 rounded-lg">
                    <UserPlus className="size-4" /> Add Moderator
                  </Button>
                </CardHeader>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="pl-6">Moderator</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Assigned Scope</TableHead>
                        <TableHead className="text-right pr-6">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {MODERATORS.map((mod) => (
                        <TableRow key={mod.id}>
                          <TableCell className="pl-6">
                            <div className="flex items-center gap-3">
                              <Avatar className="size-8">
                                <AvatarFallback>{mod.name[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="text-sm font-medium">{mod.name}</p>
                                <p className="text-xs text-muted-foreground">{mod.email}</p>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant={mod.status === 'Active' ? 'default' : 'secondary'} className="text-[10px] rounded-full">
                              {mod.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {mod.assignedUsers} Users
                          </TableCell>
                          <TableCell className="text-right pr-6">
                            <Button variant="ghost" size="icon" className="size-8">
                              <Settings2 className="size-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Package Approvals */}
            <TabsContent value="requests" className="space-y-4">
               <div className="grid grid-cols-1 gap-3">
                 {GLOBAL_REQUESTS.map(req => (
                    <div key={req.id} className="group flex items-center justify-between p-4 rounded-xl border bg-card hover:border-primary/30 transition-all shadow-sm">
                       <div className="flex items-center gap-4">
                          <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                             <Plus className="size-5" />
                          </div>
                          <div>
                             <div className="flex items-center gap-2">
                                <h4 className="font-semibold text-sm">{req.name}</h4>
                                <Badge variant="outline" className="text-[10px] uppercase font-mono">{req.version}</Badge>
                             </div>
                             <p className="text-xs text-muted-foreground mt-0.5">
                                Requested by <span className="text-foreground font-medium">{req.moderator}</span> • {req.date}
                             </p>
                          </div>
                       </div>
                       <div className="flex items-center gap-3">
                          <Badge className={cn(
                            "text-[10px] rounded-full px-2",
                            req.priority === 'High' ? 'bg-red-500/10 text-red-600 border-red-200' : 'bg-muted text-muted-foreground'
                          )}>
                             {req.priority} Priority
                          </Badge>
                          <Separator orientation="vertical" className="h-6 mx-2" />
                          <div className="flex gap-2">
                             <Button size="sm" className="h-8 rounded-lg bg-emerald-600 hover:bg-emerald-700 gap-1.5 shadow-sm">
                                <CheckCircle2 className="size-3.5" /> Approve
                             </Button>
                             <Button size="sm" variant="outline" className="h-8 rounded-lg text-destructive border-destructive/20 hover:bg-destructive/5 gap-1.5">
                                <XCircle className="size-3.5" /> Decline
                             </Button>
                          </div>
                       </div>
                    </div>
                 ))}
               </div>
            </TabsContent>
          </Tabs>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

import { Settings2 } from "lucide-react";
