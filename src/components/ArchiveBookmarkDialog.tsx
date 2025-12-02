import { useBookmarksContext } from "@/components/BookmarkCard";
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
import { useBookmarks } from "@/store";

export default function ArchiveBookmarkDialog() {
    const { isArchiveDialogOpen, setIsArchiveDialogOpen, bookmark } =
        useBookmarksContext();

    const archiveBookmark = useBookmarks((s) => s.archiveBookmark);

    return (
        <AlertDialog
            open={isArchiveDialogOpen}
            onOpenChange={setIsArchiveDialogOpen}
        >
            <AlertDialogPortal>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Archive bookmark</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to archive this bookmark?
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => archiveBookmark(bookmark.id)}
                        >
                            Archive
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialogPortal>
        </AlertDialog>
    );
}
