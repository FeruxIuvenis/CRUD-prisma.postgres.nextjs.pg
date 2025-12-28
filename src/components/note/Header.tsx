"use client"
import React from 'react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Plus, X } from 'lucide-react'
import Link from 'next/link'

const Header = () => {

    const [searchQuery, setSearchQuery] = React.useState<string>("")

    return (
        <header className='w-full max-w-120 flex items-center space-x-4'>
            <div className='flex bg-gray-800 rounded-lg'>
                <Input value={searchQuery} onChange={(e) => setSearchQuery(e.currentTarget.value)} className='shadow-none' placeholder='Search...' />
                {searchQuery ? <Button variant={"ghost"} onClick={() => setSearchQuery("")}><X /></Button> : <Button variant={"ghost"} disabled><X/></Button>}
            </div>
            <Link href="/new-note">
                <Button className=''><Plus/><span>New note</span></Button>
            </Link>
        </header>
    )
}

export default Header