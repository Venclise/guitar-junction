"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/lib/constants";

import SideBar from "@/components/SideBar";
import SearchInput from "../SearchInput";


export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;
  if (pathname?.startsWith("/dashboard")) return null;

  const isSolid = !isHome || scrolled;

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-colors duration-300">
      
      <nav
        className={`w-full p-5 flex items-center justify-between transition-all duration-300 ${
          isSolid
            ? "bg-white text-black border-b border-gray-100"
            : "bg-gradient-to-b from-black/70 via-black/30 to-transparent text-white"
        }`}
      >
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="lg:hidden flex items-center">
              <SideBar />
            </div>
            <Link href="/" className="text-xl font-bold text-orange-400">
              Guitar Junction
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            {categories.map(({ id, title, Catslug, subcategories }) => (
              <div key={id} className="group relative py-1">
                <Link
                  href={`/products/${Catslug}`}
                  className="text-sm font-normal hover:opacity-80"
                >
                  {title}
                </Link>

                {subcategories?.length > 0 && (
                  <div className="hidden group-hover:flex flex-col gap-3 absolute top-full left-0 pt-2 w-48 z-50">
                    <div className="bg-white shadow-lg border border-neutral-100 rounded-md p-4 flex flex-col gap-3">
                      {subcategories.map((sub) => (
                        <Link
                          key={sub.id}
                          href={`/products/${Catslug}/${sub.slug}`}
                          className="text-sm font-normal text-black hover:underline"
                        >
                          {sub.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center lg:gap-5 gap-3">
          <SearchInput isSolid={isSolid} />
        </div>
      </nav>
    </header>
  );
}