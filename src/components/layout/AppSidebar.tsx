import { useBookmarks } from "@/store";
import { Archive, Home } from "lucide-react";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { Link, useLocation } from "wouter";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
} from "../ui/sidebar";
import { Header } from "./Header";

export default function AppSidebar({ children }: { children: ReactNode }) {
    const bookmakrs = useBookmarks((s) => s.bookmarks);

    const [activeUrl] = useLocation();

    const tags = {} as Record<string, number>;

    bookmakrs.forEach((b) =>
        b.tags.forEach((t) => {
            if (!tags[t]) {
                tags[t] = 0;
            }
            tags[t]++;
        }),
    );

    return (
        <SidebarProvider>
            <Sidebar>
                <SidebarHeader className="p-4">
                    <a href="#" className="font-bold">
                        Bookmark Manager
                    </a>
                </SidebarHeader>

                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={activeUrl === "/"}
                                    >
                                        <Link href="/">
                                            <Home />
                                            Home
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                                <SidebarMenuItem>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={activeUrl === "/archived"}
                                    >
                                        <Link href="/archived">
                                            <Archive />
                                            Archived
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>

                    <SidebarGroup>
                        <SidebarGroupLabel>Tags</SidebarGroupLabel>
                        <SidebarGroupContent>
                            {Object.entries(tags).map(([name, count]) => (
                                <SidebarMenuItem
                                    key={name}
                                    className="flex items-center gap-2 p-2"
                                >
                                    <Checkbox id={name} />
                                    <Label
                                        htmlFor={name}
                                        className="flex-1 capitalize"
                                    >
                                        {name}
                                    </Label>
                                    <span>{count}</span>
                                </SidebarMenuItem>
                            ))}
                        </SidebarGroupContent>
                    </SidebarGroup>
                </SidebarContent>
            </Sidebar>
            <div className="w-full bg-gray-100">
                <Header />
                <main className="mx-auto max-w-6xl px-6">{children}</main>
                <Toaster position="bottom-right" />
            </div>
        </SidebarProvider>
    );
}
