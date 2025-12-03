import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogPortal,
    DialogTitle,
} from "@/components/ui/dialog";

import { useBookmarks, type Bookmark } from "@/store";
import BookmarkForm from "./BookmarkForm";
import { useBookmarksContext } from "./BookmarkCard";

export default function EditBookmarkDialog({
    bookmark,
}: {
    bookmark: Bookmark;
}) {
    const editBookmark = useBookmarks((s) => s.editBookmark);
    const { isEditDialogOpen, setIsEditDialogOpen } = useBookmarksContext();

    return (
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
            <DialogPortal>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit bookmark</DialogTitle>
                        <DialogDescription>
                            Update your saved link details — change the title,
                            description, URL, or tags anytime.
                        </DialogDescription>
                    </DialogHeader>
                    <BookmarkForm
                        initialData={{
                            title: bookmark.title,
                            url: bookmark.url,
                            description: bookmark.description,
                            tags: bookmark.tags.join(", "),
                        }}
                        onSubmit={(data) => {
                            editBookmark(bookmark.id, data);

                            setIsEditDialogOpen(false);
                        }}
                        onCancel={() => setIsEditDialogOpen(false)}
                    />
                </DialogContent>
            </DialogPortal>
        </Dialog>
    );
}
