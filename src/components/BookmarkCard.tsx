import { formatDate } from "@/lib/utils";
import type { Bookmark } from "@/store";
import clsx from "clsx";
import { Calendar, Clock, Eye, Pin } from "lucide-react";
import {
    createContext,
    use,
    useState,
    type Dispatch,
    type SetStateAction,
} from "react";
import ArchiveBookmarkDialog from "./ArchiveBookmarkDialog";
import BookmarkDropdownMenu from "./BookmarkDropdownMenu";
import DeleteBookmarkDialog from "./DeleteBookmarkDialog";
import EditBookmarkDialog from "./EditBookmarkDialog";
import { Badge } from "./ui/badge";
import UnarchiveBookmarkDialog from "./UnarchiveBookmarkDialog";

const BookmarkContext = createContext<null | {
    isArchived: boolean;
    isPinned: boolean;
    isEditDialogOpen: boolean;
    setIsEditDialogOpen: Dispatch<SetStateAction<boolean>>;
    isDeleteDialogOpen: boolean;
    setIsDeleteDialogOpen: Dispatch<SetStateAction<boolean>>;
    isArchiveDialogOpen: boolean;
    setIsArchiveDialogOpen: Dispatch<SetStateAction<boolean>>;
    isUnarchiveDialogOpen: boolean;
    setIsUnarchiveDialogOpen: Dispatch<SetStateAction<boolean>>;
    bookmark: Bookmark;
}>(null);

export function useBookmarksContext() {
    const context = use(BookmarkContext);

    if (!context) {
        throw new Error(
            "useBookmarksContext must be used within a BookmarkContext.Provider",
        );
    }

    return context;
}

export default function BookmarkCard({
    bookmark,
    isArchived = false,
    isPinned = false,
}: {
    bookmark: Bookmark;
    isArchived?: boolean;
    isPinned?: boolean;
}) {
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false);
    const [isUnarchiveDialogOpen, setIsUnarchiveDialogOpen] = useState(false);

    return (
        <BookmarkContext
            value={{
                isArchived,
                isPinned,
                bookmark,
                isEditDialogOpen,
                setIsEditDialogOpen,
                isDeleteDialogOpen,
                setIsDeleteDialogOpen,
                isArchiveDialogOpen,
                setIsArchiveDialogOpen,
                isUnarchiveDialogOpen,
                setIsUnarchiveDialogOpen,
            }}
        >
            <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow dark:bg-neutral-800">
                <CardHeader />
                <Devider />
                <CardBody />
                <Devider extendsFullWidth />
                <CardFooter />
            </div>
            <EditBookmarkDialog bookmark={bookmark} />
            <DeleteBookmarkDialog />
            <ArchiveBookmarkDialog />
            <UnarchiveBookmarkDialog />
        </BookmarkContext>
    );
}

function Devider({ extendsFullWidth = false }: { extendsFullWidth?: boolean }) {
    return (
        <div
            className={clsx(
                "border-px border-t border-gray-200 dark:border-neutral-700",
                {
                    "-mx-4": extendsFullWidth,
                },
            )}
        />
    );
}

function CardHeader() {
    const { bookmark } = useBookmarksContext();

    return (
        <div className="items-sart grid grid-cols-[minmax(0,auto)_minmax(0,1fr)_minmax(0,auto)] gap-3">
            <div className="size-10 shrink-0 overflow-hidden rounded-md">
                <img
                    src={`https://www.google.com/s2/favicons?domain=${bookmark.url}&sz=64`}
                    alt=""
                    className="object-fit size-full"
                />
            </div>

            <div className="inline-flex flex-col justify-between">
                <h2 className="text-md font-medium">{bookmark.title}</h2>
                <p className="line-clamp-1 text-sm text-gray-500 dark:text-neutral-400">
                    {bookmark.url}
                </p>
            </div>

            <BookmarkDropdownMenu />
        </div>
    );
}
function CardBody() {
    const { bookmark } = useBookmarksContext();

    return (
        <div className="flex-1 space-y-4">
            <p className="text-sm text-gray-600 dark:text-neutral-400">
                {bookmark.description}{" "}
            </p>
            <div className="flex flex-wrap gap-2">
                {bookmark.tags.map((t) => (
                    <Badge variant="secondary" className="capitalize" key={t}>
                        {t.toLowerCase()}
                    </Badge>
                ))}
            </div>
        </div>
    );
}
function CardFooter() {
    const { bookmark, isArchived, isPinned } = useBookmarksContext();

    return (
        <div className="flex items-center justify-between">
            <div className="space-x-4">
                <div className="inline-flex items-center gap-1">
                    <Eye className="size-4" />
                    <span className="text-xs">{bookmark.visits}</span>
                </div>
                <div className="inline-flex items-center gap-1">
                    <Clock className="size-4" />
                    <span className="text-xs">
                        {formatDate(bookmark.createdAt)}
                    </span>
                </div>
                <div className="inline-flex items-center gap-1">
                    <Calendar className="size-4" />
                    <span className="text-xs">
                        {formatDate(bookmark.visitedAt)}
                    </span>
                </div>
            </div>

            <span className="text-sm">
                {isArchived ? (
                    <Badge variant="secondary">Archived</Badge>
                ) : isPinned ? (
                    <Pin className="size-5" />
                ) : null}
            </span>
        </div>
    );
}
