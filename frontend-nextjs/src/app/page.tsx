import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import Main from '@/components/sections/Main'
import React from 'react'

export default function Home() {
  return (
    <div className='min-h-screen w-full'>
        <Navbar />
        <Hero />
        <hr />
        <Main />
    </div>
  )
}
