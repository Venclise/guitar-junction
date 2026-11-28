"use client";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Spinner } from "./ui/spinner";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { categories } from "@/lib/constants";

export default function SearchInput({ isSolid }: { isSolid: boolean }) {
  const router = useRouter();
  const [results, setResults] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const desktopWrapperRef = useRef<HTMLDivElement>(null);
  const desktopInputRef = useRef<HTMLInputElement>(null);

  // Debounced product search
  useEffect(() => {
    if (search.trim().length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `/api/products?search=${encodeURIComponent(search.trim())}`,
          { signal: controller.signal }
        );
        const data = await res.json();
        setResults(Array.isArray(data) ? data : []);
      } catch (err: any) {
        if (err.name !== "AbortError") {
          setResults([]);
        }
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search]);

  // Close desktop dropdown when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        desktopWrapperRef.current &&
        !desktopWrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        desktopInputRef.current?.blur();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleDesktopSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;
    setIsOpen(false);
    router.push(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <div>
     
      <div ref={desktopWrapperRef} className="hidden lg:block relative w-80 xl:w-[26rem]">
        <form
          onSubmit={handleDesktopSubmit}
          className={`flex items-center rounded-full border transition-all duration-200 overflow-hidden ${
            isSolid
              ? isOpen
                ? "border-blue-600 bg-white shadow-sm"
                : "border-neutral-300 bg-neutral-50 hover:border-neutral-400"
              : isOpen
              ? "border-white bg-white text-black shadow-md"
              : "border-white/50 bg-black/25 backdrop-blur-md text-white hover:border-white/80"
          }`}
        >
      
       
            <span className="pl-4 pr-1 text-neutral-500 flex items-center">
              <Search className="w-4 h-4" />
            </span>
     

          <input
            ref={desktopInputRef}
            type="text"
            value={search}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setSearch(e.target.value);
              if (!isOpen) setIsOpen(true);
            }}
            placeholder="Search guitars, amps, strings..."
            className={`w-full py-2 text-sm bg-transparent outline-none ${
              isOpen ? "pl-2" : "pl-4"
            } pr-2 ${
              isSolid || isOpen
                ? "text-black placeholder:text-neutral-500"
                : "text-white placeholder:text-white/75"
            }`}
          />

          {search.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setResults([]);
                desktopInputRef.current?.focus();
              }}
              aria-label="Clear search"
              className={`p-1.5 rounded-full mr-1 cursor-pointer transition-colors ${
                isSolid || isOpen
                  ? "text-neutral-500 hover:bg-neutral-200/70"
                  : "text-white/80 hover:bg-white/15"
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          )}


        </form>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white text-black rounded-2xl shadow-xl border border-neutral-200 py-2 z-50 overflow-hidden">
            {loading ? (
              <div className="py-6 flex items-center justify-center">
                <Spinner />
              </div>
            ) : results.length > 0 ? (
              <div className="flex flex-col max-h-80 overflow-y-auto">
                <span className="px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Products
                </span>
                {results.map((item) => (
                  <button
                    key={item._id}
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      router.push(`/products/item/${item._id}`);
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm flex items-center gap-3 hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    <Search className="w-4 h-4 text-neutral-400 shrink-0" />
                    <span className="truncate font-medium">{item.title}</span>
                  </button>
                ))}
              </div>
            ) : search.trim().length >= 2 ? (
              <div className="px-4 py-6 text-center text-sm text-neutral-500">
                No products found for &ldquo;{search}&rdquo;
              </div>
            ) : (
              <div className="flex flex-col">
                <span className="px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Quick Search
                </span>
                {categories.map((item) => (
                  <Link
                    key={item.title}
                    href={`/products/${item.Catslug}`}
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2.5 text-sm flex items-center gap-3 hover:bg-neutral-100 transition-colors"
                  >
                    <Search className="w-4 h-4 text-neutral-400 shrink-0" />
                    <span>{item.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ================= MOBILE / SMALL DEVICES: EXISTING TOP SHEET ================= */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger >
            <button
              type="button"
              className={`group flex items-center gap-2.5 px-3 py-1.5 rounded-full border transition-all duration-300 cursor-pointer ${
                isSolid
                  ? "border-gray-800 text-gray-900 hover:bg-gray-100"
                  : "border-white/80 text-white hover:bg-white/10"
              }`}
            >
              <Search className="w-4 h-4 stroke-[2.25]" />
              <span className="text-xs uppercase font-medium tracking-wider">
                Search
              </span>
            </button>
          </SheetTrigger>

          <SheetContent side="top" className="h-[80vh] p-6 sm:p-10 z-[100]">
            <SheetTitle className="sr-only">Search products</SheetTitle>

            <div className="flex items-center gap-4 border-b border-neutral-200 pb-3">
              <Search strokeWidth={1.5} className="w-5 h-5" />
              <input
                type="text"
                placeholder="Search here"
                value={search}
                className="w-full font-bold placeholder:text-gray-800 text-2xl border-0 outline-0"
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex flex-col h-full">
              {results.length > 0 ? (
                <div className="bg-white flex flex-col items-start justify-start w-full mt-8 z-50">
                  <span className="text-sm font-semibold text-[#000]">
                    Related Searches
                  </span>
                  {results.map((item) => (
                    <div
                      key={item._id}
                      className="p-2 w-full hover:bg-gray-50 rounded-md hover:text-black"
                      onClick={() => {
                        router.push(`/products/item/${item._id}`);
                      }}
                    >
                      <SheetClose className="w-full text-left flex items-center gap-2 cursor-pointer">
                        <Search className="w-4 h-4" />
                        {item.title}
                      </SheetClose>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className={`${
                    search.length ? "hidden" : "flex"
                  } bg-white flex-col items-start justify-start w-full mt-8 z-50`}
                >
                  <span className="text-md font-semibold p-2 text-black">
                    Quick Search
                  </span>
                  {categories.map((item) => (
                    <Link
                      href={`/products/${item.Catslug}`}
                      key={item.title}
                      className="p-2 w-full hover:bg-gray-50 rounded-md hover:text-black"
                    >
                      <SheetClose className="w-full text-left flex items-center gap-2 cursor-pointer">
                        <Search className="w-4 h-4" />
                        <span className="text-sm">{item.title}</span>
                      </SheetClose>
                    </Link>
                  ))}
                </div>
              )}

              {loading && (
                <div className="w-full flex items-center mt-4">
                  <Spinner />
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}