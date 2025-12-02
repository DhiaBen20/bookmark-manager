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

export default function BookmarkDropdownMenu() {
    const {
        bookmark,
        setIsEditDialogOpen,
        setIsDeleteDialogOpen,
        setIsArchiveDialogOpen,
        setIsUnarchiveDialogOpen,
    } = useBookmarksContext();

    const { archived: isArchived, pinned: isPinned } = bookmark;

    const incrementVisits = useBookmarks((s) => s.incrementVisits);

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon-sm">
                        <EllipsisVertical className="size-4" />
                    </Button>
                </DropdownMenuTrigger>

                <DropdownMenuPortal>
                    <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem
                            onClick={() => {
                                incrementVisits(bookmark.id);
                                window.open(bookmark.url, "_blank");
                            }}
                        >
                            <SquareArrowOutUpRight className="size-4" />
                            Visit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            onClick={() => {
                                navigator.clipboard
                                    .writeText(bookmark.url)
                                    .then(console.log)
                                    .catch(console.error);
                            }}
                        >
                            <Copy className="size-4" />
                            Copy URL
                        </DropdownMenuItem>
                        {!isArchived && !isPinned && (
                            <DropdownMenuItem>
                                <Pin className="size-4" />
                                Pin
                            </DropdownMenuItem>
                        )}
                        {!isArchived && isPinned && (
                            <DropdownMenuItem>
                                <PinOff className="size-4" />
                                Unpin
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                            onClick={() => setIsEditDialogOpen(true)}
                        >
                            <Edit className="size-4" />
                            Edit
                        </DropdownMenuItem>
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
}
