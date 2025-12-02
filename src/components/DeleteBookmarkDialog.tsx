import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogPortal,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useBookmarks } from "@/store";
import { useBookmarksContext } from "./BookmarkCard";

export default function DeleteBookmarkDialog() {
    const { isDeleteDialogOpen, setIsDeleteDialogOpen, bookmark } =
        useBookmarksContext();

    const deleteBookmark = useBookmarks((s) => s.deleteBookmark);

    return (
        <AlertDialog
            open={isDeleteDialogOpen}
            onOpenChange={setIsDeleteDialogOpen}
        >
            <AlertDialogPortal>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete bookmark</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to delete this bookmark?
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <Button
                            variant="destructive"
                            onClick={() => deleteBookmark(bookmark.id)}
                        >
                            Delete Permanently
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialogPortal>
        </AlertDialog>
    );
}
