import BookmarkCard from "@/components/BookmarkCard";
import AppSidebar from "@/components/layout/AppSidebar";
import SortSelect from "@/components/SortSelect";
import useBookmarkParams from "@/hooks/use-bookmark-params";
import {
    aggregateTagCounts,
    filterBookmarks,
    sortBookmarks,
} from "@/lib/utils";
import { useBookmarks } from "@/store";

export default function Home() {
    const pinned = useBookmarks((s) => s.pinnedBookmarks);
    const bookmarks = useBookmarks((s) => s.bookmarks);
    const sortBy = useBookmarks((s) => s.sortBy);
    const params = useBookmarkParams();
    const tags = aggregateTagCounts([...bookmarks, ...pinned]);

    return (
        <AppSidebar tags={tags}>
            <div className="mx-auto max-w-6xl pt-8">
                <div className="flex items-center justify-between gap-4">
                    <h1 className="text-xl font-semibold">
                        {params.query
                            ? `Results for: ${params.query}`
                            : "All Bookmarks"}
                    </h1>
                    <SortSelect />
                </div>
                <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filterBookmarks(pinned, params).map((b) => (
                        <BookmarkCard key={b.id} bookmark={b} isPinned />
                    ))} 
                    {sortBookmarks(
                        filterBookmarks(bookmarks, params),
                        sortBy,
                    ).map((b) => (
                        <BookmarkCard key={b.id} bookmark={b} />
                    ))}
                </div>
            </div>
        </AppSidebar>
    );
}
