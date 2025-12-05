import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type { BookmarkFormInputs } from "./components/BookmarkForm";

export interface Bookmark {
    id: string;
    title: string;
    url: string;
    description: string;
    visits: number;
    tags: string[];
    createdAt: Date;
    visitedAt: Date; // this is incorrect. when bookmark is created for the first time this should be null
}

function transformTagsToArray(tags: string) {
    return tags
        .toLowerCase()
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
}

function newBookmark(payload: BookmarkFormInputs): Bookmark {
    return {
        ...payload,
        tags: transformTagsToArray(payload.tags),
        id: crypto.randomUUID(),
        visits: 0,
        createdAt: new Date(),
        visitedAt: new Date(),
    };
}

export type SortBy = "recently_created" | "recently_visited" | "mostly_visited";

export type Theme = "system" | "light" | "dark";

export const useBookmarks = create<{
    theme: Theme;
    bookmarks: Bookmark[];
    pinnedBookmarks: Bookmark[];
    archived: Bookmark[];
    sortBy: SortBy;
    setTheme: (v: Theme) => void;
    toggleTheme: () => void;
    setSortBy: (v: SortBy) => void;
    addBookmark: (payload: BookmarkFormInputs) => void;
    editBookmark: (id: string, payload: BookmarkFormInputs) => void;
    pinBookmark: (id: string) => void;
    unpinBookmark: (id: string) => void;
    archiveBookmark: (id: string) => void;
    unarchiveBookmark: (id: string) => void;
    deleteBookmark: (id: string) => void;
    incrementVisits: (id: string) => void;
}>()(
    immer((set) => ({
        theme: "system",
        setTheme: (v: Theme) =>
            set((state) => {
                state.theme = v;
            }),
        bookmarks: [],
        archived: [],
        pinnedBookmarks: [],
        sortBy: "recently_created",
        setSortBy: (s) =>
            set((state) => {
                state.sortBy = s;
            }),
        toggleTheme: () =>
            set((state) => {
                state.theme = state.theme === "dark" ? "light" : "dark";
            }),
        addBookmark: (payload) =>
            set((state) => {
                state.bookmarks.push(newBookmark(payload));
            }),

        editBookmark: (id, payload) =>
            set((state) => {
                const bookmark = state.bookmarks.find(
                    (b: Bookmark) => b.id === id,
                );

                if (bookmark) {
                    bookmark.title = payload.title;
                    bookmark.url = payload.url;
                    bookmark.description = payload.description;
                    bookmark.tags = transformTagsToArray(payload.tags);
                    bookmark.visitedAt = new Date();
                }
            }),
        pinBookmark: (id) =>
            set((state) => {
                const bookmark = state.bookmarks.find(
                    (b: Bookmark) => b.id === id,
                );

                if (bookmark) {
                    state.pinnedBookmarks.push(bookmark);
                    state.bookmarks.splice(
                        state.bookmarks.indexOf(bookmark),
                        1,
                    );
                }
            }),
        unpinBookmark: (id) =>
            set((state) => {
                const bookmark = state.pinnedBookmarks.find(
                    (b: Bookmark) => b.id === id,
                );

                if (bookmark) {
                    state.bookmarks.push(bookmark);
                    state.pinnedBookmarks.splice(
                        state.bookmarks.indexOf(bookmark),
                        1,
                    );
                }
            }),
        archiveBookmark: (id) =>
            set((state) => {
                const arrs = [state.bookmarks, state.pinnedBookmarks];

                for (const arr of arrs) {
                    const idx = arr.findIndex((b) => b.id === id);
                    if (idx !== -1) {
                        state.archived.push(arr[idx]);
                        arr.splice(idx, 1);
                    }
                }
            }),
        unarchiveBookmark: (id) =>
            set((state) => {
                const index = state.archived.findIndex(
                    (b: Bookmark) => b.id === id,
                );

                if (index != -1) {
                    state.bookmarks.push(state.archived[index]);
                    state.archived.splice(index, 1);
                }
            }),
        deleteBookmark: (id) =>
            set((state) => {
                state.bookmarks = state.bookmarks.filter(
                    (b: Bookmark) => b.id !== id,
                );
            }),

        incrementVisits: (id) =>
            set((state) => {
                const bookmark = state.bookmarks.find(
                    (b: Bookmark) => b.id === id,
                );

                if (bookmark) {
                    bookmark.visits++;
                    bookmark.visitedAt = new Date();
                }
            }),
    })),
);
