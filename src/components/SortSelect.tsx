import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem } from "@/components/ui/select";
import { useBookmarks, type SortBy } from "@/store";
import * as SelectPrimitive from "@radix-ui/react-select";
import { ArrowDownUp } from "lucide-react";

export default function SortSelect() {
    const sortBy = useBookmarks((s) => s.sortBy);
    const setSortBy = useBookmarks((s) => s.setSortBy);

    const options: { value: SortBy; label: string }[] = [
        { value: "recently_created", label: "Recently Created" },
        { value: "recently_visited", label: "Recently Visited" },
        { value: "mostly_visited", label: "Mostly Created" },
    ];

    return (
        <Select value={sortBy} onValueChange={(v: SortBy) => setSortBy(v)}>
            <SelectPrimitive.Trigger asChild>
                <Button variant="outline">
                    <ArrowDownUp />
                    Sort by
                </Button>
            </SelectPrimitive.Trigger>

            <SelectContent align="end" className="w-48">
                {options.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                        {o.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
