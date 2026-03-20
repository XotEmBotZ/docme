"use client";

import * as React from "react";
import { 
  BookOpen, 
  Check, 
  ChevronRight, 
  Library, 
  Search, 
  Settings2,
  Sparkles
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  useSidebar,
} from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const LIBRARIES = [
  { id: "nextjs", name: "Next.js", version: "15.0" },
  { id: "react", name: "React", version: "19.0" },
  { id: "tailwind", name: "Tailwind CSS", version: "4.0" },
  { id: "shadcn", name: "shadcn/ui", version: "latest" },
  { id: "trpc", name: "tRPC", version: "11.0" },
  { id: "zod", name: "Zod", version: "3.24" },
  { id: "lucide", name: "Lucide React", version: "0.400" },
  { id: "prisma", name: "Prisma", version: "6.0" },
  { id: "framer-motion", name: "Framer Motion", version: "11.0" },
];

export function ChatSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedLibs, setSelectedLibs] = React.useState<string[]>(["nextjs", "shadcn"]);

  const filteredLibraries = LIBRARIES.filter((lib) =>
    lib.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleLibrary = (id: string) => {
    setSelectedLibs((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <Sidebar variant="inset" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Sparkles className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold font-heading">docme</span>
                  <span className="truncate text-xs text-muted-foreground">AI Documentation</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Configuration</SidebarGroupLabel>
          <SidebarGroupContent className="px-2 py-2">
             <div className="relative">
              <Search className="absolute left-2 top-2.5 size-4 text-muted-foreground" />
              <Input
                placeholder="Search libraries..."
                className="pl-8 h-9 bg-background/50 border-none ring-1 ring-border focus-visible:ring-primary/30"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </SidebarGroupContent>
          <SidebarGroupContent>
            <ScrollArea className="h-[300px] px-2">
              <div className="flex flex-col gap-1 py-2">
                {filteredLibraries.length > 0 ? (
                  filteredLibraries.map((lib) => (
                    <div
                      key={lib.id}
                      className={cn(
                        "flex items-center gap-2 px-2 py-1.5 rounded-md transition-colors cursor-pointer hover:bg-accent group",
                        selectedLibs.includes(lib.id) && "bg-accent/50"
                      )}
                      onClick={() => toggleLibrary(lib.id)}
                    >
                      <Checkbox
                        id={lib.id}
                        checked={selectedLibs.includes(lib.id)}
                        onCheckedChange={() => toggleLibrary(lib.id)}
                        className="size-4 rounded-sm border-muted-foreground/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                      />
                      <div className="flex flex-col flex-1 min-w-0">
                        <Label
                          htmlFor={lib.id}
                          className="text-sm font-medium leading-none cursor-pointer truncate"
                        >
                          {lib.name}
                        </Label>
                        <span className="text-[10px] text-muted-foreground truncate uppercase tracking-wider">
                          v{lib.version}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                    <Library className="size-8 text-muted-foreground/20 mb-2" />
                    <p className="text-xs text-muted-foreground">No libraries found for "{searchQuery}"</p>
                  </div>
                )}
              </div>
            </ScrollArea>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Shortcuts</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <BookOpen className="size-4" />
                <span>Recent Docs</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Library className="size-4" />
                <span>Saved Snippets</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Settings2 className="size-4" />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="rounded-xl bg-muted/50 p-4 border border-border/50">
          <p className="text-xs font-medium mb-1">Current Stack</p>
          <div className="flex flex-wrap gap-1.5">
            {selectedLibs.length > 0 ? (
              selectedLibs.map(id => (
                <span key={id} className="text-[10px] bg-background border border-border px-1.5 py-0.5 rounded text-muted-foreground">
                  {LIBRARIES.find(l => l.id === id)?.name}
                </span>
              ))
            ) : (
              <span className="text-[10px] text-muted-foreground italic">No libraries selected</span>
            )}
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
