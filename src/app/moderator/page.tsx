"use client";

import * as React from "react";
import { 
  Users, 
  Search, 
  Plus, 
  Sparkles,
  Library,
  UserCheck,
  PackagePlus,
  SendHorizontal,
  ChevronRight,
  Filter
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
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { AdminSidebar } from "@/components/admin-sidebar";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

// --- Mock Data ---
const ASSIGNED_USERS = [
  { id: "1", name: "David Chen", email: "david@example.com", activity: "2 mins ago", status: "Active" },
  { id: "2", name: "Elena Rossi", email: "elena@example.com", activity: "15 mins ago", status: "Active" },
  { id: "3", name: "Marcus Wright", email: "marcus@example.com", activity: "1 hour ago", status: "Inactive" },
  { id: "4", name: "Sarah Miller", email: "sarah.m@example.com", activity: "Yesterday", status: "Active" },
];

const MANAGED_LIBRARIES = [
  { id: "nextjs", name: "Next.js", version: "15.0", status: "enabled", category: "Framework" },
  { id: "react", name: "React", version: "19.0", status: "enabled", category: "Library" },
  { id: "shadcn", name: "shadcn/ui", version: "latest", status: "enabled", category: "UI" },
  { id: "tailwind", name: "Tailwind CSS", version: "4.0", status: "disabled", category: "CSS" },
];

function AddUserModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" className="h-8 gap-1.5 rounded-lg shadow-sm">
          <Plus className="size-3.5" /> Add User
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>
            Enter the details of the user you want to add to your moderation group.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full Name</Label>
            <Input id="name" placeholder="John Doe" className="h-9 focus-visible:ring-primary/20" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email Address</Label>
            <Input id="email" type="email" placeholder="john@example.com" className="h-9 focus-visible:ring-primary/20" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" className="w-full rounded-lg h-9">Create User Account</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function ModeratorAdminPage() {
  const [libSearch, setLibSearch] = React.useState("");

  return (
    <SidebarProvider>
      <AdminSidebar role="Moderator" />
      <SidebarInset className="bg-background">
        <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-4 border-b bg-background/80 backdrop-blur px-6">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="h-4" />
          <div className="flex-1">
             <h1 className="text-sm font-semibold font-heading uppercase tracking-wider text-muted-foreground">Moderator Workspace</h1>
          </div>
        </header>

        <main className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto w-full">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold font-heading tracking-tight">Moderation Control</h2>
            <p className="text-muted-foreground text-sm">Oversee your assigned users and manage documentation for your libraries.</p>
          </div>

          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="bg-muted/50 border">
              <TabsTrigger value="users" className="gap-2">
                <UserCheck className="size-3.5" /> My Users
              </TabsTrigger>
              <TabsTrigger value="docs" className="gap-2">
                <Library className="size-3.5" /> Documentation
              </TabsTrigger>
              <TabsTrigger value="request" className="gap-2">
                <PackagePlus className="size-3.5" /> New Request
              </TabsTrigger>
            </TabsList>

            {/* My Users Section */}
            <TabsContent value="users" className="space-y-4">
               <Card className="bg-card/50">
                  <CardHeader className="flex flex-row items-center justify-between">
                     <div className="space-y-1">
                        <CardTitle className="text-lg">Assigned User Scope</CardTitle>
                        <CardDescription>Monitoring activity for users in your moderation group.</CardDescription>
                     </div>
                     <div className="flex gap-2">
                        <div className="relative w-48 hidden sm:block">
                           <Search className="absolute left-2 top-2.5 size-3.5 text-muted-foreground" />
                           <Input placeholder="Search users..." className="pl-8 h-8 text-xs bg-background" />
                        </div>
                        <AddUserModal />
                     </div>
                  </CardHeader>
                  <CardContent className="p-0">
                     <Table>
                        <TableHeader className="bg-muted/30">
                           <TableRow>
                              <TableHead className="pl-6">User</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead>Last Activity</TableHead>
                              <TableHead className="text-right pr-6">Action</TableHead>
                           </TableRow>
                        </TableHeader>
                        <TableBody>
                           {ASSIGNED_USERS.map(user => (
                              <TableRow key={user.id} className="hover:bg-muted/20">
                                 <TableCell className="pl-6">
                                    <div className="flex items-center gap-3">
                                       <Avatar className="size-8">
                                          <AvatarFallback>{user.name[0]}</AvatarFallback>
                                       </Avatar>
                                       <div>
                                          <p className="text-sm font-medium">{user.name}</p>
                                          <p className="text-xs text-muted-foreground">{user.email}</p>
                                       </div>
                                    </div>
                                 </TableCell>
                                 <TableCell>
                                    <Badge variant={user.status === 'Active' ? 'default' : 'secondary'} className="text-[10px] rounded-full px-2 h-5">
                                       {user.status}
                                    </Badge>
                                 </TableCell>
                                 <TableCell className="text-xs text-muted-foreground">{user.activity}</TableCell>
                                 <TableCell className="text-right pr-6">
                                    <Button variant="ghost" size="sm" className="h-8 text-xs">View Logs</Button>
                                 </TableCell>
                              </TableRow>
                           ))}
                        </TableBody>
                     </Table>
                  </CardContent>
               </Card>
            </TabsContent>

            {/* Documentation Management */}
            <TabsContent value="docs" className="space-y-4">
              <Card>
                <CardHeader>
                   <CardTitle className="text-lg">Package Visibility</CardTitle>
                   <CardDescription>Enable or disable documentation for your assigned libraries.</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {MANAGED_LIBRARIES.map(lib => (
                      <div key={lib.id} className="flex items-center justify-between p-4 rounded-xl border bg-background/50 hover:bg-muted/10 transition-colors">
                         <div className="flex items-center gap-3">
                            <div className="size-9 rounded bg-primary/5 flex items-center justify-center font-bold text-primary">
                               {lib.name[0]}
                            </div>
                            <div>
                               <h4 className="text-sm font-medium">{lib.name}</h4>
                               <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{lib.category} • v{lib.version}</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-3">
                            <span className="text-xs text-muted-foreground uppercase">{lib.status}</span>
                            <Switch checked={lib.status === 'enabled'} className="data-[state=checked]:bg-primary" />
                         </div>
                      </div>
                   ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Request New Package */}
            <TabsContent value="request" className="space-y-4">
               <Card className="max-w-2xl mx-auto border-dashed border-2 bg-muted/20">
                  <CardHeader className="text-center">
                     <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2 text-primary">
                        <PackagePlus className="size-6" />
                     </div>
                     <CardTitle>Request New Documentation</CardTitle>
                     <CardDescription>Submit a new package for our Global Admins to review and approve.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                           <label className="text-xs font-medium px-1">Package Name</label>
                           <Input placeholder="e.g. Framer Motion" className="bg-background" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-xs font-medium px-1">Preferred Version</label>
                           <Input placeholder="e.g. v11.0.0" className="bg-background" />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-xs font-medium px-1">Reason for request</label>
                        <Input placeholder="Why do we need this library?" className="bg-background" />
                     </div>
                  </CardContent>
                  <CardFooter className="flex justify-center pb-8">
                     <Button className="w-full max-w-xs rounded-xl gap-2 shadow-lg shadow-primary/20">
                        Submit Request to Admin
                        <SendHorizontal className="size-3.5" />
                     </Button>
                  </CardFooter>
               </Card>
            </TabsContent>
          </Tabs>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
