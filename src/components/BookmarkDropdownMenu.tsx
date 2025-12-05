import {
    Archive,
    Copy,
    Edit,
    EllipsisVertical,
    Pin,
    PinOff,
    RotateCcw,
    SquareArrowOutUpRight,
    Trash2,
} from "lucide-react";
import { Button } from "./ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuPortal,
    DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useBookmarksContext } from "./BookmarkCard";
import { useBookmarks } from "@/store";
import toast from "react-hot-toast";

export default function BookmarkDropdownMenu() {
    const {
        bookmark,
        isArchived,
        isPinned,
        setIsEditDialogOpen,
        setIsDeleteDialogOpen,
        setIsArchiveDialogOpen,
        setIsUnarchiveDialogOpen,
    } = useBookmarksContext();

    const incrementVisits = useBookmarks((s) => s.incrementVisits);
    const pinBookmark = useBookmarks((s) => s.pinBookmark);
    const unpinBookmark = useBookmarks((s) => s.unpinBookmark);

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="outline"
                        size="icon-sm"
                        className="shrink-0"
                    >
                        <EllipsisVertical className="size-4" />
                    </Button>
                </DropdownMenuTrigger>

                <DropdownMenuPortal>
                    <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={handleVisitClick}>
                            <SquareArrowOutUpRight className="size-4" />
                            Visit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={handleCopyURL}>
                            <Copy className="size-4" />
                            Copy URL
                        </DropdownMenuItem>
                        {!isArchived && !isPinned && (
                            <DropdownMenuItem onClick={handlePin}>
                                <Pin className="size-4" />
                                Pin
                            </DropdownMenuItem>
                        )}
                        {!isArchived && isPinned && (
                            <DropdownMenuItem onClick={handleUnpin}>
                                <PinOff className="size-4" />
                                Unpin
                            </DropdownMenuItem>
                        )}
                        {!isArchived && (
                            <DropdownMenuItem
                                onClick={() => setIsEditDialogOpen(true)}
                            >
                                <Edit className="size-4" />
                                Edit
                            </DropdownMenuItem>
                        )}
                        {isArchived && (
                            <DropdownMenuItem
                                onClick={() => setIsUnarchiveDialogOpen(true)}
                            >
                                <RotateCcw className="size-4" />
                                Unarchive
                            </DropdownMenuItem>
                        )}
                        {!isArchived && (
                            <DropdownMenuItem
                                onClick={() => setIsArchiveDialogOpen(true)}
                            >
                                <Archive className="size-4" />
                                Archive
                            </DropdownMenuItem>
                        )}
                        {isArchived && (
                            <DropdownMenuItem
                                onClick={() => setIsDeleteDialogOpen(true)}
                            >
                                <Trash2 className="size-4" />
                                Delete Permanently
                            </DropdownMenuItem>
                        )}
                    </DropdownMenuContent>
                </DropdownMenuPortal>
            </DropdownMenu>
        </>
    );

    // vs code by default extracted this functions here after the return statement
    // this is a valid javascript, hence i will keep them here
    function handleUnpin() {
        unpinBookmark(bookmark.id);
        toast.success("Bookmark unpinned");
    }

    function handlePin() {
        pinBookmark(bookmark.id);
        toast.success("Bookmark pinned");
    }

    function handleCopyURL() {
        navigator.clipboard
            .writeText(bookmark.url)
            .then(() => toast.success("URL copied to clipboard"))
            .catch(() => toast.error("Failed to copy URL"));
    }

    function handleVisitClick() {
        incrementVisits(bookmark.id);
        window.open(bookmark.url, "_blank");
    }
}
