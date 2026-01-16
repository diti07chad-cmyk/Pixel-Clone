import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Moon, Sun, ArrowRight, Sparkles, Mail, Facebook, Instagram, Twitter, MoveRight } from "lucide-react";
import { Link } from "wouter";

// Assets
import heroBg from "@assets/generated_images/top_down_view_of_tarot_cards_and_crystals_on_silk.png";
import fortuneTeller from "@assets/generated_images/portrait_of_a_mystic_woman_with_crystal_ball.png";
import tarotFan from "@assets/generated_images/fan_of_vintage_tarot_cards.png";
import zodiacBg from "@assets/generated_images/gold_zodiac_wheel_on_textured_paper.png";
import crystals from "@assets/generated_images/collection_of_healing_crystals.png";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="text-2xl font-serif font-bold tracking-widest text-primary-foreground mix-blend-difference">
          TAROT.
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide mix-blend-difference text-primary-foreground">
          <a href="#" className="hover:text-primary transition-colors">HOME</a>
          <a href="#" className="hover:text-primary transition-colors">PAGES</a>
          <a href="#" className="hover:text-primary transition-colors">BLOG</a>
          <a href="#" className="hover:text-primary transition-colors">SHOP</a>
          <a href="#" className="hover:text-primary transition-colors">CONTACT</a>
        </div>

        <Button variant="outline" className="hidden md:flex rounded-full px-6 border-primary text-primary hover:bg-primary hover:text-white transition-all">
          BOOK NOW
        </Button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-cover bg-center opacity-80" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-r from-background to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <div className="flex items-center gap-2 text-primary font-medium tracking-widest mb-4">
            <span className="h-[1px] w-8 bg-primary"></span>
            <span>ASTROLOGY REVEALED</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif font-thin leading-tight mb-6 text-foreground">
            Discover <br />
            <span className="italic font-normal ml-8">Future</span>
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
            Unveil the secrets of the cosmos and find your path through the stars. Ancient wisdom for modern guidance.
          </p>
          <Button size="lg" className="rounded-none bg-primary hover:bg-primary/90 text-white px-8 h-14 tracking-widest text-xs font-bold">
            GET STARTED <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </motion.div>
      </div>
      
      {/* Decorative Circle */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="absolute -left-20 -bottom-20 w-96 h-96 border-[1px] border-primary/20 rounded-full border-dashed pointer-events-none"
      />
    </section>
  );
};

const ServicesIntro = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex justify-center"
        >
          <div className="w-20 h-20 rounded-full border border-primary/30 flex items-center justify-center">
            <Moon className="w-8 h-8 text-primary" />
          </div>
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-serif mb-6">Expert Fortune Telling <br/><span className="italic text-primary">Restore Balance</span> & Well Being</h2>
        <p className="text-muted-foreground">
          42+ Years of experience in guiding souls through the mystic arts.
        </p>
      </div>
    </section>
  );
};

