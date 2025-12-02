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

export default function BookmarkDropdownMenu({
    archived,
    pinned,
    setIsEditDialogOpen,
}: {
    archived: boolean;
    pinned: boolean;
    setIsEditDialogOpen: (isOpen: boolean) => void;
}) {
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
                        <DropdownMenuItem>
                            <SquareArrowOutUpRight className="size-4" />
                            Visit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Copy className="size-4" />
                            Copy URL
                        </DropdownMenuItem>
                        {!pinned && (
                            <DropdownMenuItem>
                                <Pin className="size-4" />
                                Pin
                            </DropdownMenuItem>
                        )}
                        {pinned && (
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
                        {archived && (
                            <DropdownMenuItem>
                                <RotateCcw className="size-4" />
                                Unarchive
                            </DropdownMenuItem>
                        )}
                        {!archived && (
                            <DropdownMenuItem>
                                <Archive className="size-4" />
                                Archive
                            </DropdownMenuItem>
                        )}
                        {archived && (
                            <DropdownMenuItem>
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
