// lib/types.ts
export type NoteType = {
    id: number;
    title: string;
    content: string;
    createdAt: Date | string;
    updatedAt: Date | string;
}