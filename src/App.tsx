import { Search } from "lucide-react";
import BookmarkCard from "./components/BookmarkCard";

import { useBookmarks } from "@/store";
import { Toaster } from "react-hot-toast";
import CreateBookmarkDialog from "./components/CreateBookmarkDialog";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "./components/ui/input-group";

export default function App() {
    const bookmarks = useBookmarks((s) => s.bookmarks);

    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 py-4">
                    <div>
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
            <div className="mx-auto max-w-6xl pt-8">
                <h1 className="text-xl font-semibold">All Bookmarks</h1>
                <div className="mt-8 grid grid-cols-3 gap-8">
                    {bookmarks.map((bookmark) => (
                        <BookmarkCard
                            key={bookmark.id}
                            bookmark={bookmark}
                            isArchived
                        />
                    ))}
                </div>
            </div>
            <Toaster position="bottom-right" />
        </div>
    );
}
