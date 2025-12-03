import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";

export interface BookmarkFormInputs {
    title: string;
    description: string;
    url: string;
    tags: string;
}

export default function BookmarkForm({
    initialData = {
        title: "",
        description: "",
        url: "",
        tags: "",
    },
    onCancel,
    onSubmit,
}: {
    initialData?: BookmarkFormInputs;
    onSubmit: (data: BookmarkFormInputs) => void;
    onCancel: () => void;
}) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<BookmarkFormInputs>();

    return (
        <form
            className="space-y-6 [&>div]:space-y-1"
            onSubmit={(e) => void handleSubmit(onSubmit)(e)}
        >
            <div>
                <Label htmlFor="title">Title</Label>
                <Input
                    id="title"
                    {...register("title", {
                        required: { value: true, message: "title is required" },
                    })}
                    defaultValue={initialData.title}
                    aria-invalid={errors.title ? true : undefined}
                    aria-describedby={errors.title ? "title-error" : undefined}
                />
                {errors.title && (
                    <p
                        id="title-error"
                        className="text-sm font-medium text-red-500"
                    >
                        {errors.title.message}
                    </p>
                )}
            </div>

            <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                    id="description"
                    {...register("description", {
                        required: "title is required",
                        maxLength: {
                            value: 280,
                            message:
                                "description must not exceed 280 characters length",
                        },
                    })}
                    defaultValue={initialData.description}
                    rows={3}
                    aria-invalid={errors.description ? true : undefined}
                    aria-describedby={
                        errors.description ? "description-error" : undefined
                    }
                />
                {errors.description && (
                    <p
                        id="description-error"
                        className="text-sm font-medium text-red-500"
                    >
                        {errors.description.message}
                    </p>
                )}
            </div>

            <div>
                <Label htmlFor="url">Website URL</Label>
                <Input
                    id="url"
                    {...register("url", {
                        required: "url is required",
                        validate(url) {
                            try {
                                new URL(url);
                            } catch {
                                return "url is not valid";
                            }
                            return true;
                        },
                    })}
                    defaultValue={initialData.url}
                    aria-invalid={errors.url ? true : undefined}
                    aria-describedby={errors.url ? "url-error" : undefined}
                />
                {errors.url && (
                    <p
                        id="url-error"
                        className="text-sm font-medium text-red-500"
                    >
                        {errors.url.message}
                    </p>
                )}
            </div>
            <div>
                <Label htmlFor="tags">Tags</Label>
                <Input
                    id="tags"
                    defaultValue={initialData.tags}
                    {...register("tags", { required: "tags are required" })}
                    aria-invalid={errors.tags ? true : undefined}
                    aria-describedby={errors.tags ? "tags-error" : undefined}
                />
                {errors.tags && (
                    <p
                        id="tags-error"
                        className="text-sm font-medium text-red-500"
                    >
                        {errors.tags.message}
                    </p>
                )}
                <p id="description" className="text-sm text-gray-600">
                    Separate tags with commas (e.g. "news, tech, programming")
                </p>
            </div>

            <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={onCancel}>
                    Cancel
                </Button>

                <Button>Save Bookmark</Button>
            </div>
        </form>
    );
}
