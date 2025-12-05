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

export default function Archived() {
    const bookmarks = useBookmarks((s) => s.archived);
    const sortBy = useBookmarks((s) => s.sortBy);
    const params = useBookmarkParams();
    const tags = aggregateTagCounts(bookmarks);

    return (
        <AppSidebar tags={tags}>
            <div className="mx-auto max-w-6xl pt-8">
                <div className="flex items-center justify-between gap-4">
                    <h1 className="text-xl font-semibold">
                        Archived Bookmarks
                    </h1>
                    <SortSelect />
                </div>
                <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {sortBookmarks(
                        filterBookmarks(bookmarks, params),
                        sortBy,
                    ).map((bookmark) => (
                        <BookmarkCard
                            key={bookmark.id}
                            bookmark={bookmark}
                            isArchived
                        />
                    ))}
                </div>
            </div>
        </AppSidebar>
    );
}
