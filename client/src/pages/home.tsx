import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
   Star,
   Moon,
   Sun,
   ArrowRight,
   Sparkles,
   Mail,
   Facebook,
   Instagram,
   Twitter,
   MoveRight,
   ChevronRight,
   Play,
} from "lucide-react";
import { Link } from "wouter";

// Assets
import heroBg from "@assets/generated_images/top_down_mystic_table_with_hand_holding_card.png";
import fortuneTeller from "@assets/generated_images/portrait_of_a_mystic_woman_with_crystal_ball.png";
import tarotFan from "@assets/generated_images/fan_of_vintage_tarot_cards.png";
import zodiacBg from "@assets/generated_images/gold_zodiac_wheel_on_textured_paper.png";
import crystals from "@assets/generated_images/collection_of_healing_crystals.png";
import forestPath from "@assets/generated_images/green_forest_path_with_mystic_light.png";
import crystalGrid from "@assets/generated_images/crystals_on_geometry_grid_cloth.png";
import handsShuffling from "@assets/generated_images/close_up_hands_shuffling_tarot_cards.png";
import zodiacChart from "@assets/generated_images/zodiac_chart_and_candle.png";
import sageBundle from "@assets/generated_images/sage_bundle_and_crystals.png";
import blackCrystal from "@assets/generated_images/black_tourmaline_crystal_isolated.png";
import blueCrystalHands from "@assets/generated_images/hands_holding_blue_crystal_top_down.png";
import sunburst from "@assets/generated_images/faint_sunburst_line_art.png";
import lineArtTarot from "@assets/generated_images/fan_of_beige_tarot_cards_with_geometric_charts.png";
import fullMoon from "@assets/generated_images/detailed_full_moon_isolated.png";
import zodiacWheelBg from "@assets/generated_images/vintage_astrology_wheel_on_parchment_paper.png";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
   Accordion,
   AccordionContent,
   AccordionItem,
   AccordionTrigger,
} from "@/components/ui/accordion";

const Navbar = () => {
   const [scrolled, setScrolled] = useState(false);

   useEffect(() => {
      const handleScroll = () => setScrolled(window.scrollY > 50);
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
   }, []);

   return (
      <nav
         className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-2"}`}
      >
         <div className="container mx-auto px-6 flex items-center justify-between">
            <div className="text-3xl font-serif font-bold tracking-widest text-primary-foreground mix-blend-difference z-20">
               Divine Guidance
            </div>

            <div className="hidden md:flex items-center gap-10 font-medium text-sm tracking-[0.15em] uppercase text-primary-foreground mix-blend-difference z-20">
               <a href="#" className="hover:text-primary transition-colors">
                  Home
               </a>
               <a href="#" className="hover:text-primary transition-colors">
                  Pages
               </a>
               <a href="#" className="hover:text-primary transition-colors">
                  Blog
               </a>
               <a href="#" className="hover:text-primary transition-colors">
                  Shop
               </a>
               <a href="#" className="hover:text-primary transition-colors">
                  Contact
               </a>
            </div>

            <Button
               variant="outline"
               className="hidden md:flex rounded-full px-8 py-6 border-primary text-primary hover:bg-primary hover:text-white transition-all text-xs tracking-widest font-bold z-20 uppercase bg-transparent"
            >
               Book Now
            </Button>
         </div>
      </nav>
   );
};

