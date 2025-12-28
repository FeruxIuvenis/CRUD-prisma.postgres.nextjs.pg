"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Plus } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FormEvent, useState } from 'react'

const NewNotePage = () => {

    const router = useRouter();
    const [title, setTitle] = useState<string>("")
    const [content, setContent] = useState<string>("")
    const [error, setError] = useState<string>("")

    const onSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError("")

        try {
            const reqBody = { title, content };

            const res = await fetch("/api/notes", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(reqBody)
            });


            if (res.ok) {
                router.push("/")
                router.refresh()
            } else {
                const data = await res.json();
                setError("Something went wrong. Error message: " + data.error)
                console.error(data.error)
            }
        } catch (err) {
            setError("Something horribly wrong. More details: " + err.message)
            console.error(err)
        }
    }

    return (
        <div className="w-full h-full min-h-screen flex flex-col items-center justify-center space-y-8">
            <section className='flex flex-col w-[60%] space-y-4'>
                <Link href="/" className='w-fit'>
                    <Button size={"icon-lg"} variant={"ghost"}>
                        <ArrowLeft/>
                    </Button>
                </Link>
                <form onSubmit={(e) => onSubmit(e)} className='flex items-center space-x-2'>
                    <Input value={title} onChange={(e) => setTitle(e.currentTarget.value)} placeholder='Title' className='bg-gray-800 text-xl h-12 font-semibold' />
                    <Button type='submit' className='h-12'>
                        <Plus size={24} className='text-4xl' />
                        <span className='text-xl'>
                            Save Note
                        </span>
                    </Button>
                </form>
                <Textarea value={content} onChange={(e) => setContent(e.currentTarget.value)} placeholder="Content..." className='bg-gray-800 min-h-45' />
            </section>
            {error}
        </div>
    )
}



export default NewNotePage