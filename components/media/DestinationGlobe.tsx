"use client";

import { motion } from "framer-motion";

export default function DestinationGlobe() {
  return (
    <section id="destinations" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      {/* Background Video using an unsplash proxy or static video URL since we don't have public/globe-loop.mp4 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="object-cover w-full h-full absolute inset-0 z-0"
        src="https://cdn.pixabay.com/video/2021/08/04/83908-584738595_large.mp4"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#1A1A1A] to-transparent opacity-60"></div>
      
      <div className="relative z-10 text-center px-6 text-white max-w-4xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-serif mb-6 tracking-lux-wide drop-shadow-lg"
        >
          Discover The Unseen
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-xl tracking-widest uppercase mb-10 drop-shadow-md"
        >
          Traverse the globe with unparalleled elegance and grace.
        </motion.p>
      </div>
    </section>
  );
}
