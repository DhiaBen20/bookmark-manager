import { Archive, Home } from "lucide-react";
import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { Link, useLocation, useSearchParams } from "wouter";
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

function TagCheckbox({ value, count }: { value: string; count: number }) {
    const [search, setSearch] = useSearchParams();

    return (
        <>
            <Checkbox
                id={value}
                checked={search.getAll("tags").includes(value)}
                onCheckedChange={(ch) =>
                    setSearch((p) => {
                        if (ch) {
                            p.append("tags", value);
                            return p;
                        }
                        const checkedValues = p.getAll("tags");

                        p.delete("tags");

                        checkedValues
                            .filter((v) => v !== value)
                            .forEach((v) => search.append("tags", v));
                        return p;
                    })
                }
            />
            <Label htmlFor={value} className="flex-1 capitalize">
                {value}
            </Label>
            <span>{count}</span>
        </>
    );
}

function TagsList({ tags }: { tags: Record<string, number> }) {
    return (
        <SidebarGroup>
            <SidebarGroupLabel>Tags</SidebarGroupLabel>
            <SidebarGroupContent>
                {Object.entries(tags).map(([name, count]) => (
                    <SidebarMenuItem
                        key={name}
                        className="flex items-center gap-2 p-2"
                    >
                        <TagCheckbox value={name} count={count} />
                    </SidebarMenuItem>
                ))}
            </SidebarGroupContent>
        </SidebarGroup>
    );
}

export default function AppSidebar({
    tags,
    children,
}: {
    tags: Record<string, number>;
    children: ReactNode;
}) {
    const [activeUrl] = useLocation();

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

                    <TagsList tags={tags} />
                </SidebarContent>
            </Sidebar>
            <div className="w-full bg-gray-100 dark:bg-neutral-900">
                <Header />
                <main className="mx-auto max-w-6xl px-6">{children}</main>
                <Toaster position="bottom-right" />
            </div>
        </SidebarProvider>
    );
}
