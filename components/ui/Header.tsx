"use client";

import { useEffect, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 transition-all duration-500",
        scrolled 
          ? "bg-white/80 backdrop-blur-md text-foreground shadow-sm" 
          : "bg-transparent text-white"
      )}
    >
      <div className="font-serif text-2xl tracking-widest uppercase cursor-pointer">
        Sayohatchi
      </div>
      <nav className="hidden md:flex gap-8 font-sans text-sm tracking-widest uppercase">
        <a href="#destinations" className="hover:text-accent transition-colors">Destinations</a>
        <a href="#packages" className="hover:text-accent transition-colors">Packages</a>
        <a href="#booking" className="hover:text-accent transition-colors">Reserve</a>
      </nav>
      <button className={cn(
        "px-6 py-2 rounded-full border text-sm uppercase tracking-widest transition-colors",
        scrolled
          ? "border-foreground hover:bg-foreground hover:text-white"
          : "border-white hover:bg-white hover:text-foreground"
      )}>
        Book Now
      </button>
    </header>
  );
}
