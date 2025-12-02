import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

export interface Bookmark {
    id: string;
    title: string;
    url: string;
    description: string;
    visits: number;
    pinned: boolean;
    archived: boolean;
    createdAt: Date;
    updatedAt: Date;
}

function newBookmark(
    payload: Pick<Bookmark, "title" | "url" | "description">,
): Bookmark {
    return {
        ...payload,
        id: crypto.randomUUID(),
        visits: 0,
        pinned: false,
        archived: false,
        createdAt: new Date(),
        updatedAt: new Date(),
    };
}

export const useBookmarks = create<{
    bookmarks: Bookmark[];
    addBookmark: (
        payload: Pick<Bookmark, "title" | "url" | "description">,
    ) => void;
    editBookmark: (
        id: string,
        payload: Pick<Bookmark, "title" | "url" | "description">,
    ) => void;
    pinBookmark: (id: string) => void;
    unpinBookmark: (id: string) => void;
    archiveBookmark: (id: string) => void;
    unarchiveBookmark: (id: string) => void;
    deleteBookmark: (id: string) => void;
    incrementVisits: (id: string) => void;
}>()(
    immer((set) => ({
        bookmarks: [],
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
                    bookmark.updatedAt = new Date();
                }
            }),
        pinBookmark: (id) =>
            set((state) => {
                const bookmark = state.bookmarks.find(
                    (b: Bookmark) => b.id === id,
                );

                if (bookmark) {
                    bookmark.pinned = true;
                    bookmark.updatedAt = new Date();
                }
            }),
        unpinBookmark: (id) =>
            set((state) => {
                const bookmark = state.bookmarks.find(
                    (b: Bookmark) => b.id === id,
                );

                if (bookmark) {
                    bookmark.pinned = false;
                    bookmark.updatedAt = new Date();
                }
            }),
        archiveBookmark: (id) =>
            set((state) => {
                const bookmark = state.bookmarks.find(
                    (b: Bookmark) => b.id === id,
                );

                if (bookmark) {
                    bookmark.archived = true;
                    bookmark.pinned = false;
                    bookmark.updatedAt = new Date();
                }
            }),
        unarchiveBookmark: (id) =>
            set((state) => {
                const bookmark = state.bookmarks.find(
                    (b: Bookmark) => b.id === id,
                );

                if (bookmark) {
                    bookmark.archived = false;
                    bookmark.updatedAt = new Date();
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
                }
            }),
    })),
);
