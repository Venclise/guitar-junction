import Acessories from '@/sections/Accessories'
import CategorySlider from '@/sections/Categories'
import Hero from '@/sections/Hero'
import Newin from '@/sections/Newin'
import React, { Suspense } from 'react'

export default function page() {
  return (
    <div>
      <Hero />
 <Suspense fallback={<div className="h-[24rem] w-full animate-pulse bg-neutral-100 rounded-md" />}>
        <CategorySlider />
      </Suspense>
      <Newin/>
      <Acessories />
    </div>
  )
}
