import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function BookmarkForm({
    initialData = {
        title: "",
        description: "",
        url: "",
    },
    onCancel,
    onSubmit,
}: {
    initialData?: {
        title: string;
        description: string;
        url: string;
    };

    onSubmit: (data: {
        title: string;
        description: string;
        url: string;
    }) => void;

    onCancel: () => void;
}) {
    return (
        <form
            className="space-y-6 [&>div]:space-y-2"
            onSubmit={(e) => {
                e.preventDefault();

                const formData = new FormData(e.currentTarget);

                onSubmit({
                    title: formData.get("title") as string,
                    description: formData.get("description") as string,
                    url: formData.get("url") as string,
                });
            }}
        >
            <div>
                <Label htmlFor="title">Title</Label>
                <Input
                    id="title"
                    name="title"
                    defaultValue={initialData.title}
                />
            </div>

            <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                    id="description"
                    name="description"
                    defaultValue={initialData.description}
                    rows={3}
                />
            </div>

            <div>
                <Label htmlFor="url">Website URL</Label>
                <Input id="url" name="url" defaultValue={initialData.url} />
            </div>
            <div>
                <Label htmlFor="tags">Tags</Label>
                <Input id="tags" name="tags" />
                <p id="description" className="text-sm text-gray-600">
                    Separate tags with commas (e.g. "news, tech, programming")
                </p>
            </div>

            <div className="flex justify-end gap-4">
                <Button variant="outline" onClick={onCancel}>
                    Cancel
                </Button>

                <Button>Save Bookmark</Button>
            </div>
        </form>
    );
}