const FeatureSection = () => {
  return (
    <section className="py-20 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8 }}
             className="order-2 md:order-1 relative"
          >
             <h3 className="text-sm font-bold tracking-[0.2em] text-muted-foreground mb-4 uppercase">True Destiny</h3>
             <h2 className="text-5xl font-serif leading-tight mb-6">Sparkling Guided <br/> By the Stars</h2>
             <p className="text-muted-foreground leading-relaxed mb-8">
               Our celestial guidance system helps you navigate the complex tapestry of life. 
               Whether you seek love, career advice, or spiritual growth, the stars have a message for you.
             </p>
             <div className="flex items-center gap-4">
                <Button variant="link" className="p-0 h-auto text-primary font-serif italic text-lg hover:no-underline hover:text-primary/80">
                  Read More <MoveRight className="ml-2 w-4 h-4" />
                </Button>
             </div>
             
             {/* Floating text box */}
             <motion.div 
                whileHover={{ y: -5 }}
                className="absolute -right-10 bottom-10 bg-white p-8 shadow-xl max-w-xs z-20 hidden md:block"
             >
                <div className="text-4xl font-serif text-primary mb-2">50+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Years of Experience</div>
             </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2 relative"
          >
            <div className="aspect-[4/5] relative overflow-hidden">
              <img src={fortuneTeller} alt="Fortune Teller" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            {/* Small image overlay */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border-8 border-background overflow-hidden shadow-lg hidden md:block">
               <img src={crystals} alt="Crystals" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const TarotFanSection = () => {
  return (
    <section className="py-32 relative flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 bg-secondary/20 -z-10" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <h2 className="text-6xl md:text-9xl font-serif text-primary/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none z-0">
            Card Reading
          </h2>
          
          <div className="relative z-10">
            <img src={tarotFan} alt="Tarot Cards" className="mx-auto w-full max-w-3xl mb-12 drop-shadow-2xl" />
          </div>
          
          <p className="max-w-xl mx-auto text-lg font-serif italic text-muted-foreground relative z-10">
            "Your stars are not just in the sky, they are within you waiting to guide your journey."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const ParallaxSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 2000], [0, -300]);

  return (
    <section className="h-[60vh] relative flex items-center justify-center overflow-hidden bg-black">
      <motion.div 
        style={{ y, backgroundImage: `url(${zodiacBg})` }}
        className="absolute inset-0 bg-cover bg-center opacity-60"
      />
      <div className="absolute inset-0 bg-black/40" />
      
      <div className="relative z-10 text-center text-white px-6">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="text-5xl md:text-7xl font-serif mb-6"
        >
          Navigate Your Destiny
        </motion.h2>
        <Button className="bg-transparent border border-white hover:bg-white hover:text-black rounded-full px-8 py-6 text-sm tracking-widest">
          VIEW SERVICES
        </Button>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          <div className="bg-white p-12 shadow-sm border border-primary/10">
            <h3 className="text-xs font-bold tracking-[0.2em] text-muted-foreground mb-4 uppercase">Subscribtion</h3>
            <h2 className="text-4xl font-serif mb-8">Let's Stay in Touch</h2>
            <form className="space-y-6">
               <Input placeholder="Your Name" className="border-0 border-b border-primary/20 rounded-none px-0 py-4 focus-visible:ring-0 focus-visible:border-primary bg-transparent" />
               <Input placeholder="Your Email" type="email" className="border-0 border-b border-primary/20 rounded-none px-0 py-4 focus-visible:ring-0 focus-visible:border-primary bg-transparent" />
               <Button className="w-full bg-primary hover:bg-primary/90 text-white mt-4 rounded-none h-12">SUBSCRIBE</Button>
            </form>
          </div>
          
          <div>
            <h2 className="text-4xl font-serif mb-12">Discover your Destiny <br/> with Horoscope</h2>
            <Accordion type="single" collapsible className="w-full">
              {["Aries", "Taurus", "Gemini", "Cancer", "Leo"].map((sign, i) => (
                <AccordionItem key={sign} value={`item-${i}`} className="border-b-primary/10">
                  <AccordionTrigger className="hover:text-primary font-serif text-xl py-6 hover:no-underline">
                    {sign} Readings
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    Daily prediction for {sign}. Discover what the stars have aligned for you today regarding love, career, and health.
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

const BottomBanner = () => {
  return (
    <section className="py-32 bg-white flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 mb-8 relative">
        <Sparkles className="w-full h-full text-primary opacity-50 absolute top-0 left-0 animate-pulse" />
        <Star className="w-8 h-8 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <h2 className="text-5xl md:text-7xl font-serif mb-6 text-foreground">Guided by <span className="italic font-light">the Stars</span></h2>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white py-20 border-t border-white/5">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
           <h3 className="text-2xl font-serif mb-6">Cosmic Clarity Await</h3>
           <p className="text-gray-400 max-w-sm mb-8">
             Unlocking the mysteries of the universe, one star at a time. Join us on a journey of self-discovery and enlightenment.
           </p>
           <div className="flex gap-4">
             <Button size="icon" variant="ghost" className="hover:text-primary hover:bg-white/5"><Facebook className="w-5 h-5"/></Button>
             <Button size="icon" variant="ghost" className="hover:text-primary hover:bg-white/5"><Instagram className="w-5 h-5"/></Button>
             <Button size="icon" variant="ghost" className="hover:text-primary hover:bg-white/5"><Twitter className="w-5 h-5"/></Button>
           </div>
        </div>
        
        <div>
          <h4 className="text-sm font-bold tracking-widest uppercase mb-6 text-primary">Services</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer transition-colors">Tarot Reading</li>
            <li className="hover:text-white cursor-pointer transition-colors">Crystal Healing</li>
            <li className="hover:text-white cursor-pointer transition-colors">Palm Reading</li>
            <li className="hover:text-white cursor-pointer transition-colors">Astrology Charts</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-sm font-bold tracking-widest uppercase mb-6 text-primary">Contact</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-center gap-2"><Mail className="w-4 h-4"/> hello@astrology.com</li>
            <li>123 Mystic Avenue, NY</li>
            <li>+1 (555) 123-4567</li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center text-gray-500 text-xs tracking-widest">
        © 2024 ASTROLOGY THEME. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      <Hero />
      <ServicesIntro />
      <FeatureSection />
      <TarotFanSection />
      <ParallaxSection />
      <ContactSection />
      <BottomBanner />
      <Footer />
    </div>
  );
}
