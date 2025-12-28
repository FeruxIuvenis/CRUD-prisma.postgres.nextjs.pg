"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Save } from 'lucide-react'
import Link from 'next/link'
import { useParams } from 'next/navigation' // To get the [id]
import { FormEvent, useEffect, useState, useCallback } from 'react'

const NoteIDpage = () => {
    const params = useParams();
    const id = params.id;

    const [title, setTitle] = useState<string>("");
    const [content, setContent] = useState<string>("");
    const [error, setError] = useState<string>("");

    const [refreshSignal, setRefreshSignal] = useState(0);

    const fetchNote = useCallback(async () => {
        try {
            const res = await fetch(`/api/notes/${id}`, {
                method: "GET",
                headers: {
                    "Content-type": "application/json"
                }
            });
            const data = await res.json();
            if (res.ok) {
                setTitle(data.title);
                setContent(data.content);
            }
        } catch (err) {
            setError("Failed to load note");
        }
    }, [id]);

    useEffect(() => {
        if (id) fetchNote();
    }, [id, fetchNote, refreshSignal]);

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("");

        // Debug logs
        console.log("Title:", title);
        console.log("Content:", content);
        console.log("Body being sent:", JSON.stringify({ title, content }));

        try {
            const res = await fetch(`/api/notes/${id}`, {
                method: 'PUT',
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({ title, content }),
            });

            if (res.ok) {
                setRefreshSignal(prev => prev + 1);
                console.log("Note saved and refreshed!");
            } else {
                const errorData = await res.json();
                console.log("Error response:", errorData); // ← See what backend says
                setError("Failed to save note");
            }
        } catch (err) {
            console.error("Catch error:", err);
            setError("An error occurred");
        }
    }

    return (
        <div className="w-full h-full min-h-screen flex flex-col items-center justify-center space-y-8">
            <section className='flex flex-col w-[60%] space-y-4'>
                <Link href="/" className='w-fit'>
                    <Button size={"icon"} variant={"ghost"}>
                        <ArrowLeft />
                    </Button>
                </Link>
                <form onSubmit={onSubmit} className='flex items-center space-x-2'>
                    <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder='Title'
                        className='bg-gray-800 text-xl h-12 font-semibold'
                    />
                    <Button type='submit' className='h-12'>
                        <Save size={24} className='mr-2' />
                        <span className='text-xl'>Save Note</span>
                    </Button>
                </form>
                <Textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Content..."
                    className='bg-gray-800 min-h-75'
                />
            </section>
            {error && <p className="text-red-500">{error}</p>}
        </div>
    )
}

export default NoteIDpage