const Hero = () => {
   return (
      <section className="relative h-screen overflow-hidden bg-[#F9F7F2]">
         {/* Background Image - Full Cover but positioned to match screenshot */}
         <div
            className="absolute inset-0 bg-cover bg-center z-0"
            style={{ backgroundImage: `url(${heroBg})` }}
         />
         <div className="absolute inset-0 bg-white/20 z-0 mix-blend-soft-light" />

         <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-center">
            <motion.div
               initial={{ opacity: 0, x: -30 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 1 }}
               className="max-w-2xl mt-20"
            >
               <div className="flex items-center gap-4 text-primary font-bold tracking-[0.2em] text-xs mb-8 uppercase">
                  <span className="h-[1px] w-12 bg-primary"></span>
                  <span>Astrology Revealed</span>
               </div>

               <h1 className="text-7xl md:text-9xl font-serif leading-[0.9] mb-10 text-foreground">
                  Discover <br />
                  <span className="font-[Playfair_Display] italic font-normal text-8xl md:text-[10rem] ml-16 text-foreground/90 block -mt-4">
                     Future
                  </span>
               </h1>

               <p className="text-black leading-loose mb-12 max-w-md text-md tracking-wide">
                  Unveil the secrets of the cosmos and find your path through
                  the stars. Ancient wisdom for modern guidance.
               </p>

               <Button
                  size="lg"
                  className="rounded-none bg-[#1a1a1a] hover:bg-[#333] text-white px-10 py-7 tracking-[0.2em] text-xs font-bold uppercase transition-all duration-300"
               >
                  Get Started <ArrowRight className="ml-3 w-4 h-4" />
               </Button>
            </motion.div>
         </div>

         {/* Decorative overlaid circle */}
         <div className="absolute top-1/2 right-20 -translate-y-1/2 w-[600px] h-[600px] border-[1px] border-white/40 rounded-full pointer-events-none hidden lg:block" />
         <div className="absolute top-1/2 right-20 -translate-y-1/2 w-[450px] h-[450px] border-[1px] border-white/30 rounded-full pointer-events-none hidden lg:block" />
      </section>
   );
};

const ServicesIntro = () => {
   return (
      <section className="py-18 bg-white relative">
         <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-12 gap-12 items-center">
               {/* Left Circular Badge */}
               <div className="md:col-span-3 flex justify-center md:justify-end">
                  <div className="relative w-40 h-40 rounded-full border border-gray-200 flex items-center justify-center p-2">
                     <div className="absolute top-0 right-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <Star
                           className="w-4 h-4 text-primary"
                           fill="currentColor"
                        />
                     </div>
                     <div className="text-center">
                        <span className="block text-4xl font-serif font-bold text-foreground">
                           5<span className="text-lg align-top">+</span>
                        </span>
                        <span className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1 block">
                           Years Exp.
                        </span>
                     </div>
                     <img
                        src={handsShuffling}
                        className="absolute inset-0 w-full h-full object-cover rounded-full opacity-10 mix-blend-multiply"
                     />
                  </div>
               </div>

               {/* Center Text */}
               <div className="md:col-span-6 text-center">
                  <h2 className="text-4xl md:text-5xl font-serif leading-tight">
                     Expert Fortune Telling <br />
                     <span className="italic text-primary font-[Playfair_Display]">
                        Restore Balance
                     </span>{" "}
                     <br />& Well Being By Priyanka Choudhary
                  </h2>
                  <div className="mt-6 flex justify-center">
                     <div className="w-12 h-8 relative">
                        {/* Kiss mark simplified */}
                        <svg
                           viewBox="0 0 100 60"
                           className="w-full h-full text-destructive/40 fill-current"
                        >
                           <path d="M10,30 Q30,10 50,30 Q70,50 90,30 Q70,60 50,40 Q30,60 10,30" />
                        </svg>
                     </div>
                  </div>
               </div>

               {/* Right Description */}
               <div className="md:col-span-3">
                  <p className="text-sm text-gray-700 leading-relaxed">
                     We guide you through the mystical journey of life, offering
                     clarity and peace through ancient practices.
                  </p>
                  {/* <div className="mt-4 text-2xl font-serif italic text-primary">
                     50$
                  </div> */}
               </div>
            </div>
         </div>
      </section>
   );
};

