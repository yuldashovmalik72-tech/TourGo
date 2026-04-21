import Link from 'next/link'
import React from 'react'

export default function NotFound() {
    return (
        <div className='flex items-center justify-center min-h-screen w-full flex-col gap-5'>
            <p className='text-[300px] text-primary font-bold leading-none'>404</p>
            <p className='text-[100px] text-primary font-medium leading-none'>Page not found</p>
            <button className='px-8 py-1 rounded-full bg-primary text-extra'><Link  href={"/"}>Home sahifasiga qaytish</Link></button>
        </div>
    )
}
