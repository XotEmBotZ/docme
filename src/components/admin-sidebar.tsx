"use client";

import * as React from "react";
import { 
  Users, 
  ShieldCheck, 
  LayoutDashboard,
  Sparkles,
  ShieldAlert,
  PackagePlus,
  Settings2,
  Library,
  UserCheck
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface AdminSidebarProps extends React.ComponentProps<typeof Sidebar> {
  role: "Admin" | "Moderator";
}

export function AdminSidebar({ role, ...props }: AdminSidebarProps) {
  return (
    <Sidebar variant="inset" collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="/">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Sparkles className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                  <span className="truncate font-semibold font-heading">docme {role.toLowerCase()}</span>
                  <span className="truncate text-xs text-muted-foreground">{role} Workspace</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Dashboard" isActive>
                <LayoutDashboard className="size-4" />
                <span>Overview</span>
              </SidebarMenuButton>
            </SidebarMenuItem>

            {role === "Admin" ? (
              <>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Moderators">
                    <ShieldAlert className="size-4" />
                    <span>Moderator Accounts</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Global Settings">
                    <Settings2 className="size-4" />
                    <span>System Settings</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </>
            ) : (
              <>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="My Users">
                    <UserCheck className="size-4" />
                    <span>Assigned Users</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Library Management">
                    <Library className="size-4" />
                    <span>Library Toggle</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Request Package">
                    <PackagePlus className="size-4" />
                    <span>Request New Package</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </>
            )}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t">
         <div className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center">
            <Avatar className="size-7 border">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>{role === "Admin" ? "AD" : "MO"}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col min-w-0 group-data-[collapsible=icon]:hidden">
              <span className="text-xs font-medium truncate">{role} User</span>
              <span className="text-[10px] text-muted-foreground truncate uppercase">{role}</span>
            </div>
         </div>
      </SidebarFooter>
    </Sidebar>
  );
}
