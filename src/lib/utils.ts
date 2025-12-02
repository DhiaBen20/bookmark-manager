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
