import BookmarkCard from "@/components/BookmarkCard";
import { useBookmarks } from "@/store";

export default function Archived() {
    const bookmarks = useBookmarks((s) => s.archived);

    return (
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
    );
}
