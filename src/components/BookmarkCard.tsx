import { formatDate } from "@/lib/utils";
import type { Bookmark } from "@/store";
import clsx from "clsx";
import { Calendar, Clock, Eye, Pin } from "lucide-react";
import { useState } from "react";
import BookmarkDropdownMenu from "./BookmarkDropdownMenu";
import EditBookmarkDialog from "./EditBookmarkDialog";
import { Badge } from "./ui/badge";

export default function BookmarkCard({ bookmark }: { bookmark: Bookmark }) {
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

    return (
        <>
            <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow">
                <CardHeader
                    archived={false}
                    pinned={false}
                    title={bookmark.title}
                    url={bookmark.url}
                    setIsEditDialogOpen={setIsEditDialogOpen}
                />
                <Devider />
                <CardBody description={bookmark.description} />
                <Devider extendsFullWidth />
                <CardFooter
                    createdAt={bookmark.createdAt}
                    updatedAt={bookmark.updatedAt}
                    visits={bookmark.visits}
                    archived={bookmark.archived}
                    pinned={bookmark.pinned}
                />
            </div>
            <EditBookmarkDialog
                isOpen={isEditDialogOpen}
                setIsOpen={setIsEditDialogOpen}
                bookmark={bookmark}
            />
        </>
    );
}

function Devider({ extendsFullWidth = false }: { extendsFullWidth?: boolean }) {
    return (
        <div
            className={clsx("border-px border-t border-gray-200", {
                "-mx-4": extendsFullWidth,
            })}
        />
    );
}

function CardHeader({
    pinned,
    archived,
    title,
    url,
    setIsEditDialogOpen,
}: {
    pinned: boolean;
    archived: boolean;
    title: string;
    url: string;
    setIsEditDialogOpen: (isOpen: boolean) => void;
}) {
    return (
        <div className="items-sart flex gap-3">
            <div className="size-10 overflow-hidden rounded-md">
                <img
                    src={`https://www.google.com/s2/favicons?domain=${url}&sz=64`}
                    alt=""
                    className="object-fit size-full"
                />
            </div>

            <div className="flex flex-1 flex-col justify-between">
                <h2 className="text-md font-medium">{title}</h2>
                <p className="text-sm text-gray-500">{url}</p>
            </div>

            <BookmarkDropdownMenu
                setIsEditDialogOpen={setIsEditDialogOpen}
                pinned={pinned}
                archived={archived}
            />
        </div>
    );
}
function CardBody({ description }: { description: string }) {
    return (
        <div className="flex-1 space-y-4">
            <p className="text-sm text-gray-600">{description} </p>
            <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Css</Badge>
                <Badge variant="secondary">Practice</Badge>
                <Badge variant="secondary">Layout</Badge>
            </div>
        </div>
    );
}
function CardFooter({
    createdAt,
    updatedAt,
    visits,
    pinned,
    archived,
}: {
    createdAt: Date;
    updatedAt: Date;
    visits: number;
    pinned: boolean;
    archived: boolean;
}) {
    return (
        <div className="flex items-center justify-between">
            <div className="space-x-4">
                <div className="inline-flex items-center gap-1">
                    <Eye className="size-4" />
                    <span className="text-xs">{visits}</span>
                </div>
                <div className="inline-flex items-center gap-1">
                    <Clock className="size-4" />
                    <span className="text-xs">{formatDate(createdAt)}</span>
                </div>
                <div className="inline-flex items-center gap-1">
                    <Calendar className="size-4" />
                    <span className="text-xs">{formatDate(updatedAt)}</span>
                </div>
            </div>

            <span className="text-sm">
                {archived ? (
                    <Badge variant="secondary">Archived</Badge>
                ) : pinned ? (
                    <Pin className="size-5" />
                ) : null}
            </span>
        </div>
    );
}
