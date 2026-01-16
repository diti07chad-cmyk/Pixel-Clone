import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Search, ShoppingBag, Filter, Sparkles } from "lucide-react";

// Assets (Using the ones we generated)
import amethyst from "@assets/generated_images/amethyst_crystal_cluster_on_white.png";
import roseQuartz from "@assets/generated_images/rose_quartz_crystal_point_on_white.png";
import citrine from "@assets/generated_images/citrine_raw_crystal_on_white.png";
import lapis from "@assets/generated_images/lapis_lazuli_tumbled_stone_on_white.png";
import clearQuartz from "@assets/generated_images/clear_quartz_crystal_sphere_on_white.png";
import selenite from "@assets/generated_images/selenite_tower_on_white.png";
// Re-using some from home for variety
import blackTourmaline from "@assets/generated_images/black_tourmaline_crystal_isolated.png";
import sageBundle from "@assets/generated_images/sage_bundle_and_crystals.png";

const products = [
   {
      id: 1,
      name: "Amethyst Cluster",
      price: 45.00,
      category: "Raw Crystals",
      image: amethyst,
      intention: "Spiritual Growth",
   },
   {
      id: 2,
      name: "Rose Quartz Tower",
      price: 32.00,
      category: "Polished",
      image: roseQuartz,
      intention: "Love & Harmony",
   },
   {
      id: 3,
      name: "Raw Citrine",
      price: 28.00,
      category: "Raw Crystals",
      image: citrine,
      intention: "Abundance",
   },
   {
      id: 4,
      name: "Lapis Lazuli Stone",
      price: 18.00,
      category: "Tumbled",
      image: lapis,
      intention: "Wisdom",
   },
   {
      id: 5,
      name: "Clear Quartz Sphere",
      price: 55.00,
      category: "Polished",
      image: clearQuartz,
      intention: "Clarity",
   },
   {
      id: 6,
      name: "Selenite Skyscraper",
      price: 40.00,
      category: "Raw Crystals",
      image: selenite,
      intention: "Cleansing",
   },
   {
      id: 7,
      name: "Black Tourmaline",
      price: 24.00,
      category: "Raw Crystals",
      image: blackTourmaline,
      intention: "Protection",
   },
   {
      id: 8,
      name: "Sage Cleansing Kit",
      price: 35.00,
      category: "Ritual Tools",
      image: sageBundle,
      intention: "Cleansing",
   },
];

