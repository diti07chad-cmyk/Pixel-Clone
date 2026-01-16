import React, { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

const Navbar = () => {
   const [scrolled, setScrolled] = useState(false);
   const [location] = useLocation();

   useEffect(() => {
      const handleScroll = () => setScrolled(window.scrollY > 50);
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
   }, []);

   const isHome = location === "/";

   return (
      <nav
         className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"}`}
      >
         <div className="container mx-auto px-6 flex items-center justify-between">
            <Link href="/">
               <div className={`text-3xl font-serif font-bold tracking-widest cursor-pointer z-20 transition-colors ${scrolled ? "text-gray-900" : "text-gray-900 mix-blend-difference"}`}>
                  Divine Guidance
               </div>
            </Link>

            <div className={`hidden md:flex items-center gap-10 font-medium text-sm tracking-[0.15em] uppercase z-20 transition-colors ${scrolled ? "text-gray-900" : "text-gray-900 mix-blend-difference"}`}>
               <Link href="/">
                  <a className={`hover:text-primary transition-colors ${location === "/" ? "text-primary" : ""}`}>
                     Home
                  </a>
               </Link>
               <a href="#" className="hover:text-primary transition-colors">
                  Pages
               </a>
               <a href="#" className="hover:text-primary transition-colors">
                  Blog
               </a>
               <Link href="/shop">
                  <a className={`hover:text-primary transition-colors ${location === "/shop" ? "text-primary" : ""}`}>
                     Shop
                  </a>
               </Link>
               <a href="#" className="hover:text-primary transition-colors">
                  Contact
               </a>
            </div>

            <Button
               variant="outline"
               className={`hidden md:flex rounded-full px-8 py-6 border-primary text-primary hover:bg-primary hover:text-white transition-all text-xs tracking-widest font-bold z-20 uppercase bg-transparent`}
            >
               Book Now
            </Button>
         </div>
      </nav>
   );
};

export default Navbar;
