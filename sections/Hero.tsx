import { Button } from '@/components/ui/button'
import AnimatedText from '@/lib/Herotitle'
import { ChevronRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Hero() {
  return (
    <section className="w-full h-screen bg-white" id="hero">
      <div className="relative w-full max-w-7xl mx-auto h-full bg-gradient-to-r from-[#2D1303] via-[#1c0b01] to-[#0a0401] overflow-hidden flex flex-col md:flex-row items-center justify-between">
        
    
        <div className="relative w-full md:w-[55%] h-1/2 md:h-full">

          <Image
            src="/guitar.jpg"
            alt="Acoustic Guitars Collection"
            fill
            priority
            className="object-cover object-left"
          />
          <div className="hidden md:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#120701] to-transparent" />
        </div>
  

        <div className="relative z-10 w-full md:w-[45%] h-1/2 md:h-full flex flex-col justify-center items-start px-6 sm:px-10 lg:px-12 py-6">
         

        <AnimatedText animate='bottomToTop'>
          <h1 className="font-semibold text-5xl  lg:text-6xl text-white leading-[1.15] tracking-tight mb-6 sm:mb-8">
            The Best <br />
            Collection of <br />
             Guitars
          </h1>

<div className='flex items-center gap-5'>

       <Link href="/products/guitars">
        <Button className="bg-orange-400 my-2 lg:m-2 text-white p-5 rounded-full hover:bg-neutral-200 cursor-pointer">SHOP GUITARS</Button>
        </Link> 

        <Link href="/products">
        <Button variant="link" className=" my-2 lg:m-2 cursor-pointer text-[#f5f5f5] hover:text-neutral-300 underline">SHOP ALL <ChevronRight /></Button>
        </Link>
</div>
      </AnimatedText>
        </div>


      </div>
    </section>
  )
}