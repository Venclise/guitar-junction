"use client";

import { useRef, useState } from "react";
import { A11y, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import { categories, categoriesSlider } from "@/lib/constants";
import AnimatedText from "@/lib/Herotitle";

export default function CategorySlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const syncSwiperState = (swiper: SwiperType) => {
    setActiveIndex(swiper.activeIndex);
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <section className="p-1 w-full" id="categories">
      <AnimatedText animate="bottomToTop">
        <h2 className=" text-2xl p-5  lg:text-5xl lg:py-10 lg:px-5 font-semibold max-w-xs lg:max-w-sm">
          Shop by categories.
        </h2>
      </AnimatedText>


      <div className="relative w-full">
        <Swiper
          modules={[A11y, Pagination]}
          spaceBetween={5}
          speed={600}
          breakpoints={{
            0: { slidesPerView: 1.7 },
            640: { slidesPerView: 2.7 },
            1024: { slidesPerView: 3.7 },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            syncSwiperState(swiper);
          }}
          onSlideChange={syncSwiperState}
        >
          {categoriesSlider.map((category) => (
            <SwiperSlide key={category.id}>
              <Link
                href={`/products/${category.parentSlug}/${category.catslug}`}
                style={{ backgroundColor: category.bgColor }}
                className="flex flex-col items-center justify-between gap-4 h-[22rem] md:h-[24rem] group rounded-md overflow-hidden p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex flex-col items-center justify-center text-center gap-2 pt-2">
                  <h2
                    style={{ color: category.accentColor }}
                    className="font-semibold text-3xl max-w-lg transition-transform duration-300 group-hover:scale-[1.02]"
                  >
                    {category.title}
                  </h2>
                </div>

                <div className="relative h-[50rem] sm:h-[50rem] w-[150%] -mx-6 flex-1 min-h-0">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="group-hover:scale-105 transition-transform duration-300 object-contain rotate-15"
                  />
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex px-5 justify-between items-center w-full pointer-events-none absolute top-1/2 -translate-y-1/2 left-0 z-20">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={isBeginning}
            aria-label="Previous category"
            className="pointer-events-auto h-12 w-12 rounded-full border border-neutral-200 bg-neutral-100/90 backdrop-blur-sm flex items-center justify-center hover:bg-neutral-200 disabled:opacity-40 disabled:pointer-events-none transition-all shadow-sm"
          >
            <ChevronLeft size={24} className="text-neutral-800" />
          </button>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            disabled={isEnd}
            aria-label="Next category"
            className="pointer-events-auto h-12 w-12 rounded-full border border-neutral-200 bg-neutral-100/90 backdrop-blur-sm flex items-center justify-center hover:bg-neutral-200 disabled:opacity-40 disabled:pointer-events-none transition-all shadow-sm"
          >
            <ChevronRight size={24} className="text-neutral-800" />
          </button>
        </div>
      </div>
    </section>
  );
}