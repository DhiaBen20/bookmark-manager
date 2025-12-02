import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogPortal,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useBookmarksContext } from "@/components/BookmarkCard";
import { useBookmarks } from "@/store";

export default function UnarchiveBookmarkDialog() {
    const { isUnarchiveDialogOpen, setIsUnarchiveDialogOpen, bookmark } =
        useBookmarksContext();
    const unarchiveBookmark = useBookmarks((s) => s.unarchiveBookmark);

    return (
        <AlertDialog
            open={isUnarchiveDialogOpen}
            onOpenChange={setIsUnarchiveDialogOpen}
        >
            <AlertDialogPortal>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Unarchive bookmark</AlertDialogTitle>
                        <AlertDialogDescription>
                            Move this bookmark back to your active list?
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => unarchiveBookmark(bookmark.id)}
                        >
                            Unarchive
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialogPortal>
        </AlertDialog>
    );
}
