import type { Bookmark, SortBy } from "@/store";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
];

export function formatDate(date: Date) {
    const format = `${date.getDate()} ${months[date.getMonth()]}`;

    if (date.getFullYear() !== new Date().getFullYear()) {
        return `${format}, ${date.getFullYear()}`;
    }

    return format;
}

export function aggregateTagCounts(bookmarks: Bookmark[]) {
    const tags = {} as Record<string, number>;

    bookmarks.forEach((b) =>
        b.tags.forEach((t) => {
            if (!tags[t]) {
                tags[t] = 0;
            }
            tags[t]++;
        }),
    );

    return tags;
}

export function filterBookmarks(
    bookmarks: Bookmark[],
    { query, tags }: { query: string | null; tags: string[] },
) {
    return bookmarks.filter((b) => {
        const passedQuery = !query || b.title.toLowerCase().includes(query);
        const passedTags = !tags.length || tags.some((t) => b.tags.includes(t));

        return passedQuery && passedTags;
    });
}

const compareFns: Record<SortBy, (a: Bookmark, b: Bookmark) => number> = {
    mostly_visited: function (a, b) {
        if (a.visits > b.visits) {
            return -1;
        }

        if (a.visits < b.visits) {
            return 1;
        }

        return 0;
    },

    recently_created: (a, b) => {
        if (a.createdAt > b.createdAt) {
            return -1;
        }

        if (a.createdAt < b.createdAt) {
            return 1;
        }

        return 0;
    },

    recently_visited: (a, b) => {
        if (a.visitedAt > b.visitedAt) {
            return -1;
        }

        if (a.visitedAt < b.visitedAt) {
            return 1;
        }

        return 0;
    },
};

export function sortBookmarks(bookmarks: Bookmark[], sortBy: SortBy) {
    console.log(sortBy);

    return bookmarks.sort(compareFns[sortBy]);
}
