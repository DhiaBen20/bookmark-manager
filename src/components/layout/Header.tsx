import CreateBookmarkDialog from "../CreateBookmarkDialog";
import { SearchInput } from "../SearchInput";
import ThemeSwitcher from "../ThemeSwitcher";
import { SidebarTrigger } from "../ui/sidebar";

export function Header() {
    return (
        <header className="border-sidebar-border border-b bg-white dark:bg-neutral-900">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
                <div className="inline-flex items-center gap-4">
                    <SidebarTrigger />
                    <SearchInput />
                </div>
                <div className="inline-flex items-center gap-4">
                    <CreateBookmarkDialog />
                    <ThemeSwitcher />
                </div>
            </div>
        </header>
    );
}
