import { useMemo } from "react";
import { useSearchParams } from "wouter";

export default function useBookmarkParams() {
    const [search] = useSearchParams();

    const params = useMemo(
        () => ({
            query: search.get("query"),
            tags: search.getAll("tags"),
        }),
        [search],
    );

    return params;
}