const Shop = () => {
   return (
      <div className="bg-white min-h-screen">
         <Navbar />

         {/* Shop Hero */}
         <section className="bg-[#F9F7F2] pt-32 pb-20 px-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-blue-200/20 rounded-full blur-3xl" />
            </div>
            
            <div className="container mx-auto text-center relative z-10">
               <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
               >
                  <div className="flex items-center justify-center gap-4 text-primary font-bold tracking-[0.2em] text-xs mb-6 uppercase">
                     <span className="h-[1px] w-8 bg-primary"></span>
                     <span>Mystical Shop</span>
                     <span className="h-[1px] w-8 bg-primary"></span>
                  </div>
                  <h1 className="text-6xl md:text-7xl font-serif mb-6 text-gray-900">
                     Crystal <span className="italic font-[Playfair_Display] font-light">Collection</span>
                  </h1>
                  <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                     Hand-selected gemstones and spiritual tools to elevate your vibration and support your journey.
                  </p>
               </motion.div>
            </div>
         </section>

         {/* Shop Content */}
         <section className="py-16 container mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-12">
               
               {/* Sidebar Filters */}
               <div className="w-full lg:w-1/4 space-y-10">
                  {/* Search */}
                  <div className="relative">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                     <Input 
                        placeholder="Search crystals..." 
                        className="pl-10 rounded-none border-gray-200 focus-visible:ring-primary"
                     />
                  </div>

                  {/* Categories */}
                  <div>
                     <h3 className="font-serif text-lg mb-4 flex items-center gap-2">
                        <Filter className="w-4 h-4" /> Categories
                     </h3>
                     <div className="space-y-3">
                        {["All Crystals", "Raw Crystals", "Polished", "Tumbled", "Ritual Tools", "Jewelry"].map((cat) => (
                           <div key={cat} className="flex items-center gap-3 group cursor-pointer">
                              <div className="w-1.5 h-1.5 rounded-full bg-gray-200 group-hover:bg-primary transition-colors" />
                              <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{cat}</span>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* Price Range */}
                  <div>
                     <h3 className="font-serif text-lg mb-6">Price Range</h3>
                     <Slider defaultValue={[50]} max={100} step={1} className="mb-4" />
                     <div className="flex justify-between text-xs text-muted-foreground font-medium">
                        <span>$0</span>
                        <span>$100+</span>
                     </div>
                  </div>

                  {/* Intention */}
                  <div>
                     <h3 className="font-serif text-lg mb-4">Intention</h3>
                     <div className="flex flex-wrap gap-2">
                        {["Protection", "Love", "Abundance", "Clarity", "Healing", "Wisdom"].map((tag) => (
                           <span key={tag} className="text-xs border border-gray-200 px-3 py-1.5 text-gray-600 hover:border-primary hover:text-primary cursor-pointer transition-all">
                              {tag}
                           </span>
                        ))}
                     </div>
                  </div>
               </div>

               {/* Product Grid */}
               <div className="w-full lg:w-3/4">
                  <div className="flex justify-between items-center mb-8">
                     <p className="text-sm text-muted-foreground">
                        Showing <span className="text-gray-900 font-medium">1-8</span> of 24 results
                     </p>
                     <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Sort by:</span>
                        <Select defaultValue="featured">
                           <SelectTrigger className="w-[180px] h-9 border-gray-200 rounded-none text-xs uppercase tracking-wider font-bold">
                              <SelectValue placeholder="Sort by" />
                           </SelectTrigger>
                           <SelectContent>
                              <SelectItem value="featured">Featured</SelectItem>
                              <SelectItem value="price-low">Price: Low to High</SelectItem>
                              <SelectItem value="price-high">Price: High to Low</SelectItem>
                              <SelectItem value="newest">Newest Arrivals</SelectItem>
                           </SelectContent>
                        </Select>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                     {products.map((product) => (
                        <motion.div 
                           key={product.id}
                           initial={{ opacity: 0 }}
                           whileInView={{ opacity: 1 }}
                           viewport={{ once: true }}
                           className="group"
                        >
                           <div className="relative aspect-square bg-[#F9F7F2] mb-4 overflow-hidden">
                              <img 
                                 src={product.image} 
                                 alt={product.name}
                                 className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-500 mix-blend-multiply"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                              
                              <button className="absolute bottom-4 right-4 bg-white text-gray-900 p-3 rounded-full opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary hover:text-white shadow-sm">
                                 <ShoppingBag className="w-4 h-4" />
                              </button>
                              
                              <div className="absolute top-4 left-4">
                                 <span className="text-[10px] font-bold tracking-widest uppercase bg-white/80 backdrop-blur-sm px-2 py-1">
                                    {product.intention}
                                 </span>
                              </div>
                           </div>
                           
                           <div className="text-center">
                              <h3 className="font-serif text-lg text-gray-900 mb-1 group-hover:text-primary transition-colors cursor-pointer">
                                 {product.name}
                              </h3>
                              <p className="text-sm font-medium text-gray-500">
                                 ${product.price.toFixed(2)}
                              </p>
                           </div>
                        </motion.div>
                     ))}
                  </div>

                  <div className="mt-16 text-center">
                     <Button variant="outline" className="rounded-none border-gray-300 px-8 py-6 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all uppercase text-xs tracking-widest font-bold">
                        Load More Crystals
                     </Button>
                  </div>
               </div>
            </div>
         </section>

         {/* Newsletter / Promo */}
         <section className="bg-primary/5 py-20 mt-12">
            <div className="container mx-auto px-6 text-center max-w-2xl">
               <Sparkles className="w-8 h-8 text-primary mx-auto mb-6" />
               <h2 className="text-3xl font-serif mb-4">Join Our Crystal Community</h2>
               <p className="text-muted-foreground mb-8">
                  Sign up for exclusive access to new crystal arrivals, moon rituals, and spiritual guidance directly to your inbox.
               </p>
               <div className="flex gap-2 max-w-md mx-auto">
                  <Input placeholder="Enter your email" className="bg-white rounded-none border-gray-200" />
                  <Button className="rounded-none bg-gray-900 text-white hover:bg-primary">Subscribe</Button>
               </div>
            </div>
         </section>
      </div>
   );
};

export default Shop;
