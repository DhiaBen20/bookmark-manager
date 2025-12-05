import { Menu, Search } from "lucide-react";
import { useSearchParams } from "wouter";
import CreateBookmarkDialog from "../CreateBookmarkDialog";
import { Button } from "../ui/button";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "../ui/input-group";
import { useSidebar } from "../ui/sidebar";

export function Header() {
    const { toggleSidebar } = useSidebar();

    const [search, setSearch] = useSearchParams();

    return (
        <header className="border-sidebar-border border-b bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
                <div className="inline-flex items-center gap-4">
                    <Button
                        variant="outline"
                        className="md:hidden"
                        onClick={toggleSidebar}
                    >
                        <Menu className="stroke-gray-600" />
                    </Button>
                    <InputGroup>
                        <InputGroupAddon>
                            <Search />
                        </InputGroupAddon>
                        <InputGroupInput
                            placeholder="Search by title…"
                            value={search.get("query") ?? ""}
                            onChange={(e) =>
                                setSearch((prev) => {
                                    prev.set("query", e.target.value);

                                    return prev;
                                })
                            }
                        />
                    </InputGroup>
                </div>
                <CreateBookmarkDialog />
            </div>
        </header>
    );
}
