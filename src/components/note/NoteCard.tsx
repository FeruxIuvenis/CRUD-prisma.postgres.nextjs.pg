import { NoteType } from "@/lib/types"
import Link from "next/link"
import { Button } from "../ui/button";
import { Pen, Trash2 } from "lucide-react";

const NoteCard = ({
    id,
    title,
    content,
    createdAt,
    updatedAt
}: NoteType) => {
    // Format date as "16:30, 12 June 2024"
    const formatDate = (date: Date): string => {
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const day = date.getDate();
        const month = date.toLocaleString('en-US', { month: 'long' });
        const year = date.getFullYear();

        return `${hours}:${minutes}, ${day} ${month} ${year}`;
    };

    const handleDelete = async () => {
        // Browser confirmation dialog
        if (!window.confirm("Are you sure you want to delete this note?")) return;

        try {
            const res = await fetch("/api/notes", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }) // Sending ID in body as per your previous pattern
            });

            if (res.ok) {
                window.location.reload(); // Refresh to update the list
            }
        } catch (err) {
            console.error("Delete failed", err);
        } 
    };

    return (
        <div className="flex items-center justify-between p-4 rounded-lg bg-gray-900 w-full transition-colors">
            <div className="w-fit">
                <h1 className="text-2xl font-semibold">{title}</h1>
                <p className="text-gray-400 mt-2">{content}</p>
                <div className="mt-2 text-sm text-gray-600">
                    <span>{formatDate(new Date(createdAt))}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-2">
                <Link href={`/${id}`}>
                    <Button className="bg-gray-600 hover:bg-gray-700" size={"icon-lg"}>
                        <Pen />
                    </Button>
                </Link>
                <Button
                    onClick={handleDelete}
                    className="bg-[#3d2121] hover:bg-[#3e191f]"
                    size={"icon-lg"}
                >
                    <Trash2 />
                </Button>
            </div>
        </div>
    )
}

export default NoteCard