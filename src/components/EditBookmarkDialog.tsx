import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogPortal,
    DialogTitle,
} from "@/components/ui/dialog";

import { useBookmarks, type Bookmark } from "@/store";
import type { Dispatch, SetStateAction } from "react";
import BookmarkForm from "./BookmarkForm";

export default function EditBookmarkDialog({
    isOpen,
    setIsOpen,
    bookmark,
}: {
    isOpen: boolean;
    setIsOpen: Dispatch<SetStateAction<boolean>>;
    bookmark: Bookmark;
}) {
    const editBookmark = useBookmarks((s) => s.editBookmark);

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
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
                        }}
                        onSubmit={(data) => {
                            editBookmark(bookmark.id, data);

                            setIsOpen(false);
                        }}
                        onCancel={() => setIsOpen(false)}
                    />
                </DialogContent>
            </DialogPortal>
        </Dialog>
    );
}
