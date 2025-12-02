import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import { useBookmarks } from "@/store";
import { useState } from "react";
import BookmarkForm from "./BookmarkForm";

export default function CreateBookmarkDialog() {
    const addBookmark = useBookmarks((s) => s.addBookmark);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild className="sm:hidden">
                <Button size={"icon"}>
                    <Plus className="size-4" />
                </Button>
            </DialogTrigger>

            <DialogTrigger asChild className="hidden sm:inline-flex">
                <Button>
                    <Plus className="size-4" />
                    Add Bookmark
                </Button>
            </DialogTrigger>

            <DialogPortal>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add a bookmark</DialogTitle>
                        <DialogDescription>
                            Save a link with details to keep your collection
                            organized. We extract the favicon automatically from
                            the URL.
                        </DialogDescription>
                    </DialogHeader>
                    <BookmarkForm
                        onSubmit={(data) => {
                            addBookmark(data);

                            setIsOpen(false);
                        }}
                        onCancel={() => setIsOpen(false)}
                    />
                </DialogContent>
            </DialogPortal>
        </Dialog>
    );
}
