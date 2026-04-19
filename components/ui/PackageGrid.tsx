"use client";

import { motion } from "framer-motion";

const packages = [
  {
    id: "maldives-escape",
    title: "The Maldivian Solitude",
    duration: "7 Nights",
    description: "Private overwater villa access with infinity pool and dedicated 24/7 concierge.",
    price: "$12,500",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "swiss-alps",
    title: "Alpine Elegance",
    duration: "5 Nights",
    description: "Helicopter transfers to a secluded chalet in Zermatt, featuring private Michelin-star dining.",
    price: "$9,800",
    image: "https://images.unsplash.com/photo-1520626337972-8fb10f0597ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "kyoto-retreat",
    title: "Kyoto Zen Retreat",
    duration: "10 Nights",
    description: "Exclusive access to private temples, traditional ryokan stay, and personalized tea ceremonies.",
    price: "$14,200",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

export default function PackageGrid() {
  return (
    <section id="packages" className="py-32 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-4 tracking-lux-wide">Curated Experiences</h2>
        <p className="text-center text-foreground/60 tracking-widest uppercase mb-16">Bespoke journeys for the discerning traveler</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {packages.map((pkg, i) => (
            <motion.div 
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative h-[450px] w-full overflow-hidden mb-6">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                />
              </div>
              <div className="flex justify-between items-end mb-3">
                <h3 className="text-2xl font-serif">{pkg.title}</h3>
                <span className="text-sm tracking-widest uppercase text-foreground/50">{pkg.duration}</span>
              </div>
              <p className="text-foreground/70 mb-4 leading-relaxed">
                {pkg.description}
              </p>
              <div className="flex justify-between items-center border-t border-foreground/10 pt-4 mt-4">
                <span className="font-sans font-semibold text-lg">{pkg.price}</span>
                <button className="text-sm tracking-widest uppercase text-accent hover:text-foreground transition-colors">
                  Explore
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
