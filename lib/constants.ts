export interface SubCategory {
  id: number;
  title: string;
  slug: string;
}

export interface Category {
  id: number;
  title: string;
  Catslug: string;
  img: string;
  bgColor: string;
  accentColor: string;
  pillClass: string;
  isDark?: boolean;
  subcategories: SubCategory[];
}

export const categories: Category[] = [
  {
    id: 1,
    title: "Guitars",
    Catslug: "guitars",
    img: "/acoustic-guitar.jpg",
    bgColor: "#978874",
    accentColor: "#ffffff",
    pillClass: "bg-white/10 border-white/20 text-white/90",
    subcategories: [
      { id: 101, title: "Acoustic Guitars", slug: "acoustic-guitars" },
      { id: 102, title: "Electric Guitars", slug: "electric-guitars" },
      { id: 103, title: "Bass Guitars", slug: "bass-guitars" },
      { id: 104, title: "Classical Guitars", slug: "classical-guitars" },
      { id: 105, title: "Electro-Acoustic", slug: "electro-acoustic" },
    ],
  },


{
    id: 6,
    title: "Accessories",
    Catslug: "accessories",
    img: "/accessories.webp",
    bgColor: "#EAECEF",
    accentColor: "#181818",
    pillClass: "bg-white border-neutral-300 text-neutral-800",
    subcategories: [
      { id: 601, title: "Guitar Strings", slug: "guitar-strings" },
      { id: 602, title: "Picks & Capos", slug: "picks-capos" },
      { id: 603, title: "Straps & Stands", slug: "straps-stands" },
      { id: 604, title: "Gig Bags & Cases", slug: "gig-bags-cases" },
      { id: 605, title: "Cables & Tuners", slug: "cables-tuners" },
      { id: 606, title: "Care & Maintenance", slug: "care-maintenance" },
    ],
  },
];







export const categoriesSlider = [
  {
    id: 1,
    parentSlug: 'guitars',
    title: "Acoustic Guitars",
    catslug: "acoustic-guitars",
    image: "/acoustic-trans.png",
    bgColor: "#978874",
    accentColor: "#ffffff",
    pillClass: "bg-white/10 border-white/20 text-white/90",
    isDark: true,
  },
  {
    id: 2,
    parentSlug: 'guitars',
    title: "Electric Guitars",
    catslug: "electric-guitars",
    image: "/electric-png.png",
    bgColor: "#181818",
    accentColor: "#ffffff",
    pillClass: "bg-white/10 border-white/15 text-neutral-200",
    isDark: true,
  },
  {
    id: 3,
    parentSlug: 'guitars',
    title: "Classical Guitars",
    catslug: "classical-guitars",
    image: "/classical-png.webp",
    bgColor: "#2B130B",
    accentColor: "#ffffff",
    pillClass: "bg-white/10 border-amber-200/20 text-amber-50",
    isDark: true,
  },
  {
    id: 4,
    parentSlug: 'guitars',
    title: "Bass Guitars",
    catslug: "bass-guitars",
    image: "/bass.webp",
    bgColor: "#6C7073",
    accentColor: "#ffffff",
    pillClass: "bg-black/20 border-white/25 text-white",
    isDark: true,
  },
  {
    id: 5,
    title: "Accessories",
    catslug: "accessories",
    image: "/accessories.webp",
    bgColor: "#EAECEF",
    accentColor: "#181818",
    pillClass: "bg-white border-neutral-300 text-neutral-800",
    isDark: false,
  },
];