import { Search } from "lucide-react";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from "@/components/ui/input-group";
import { useSearchParams } from "wouter";

export function SearchInput() {
    const [search, setSearch] = useSearchParams();

    return (
        <InputGroup>
            <InputGroupAddon>
                <Search />
            </InputGroupAddon>
            <InputGroupInput
                placeholder="Search by title…"
                value={search.get("query") ?? ""}
                onChange={(e) =>
                    setSearch((prev) => {
                        prev.set("query", e.target.value);

                        return prev;
                    })
                }
            />
        </InputGroup>
    );
}