const FeatureSection = () => {
   return (
      <section className="py-4 bg-[#FCFBF9] overflow-hidden relative">
         <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20 pointer-events-none -translate-x-1/4">
            <img
               src={sunburst}
               className="w-full h-full object-contain mix-blend-multiply"
            />
         </div>

         <div className="container mx-auto px-6 relative z-10">
            <div className="grid md:grid-cols-2 gap-20 items-center">
               {/* Text Content */}
               <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="relative z-10 pl-8"
               >
                  <h3 className="font-serif italic text-lg text-muted-foreground mb-4">
                     Tarot Reading
                  </h3>

                  <h2 className="text-6xl md:text-7xl font-serif leading-[1.1] mb-8 text-[#1a1a1a]">
                     Sparkling Guided <br />
                     By the Stars
                  </h2>

                  <p className="text-muted-foreground leading-loose text-sm mb-12 max-w-md tracking-wide">
                     Discover solutions to dilemmas, gain perspective on life
                     transitions, and harness the power of ancient wisdom to
                     shape your future. I interpret the unique positions of the
                     planets at the moment of your birth to uncover your innate
                     strengths.
                  </p>

                  <Button
                     variant="outline"
                     className="rounded-none border-dashed border border-gray-400 text-gray-800 px-10 py-6 h-auto tracking-widest text-xs font-bold uppercase hover:bg-transparent hover:border-gray-800 transition-all bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.05)] hover:translate-y-[2px]"
                  >
                     Start Now
                  </Button>
               </motion.div>

               {/* Image Composition */}
               <div className="relative">
                  {/* Main Image */}
                  <div className="relative z-0">
                     <img
                        src={fortuneTeller}
                        alt="Fortune Teller"
                        className="w-full h-[600px] object-cover grayscale-[10%]"
                     />
                  </div>

                  {/* Testimonial Box */}
                  <div className="absolute bottom-16 -left-20 bg-white p-10 max-w-sm border-2 border-dashed border-gray-200 z-10 hidden md:block shadow-sm">
                     <p className="text-muted-foreground leading-relaxed mb-6 font-serif text-center text-lg italic">
                        "My tarot reading was incredibly accurate and gave me
                        the guidance I needed."
                     </p>
                     <div className="text-center">
                        <h4 className="font-serif text-xl mb-1 text-[#1a1a1a]">
                           Michael Anderson
                        </h4>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest">
                           Unknown
                        </p>

                        <div className="flex justify-center gap-2 mt-4">
                           <div className="w-1.5 h-1.5 rounded-full bg-gray-200"></div>
                           <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                        </div>
                     </div>
                  </div>

                  {/* Floating 56+ Insights */}
                  <div className="absolute -top-10 -right-10 z-10 hidden md:block text-center bg-white/80 backdrop-blur-sm p-6 rounded-full shadow-sm">
                     <div className="text-5xl font-serif text-[#1a1a1a]">
                        56+
                     </div>
                     <div className="text-xs font-serif text-muted-foreground mt-1">
                        Mystical Insights
                     </div>
                  </div>

                  {/* Floating Black Crystal */}
                  <div className="absolute top-32 -right-16 w-32 h-32 hidden md:block animate-float">
                     <img
                        src={blackCrystal}
                        className="w-full h-full object-contain drop-shadow-xl"
                     />
                  </div>

                  {/* Bottom Right Arched Image */}
                  <div className="absolute -bottom-10 -right-10 w-48 h-64 overflow-hidden rounded-t-full border-4 border-white shadow-xl hidden md:block bg-gray-100">
                     <img
                        src={blueCrystalHands}
                        className="w-full h-full object-cover"
                     />
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

const TarotFanSection = () => {
   return (
      <section className="py-20 relative flex flex-col items-center justify-center text-center overflow-hidden bg-white">
         {/* Giant Watermark Text */}
         <h2 className="text-[12rem] md:text-[18rem] leading-none font-serif text-[#F2EFE9] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none z-0 select-none tracking-tight">
            Card Reading
         </h2>

         <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
            <div className="relative mb-6">
               {/* Tarot Fan - using the geometric line art style */}
               <img
                  src={lineArtTarot}
                  alt="Tarot Cards"
                  className="mx-auto w-full max-w-3xl mix-blend-multiply opacity-90"
               />

               {/* Moon Overlay - Centered at the bottom */}
               <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-48 h-48 md:w-56 md:h-56 rounded-full shadow-2xl overflow-hidden bg-black">
                  <img
                     src={fullMoon}
                     alt="Full Moon"
                     className="w-full h-full object-cover scale-110"
                  />
               </div>
            </div>

            {/* Extra spacing for the moon which hangs below the cards */}
            <div className="h-12 w-full"></div>

            <p className="max-w-xl mx-auto text-2xl font-serif text-[#1a1a1a] tracking-wide leading-relaxed mt-4">
               Your stars are not just in the sky, they are within you <br />{" "}
               waiting to guide your journey.
            </p>
         </div>
      </section>
   );
};

const ParallaxSection = () => {
   const { scrollY } = useScroll();
   const y = useTransform(scrollY, [1000, 3000], [0, -200]);

   return (
      <section className="relative h-[80vh] overflow-hidden">
         {/* Background Image – extra height for parallax */}
         <motion.div
            style={{
               y,
               backgroundImage: `url(${zodiacWheelBg})`,
            }}
            className="absolute top-24 left-0 w-full h-[120%] bg-cover bg-center bg-no-repeat z-0"
         />

         {/* Overlay */}
         <div className="absolute inset-0 bg-black/40 z-0" />

         {/* Content */}
         <div className="container mx-auto px-6 relative z-10 text-white h-full flex flex-col justify-center">
            <h2 className="text-6xl md:text-8xl font-serif mb-8 max-w-4xl leading-tight">
               Navigate Your <br />
               <span className="italic font-light">Destiny</span>
            </h2>

            <div className="flex gap-4 text-xs font-bold tracking-widest uppercase mt-12">
               <span className="px-6 py-3 border border-white/30 backdrop-blur-sm">
                  Horoscope
               </span>
               <span className="px-6 py-3 border border-white/30 backdrop-blur-sm">
                  Constellations
               </span>
               <span className="px-6 py-3 border border-white/30 backdrop-blur-sm">
                  Planets
               </span>
            </div>
         </div>
      </section>
   );
};

const ContactSection = () => {
   return (
      <section className="py-24 bg-white">
         <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-20">
               {/* Left Form Card */}
               <div className="bg-[#F9F7F2] p-12 relative">
                  {/* Decorative small image pinned */}
                  {/* <div className="absolute -top-6 -left-6 w-24 h-32 bg-white p-2 shadow-sm rotate-[-6deg] z-10">
                     <img
                        src={zodiacChart}
                        className="w-full h-full object-cover grayscale"
                     />
                  </div> */}

                  <h3 className=" text-md font-bold tracking-[0.2em] text-gray-900 mb-6 uppercase">
                     Subscription
                  </h3>
                  <h2 className="text-4xl font-serif mb-2">
                     Let's Stay in Touch
                  </h2>
                  <p className="text-xs text-muted-foreground mb-10">
                     Subscribe to get the latest cosmic updates.
                  </p>

                  <form className="space-y-8">
                     <Input
                        placeholder="Your Name"
                        className="border-0 border-b border-gray-300 rounded-none px-0 py-2 focus-visible:ring-0 focus-visible:border-primary bg-transparent text-sm placeholder:text-gray-400 font-serif italic"
                     />
                     <Input
                        placeholder="Your Email"
                        type="email"
                        className="border-0 border-b border-gray-300 rounded-none px-0 py-2 focus-visible:ring-0 focus-visible:border-primary bg-transparent text-sm placeholder:text-gray-400 font-serif italic"
                     />

                     <Button className="w-full bg-transparent border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white mt-8 rounded-none h-12 text-xs tracking-[0.2em] font-bold uppercase transition-all">
                        Subscribe
                     </Button>
                  </form>
               </div>

               {/* Right Horoscope List */}
               <div className="pt-4">
                  <div className="flex justify-between items-end mb-12">
                     <h2 className="text-4xl font-serif leading-tight">
                        Discover your Destiny <br /> with{" "}
                        <span className="italic text-muted-foreground">
                           Horoscope
                        </span>
                     </h2>
                     <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-100">
                        <img
                           src={zodiacBg}
                           className="w-full h-full object-cover"
                        />
                     </div>
                  </div>

                  <Accordion type="single" collapsible className="w-full">
                     {["Aries", "Taurus", "Gemini", "Cancer", "Leo"].map(
                        (sign, i) => (
                           <AccordionItem
                              key={sign}
                              value={`item-${i}`}
                              className="border-b-gray-100"
                           >
                              <AccordionTrigger className="hover:text-primary font-serif text-lg py-5 hover:no-underline font-normal group">
                                 <span className="flex items-center gap-4">
                                    <span className="text-xs font-sans text-gray-300 group-hover:text-primary/50 transition-colors">
                                       0{i + 1}
                                    </span>
                                    {sign}
                                 </span>
                              </AccordionTrigger>
                              <AccordionContent className="text-muted-foreground leading-relaxed pl-8">
                                 Daily prediction for {sign}. Discover what the
                                 stars have aligned for you today.
                              </AccordionContent>
                           </AccordionItem>
                        ),
                     )}
                  </Accordion>
               </div>
            </div>
         </div>
      </section>
   );
};

const GuidedByStarsSection = () => {
   return (
      <section className="py-4 bg-white text-center">
         <div className="container mx-auto px-6 mb-16">
            <div className="grid md:grid-cols-2 gap-12 items-center">
               <div className="text-left">
                  <h3 className="text-md font-bold tracking-[0.2em] text-gray-900 mb-4 uppercase">
                     About Us
                  </h3>
                  <h2 className="text-5xl font-serif mb-6">
                     Expert Fortune <br /> Telling With Priyanka Choudhary
                  </h2>
                  <p className="text-muted-foreground text-sm leading-loose max-w-md">
                     Connect with the universe's energy. Our experienced guides
                     help you interpret the signs and symbols that shape your
                     path.
                  </p>
                  <Button
                     variant="link"
                     className="p-0 h-auto text-primary font-serif italic text-lg hover:no-underline mt-6"
                  >
                     Read More <MoveRight className="ml-2 w-4 h-4" />
                  </Button>
               </div>

               <div className="flex gap-4">
                  <div className="flex-1 mt-12">
                     <img
                        src={handsShuffling}
                        className="w-full h-64 object-cover grayscale-[30%]"
                     />
                  </div>
                  <div className="flex-1 w-32 relative">
                     <div className="absolute inset-0 bg-gray-100 -z-10 translate-x-4 translate-y-4" />
                     <img
                        src={sageBundle}
                        className="w-full h-80 object-cover rounded-t-full"
                     />
                  </div>
               </div>
            </div>
         </div>

         <div className="relative py-20 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
               <img
                  src={zodiacBg}
                  className="w-[120%] max-w-none animate-[spin_120s_linear_infinite]"
               />
            </div>
            <h2 className="text-6xl md:text-8xl font-serif relative z-10 mix-blend-multiply text-gray-800">
               Guided by{" "}
               <span className="italic font-light font-[Playfair_Display]">
                  the Stars
               </span>
            </h2>
         </div>
      </section>
   );
};

const CosmicClaritySection = () => {
   return (
      <section className="py-24 bg-white">
         <div className="container mx-auto px-6">
            <div className="relative">
               {/* Background Glow */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-full bg-gradient-to-r from-gray-100 to-transparent opacity-50 blur-3xl rounded-full -z-10" />

               <div className="grid md:grid-cols-12 gap-12 items-center">
                  <div className="md:col-span-7 relative">
                     <img
                        src={fortuneTeller}
                        className="w-full h-[500px] object-cover object-top grayscale-[10%]"
                     />
                     <div className="absolute bottom-10 left-10 text-white">
                        <h2 className="text-4xl font-serif drop-shadow-md">
                           Cosmic <br /> Clarity Awaits
                        </h2>
                     </div>
                  </div>

                  <div className="md:col-span-5 space-y-12 pl-8">
                     <div className="flex items-baseline gap-6 border-b border-gray-100 pb-8">
                        <span className="text-5xl font-serif text-gray-900">
                           5+
                        </span>
                        <div className="text-xs uppercase tracking-widest text-muted-foreground">
                           Years of <br /> Experience
                        </div>
                        <img
                           src={crystals}
                           className="w-12 h-12 rounded-full object-cover ml-auto opacity-50"
                        />
                     </div>

                     <div className="flex items-baseline gap-6 border-b border-gray-100 pb-8">
                        <span className="text-5xl font-serif text-gray-900">
                           + 271
                        </span>
                        <div className="text-xs uppercase tracking-widest text-muted-foreground">
                           Happy <br /> Clients
                        </div>
                        <img
                           src={zodiacChart}
                           className="w-12 h-12 rounded-full object-cover ml-auto opacity-50"
                        />
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

const PricingTableSection = () => {
   return (
      <section className="py-24 bg-[#F9F7F2]">
         <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16">
            <div>
               <h2 className="text-4xl font-serif mb-6 leading-tight">
                  Sow Seeds of <br /> Compassion in <br /> our Center
               </h2>
            </div>

            <div className="space-y-4">
               {[
                  { name: "Tarot Reading", price: "$ 45.00" },
                  { name: "Crystal Healing", price: "$ 75.00" },
                  { name: "Energy Cleanse", price: "$ 30.00" },
               ].map((item, i) => (
                  <div
                     key={i}
                     className="flex justify-between items-center border-b border-gray-200 py-4 group hover:pl-4 transition-all duration-300 cursor-pointer"
                  >
                     <span className="font-serif text-lg text-gray-600 group-hover:text-primary">
                        {item.name}
                     </span>
                     <span className="font-serif text-lg font-bold">
                        {item.price}
                     </span>
                  </div>
               ))}
            </div>
         </div>
      </section>
   );
};

const CrystalGridSection = () => {
   return (
      <section className="py-24 bg-white text-center">
         <div className="container mx-auto px-6">
            <div className="relative mb-16">
               <img
                  src={crystalGrid}
                  className="w-full h-[400px] object-cover"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur px-8 py-4">
                     <h3 className="text-2xl font-serif text-gray-800">
                        Our Crystal Collection
                     </h3>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
               <div className="text-center">
                  <div className="w-16 h-16 mx-auto border border-gray-200 rounded-full flex items-center justify-center mb-4 hover:border-primary transition-colors cursor-pointer">
                     <Sparkles className="w-6 h-6 text-gray-400" />
                  </div>
                  <h4 className="font-serif text-sm">Crystal Healing</h4>
               </div>
               <div className="text-center">
                  <div className="w-16 h-16 mx-auto border border-gray-200 rounded-full flex items-center justify-center mb-4 hover:border-primary transition-colors cursor-pointer">
                     <Sun className="w-6 h-6 text-gray-400" />
                  </div>
                  <h4 className="font-serif text-sm">Sun Gazing</h4>
               </div>
               <div className="text-center">
                  <div className="w-16 h-16 mx-auto border border-gray-200 rounded-full flex items-center justify-center mb-4 hover:border-primary transition-colors cursor-pointer">
                     <Moon className="w-6 h-6 text-gray-400" />
                  </div>
                  <h4 className="font-serif text-sm">Moon Rituals</h4>
               </div>
            </div>
         </div>
      </section>
   );
};

const BlogSection = () => {
   return (
      <section className="py-24 bg-white border-t border-gray-100">
         <div className="container mx-auto px-6">
            <div className="flex justify-between items-end mb-12">
               <h2 className="text-4xl font-serif">
                  Stay Updated on <br /> Cosmic Events
               </h2>
               <div className="hidden md:block text-xs uppercase tracking-widest text-muted-foreground max-w-xs text-right">
                  Read our latest articles and insights about the movements of
                  the planets.
               </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
               {[handsShuffling, zodiacChart, sageBundle].map((img, i) => (
                  <div key={i} className="group cursor-pointer">
                     <div className="overflow-hidden mb-6 h-64 relative">
                        <img
                           src={img}
                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute top-4 left-4 bg-white px-3 py-1 text-[10px] font-bold tracking-widest uppercase">
                           Aug 12
                        </div>
                     </div>
                     <h3 className="text-xl font-serif mb-2 group-hover:text-primary transition-colors">
                        Understanding the Retrograde Season
                     </h3>
                     <p className="text-xs text-muted-foreground uppercase tracking-widest border-b border-transparent group-hover:border-primary inline-block pb-1">
                        Read More
                     </p>
                  </div>
               ))}
            </div>
         </div>
      </section>
   );
};

const Footer = () => {
   return (
      <footer className="bg-[#111111] text-white pt-24 pb-8">
         <div className="container mx-auto px-6">
            {/* Top Grid */}
            <div className="grid md:grid-cols-3 gap-16 border-b border-white/10 pb-20">
               {/* About */}
               <div>
                  <div className="text-3xl font-serif font-bold tracking-widest mb-8 bg-gradient-to-r from-[#d4af37] to-purple-400 bg-clip-text text-transparent">
                     Divine Guidance
                  </div>

                  <h3 className="text-sm font-bold tracking-[0.25em] uppercase text-gray-500 mb-6">
                     About Us
                  </h3>

                  <p className="text-gray-400 text-sm leading-loose max-w-sm">
                     We are dedicated to helping you find clarity and purpose
                     through the ancient arts of astrology and tarot.
                  </p>
               </div>

               {/* Menu */}
               <div>
                  <h4 className="text-sm font-bold tracking-[0.25em] uppercase mb-8 text-white">
                     Menu
                  </h4>

                  <ul className="space-y-4 text-gray-400 text-sm">
                     {["Home", "About", "Services", "Shop"].map((item) => (
                        <li
                           key={item}
                           className="w-fit cursor-pointer transition-all hover:text-[#d4af37]
                    after:block after:h-[1px] after:w-0 after:bg-[#d4af37]
                    hover:after:w-full after:transition-all"
                        >
                           {item}
                        </li>
                     ))}
                  </ul>
               </div>

               {/* Contact */}
               <div>
                  <h3 className="text-lg font-serif font-bold mb-8">
                     Contact Us
                  </h3>

                  <ul className="space-y-5 text-sm text-white/70">
                     <li className="flex items-start gap-4">
                        <span className="text-[#d4af37]">📍</span>
                        <span>
                           New York City Township, Indore, Morod,
                           <br />
                           Madhya Pradesh 452012
                        </span>
                     </li>

                     <li className="flex items-center gap-4 hover:text-white transition-colors">
                        <span className="text-[#d4af37]">📞</span>
                        <span>+91 88399 95868</span>
                     </li>

                     <li className="flex items-center gap-4 hover:text-white transition-colors">
                        <span className="text-[#d4af37]">✉️</span>
                        <span>contact@divineguidance.com</span>
                     </li>
                  </ul>
               </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-[11px] uppercase tracking-widest text-gray-600">
               <div>© 2024 Divine Guidance · Priyanka Choudhary</div>

               <div className="flex gap-8 mt-4 md:mt-0">
                  {["Facebook", "Instagram", "Twitter"].map((social) => (
                     <span
                        key={social}
                        className="cursor-pointer hover:text-[#d4af37] transition-colors"
                     >
                        {social}
                     </span>
                  ))}
               </div>
            </div>
         </div>
      </footer>
   );
};

export default function Home() {
   return (
      <div className="bg-background min-h-screen selection:bg-primary/20">
         <Navbar />
         <Hero />
         <ServicesIntro />
         <FeatureSection />
         <TarotFanSection />
         <ParallaxSection />
         <ContactSection />
         <GuidedByStarsSection />
         {/* <DiscoverPathSection /> */}
         <CosmicClaritySection />
         <PricingTableSection />
         <CrystalGridSection />
         <BlogSection />
         <Footer />
      </div>
   );
}
