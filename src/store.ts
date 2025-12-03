import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type { BookmarkFormInputs } from "./components/BookmarkForm";

export interface Bookmark {
    id: string;
    title: string;
    url: string;
    description: string;
    visits: number;
    pinned: boolean;
    tags: string[];
    createdAt: Date;
    visitedAt: Date;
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
        pinned: false,
        createdAt: new Date(),
        visitedAt: new Date(),
    };
}

export const useBookmarks = create<{
    bookmarks: Bookmark[];
    archived: Bookmark[];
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
        bookmarks: [],
        archived: [],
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
                    bookmark.pinned = true;
                }
            }),
        unpinBookmark: (id) =>
            set((state) => {
                const bookmark = state.bookmarks.find(
                    (b: Bookmark) => b.id === id,
                );

                if (bookmark) {
                    bookmark.pinned = false;
                }
            }),
        archiveBookmark: (id) =>
            set((state) => {
                const index = state.bookmarks.findIndex(
                    (b: Bookmark) => b.id === id,
                );

                if (index != -1) {
                    const bookmark = state.bookmarks[index];
                    bookmark.pinned = false;
                    state.bookmarks.splice(index, 1);
                    state.archived.push(bookmark);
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
