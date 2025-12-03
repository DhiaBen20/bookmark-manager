import { Menu, Search } from "lucide-react";
import { Button } from "../ui/button";
import { useSidebar } from "../ui/sidebar";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "../ui/input-group";
import CreateBookmarkDialog from "../CreateBookmarkDialog";

export function Header() {
    const { toggleSidebar } = useSidebar();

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
                        <InputGroupInput placeholder="Search by title…" />
                    </InputGroup>
                </div>
                <CreateBookmarkDialog />
            </div>
        </header>
    );
}
