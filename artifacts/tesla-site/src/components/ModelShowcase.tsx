import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "./ui/button";

interface ModelProps {
  id: string;
  name: string;
  tagline: string;
  image: string;
  specs: {
    range: string;
    acceleration: string;
    topSpeed: string;
    power?: string;
  };
  reverse?: boolean;
}

export function ModelShowcase({ id, name, tagline, image, specs, reverse = false }: ModelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section id={id} ref={ref} className="relative min-h-screen w-full flex items-center bg-black overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black pointer-events-none" />
      
      <div className={`container relative z-10 mx-auto px-6 flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}>
        
        <motion.div 
          className="flex-1 w-full"
          style={{ y, opacity }}
        >
          <div className="relative">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <img src={image} alt={name} className="w-full h-auto object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.1)]" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none" />
          </div>
        </motion.div>

        <motion.div 
          className="flex-1 flex flex-col justify-center items-start w-full"
          initial={{ opacity: 0, x: reverse ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight uppercase mb-2">{name}</h2>
          <p className="text-xl text-white/60 font-light mb-12">{tagline}</p>

          <div className="grid grid-cols-3 gap-8 w-full mb-12">
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-bold text-white">{specs.range}</span>
              <span className="text-xs text-white/50 uppercase tracking-wider mt-1">Range (EPA est.)</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-bold text-white">{specs.acceleration}</span>
              <span className="text-xs text-white/50 uppercase tracking-wider mt-1">0-60 mph</span>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-2xl md:text-3xl font-bold text-white">{specs.topSpeed}</span>
              <span className="text-xs text-white/50 uppercase tracking-wider mt-1">Top Speed</span>
            </div>
          </div>

          <div className="flex gap-4 w-full">
            <Button variant="outline" className="flex-1 bg-transparent border-white/20 text-white hover:bg-white hover:text-black rounded-none py-6 tracking-widest uppercase text-xs transition-all duration-300">
              Custom Order
            </Button>
            <Button variant="outline" className="flex-1 bg-white/10 border-transparent text-white hover:bg-white/20 rounded-none py-6 tracking-widest uppercase text-xs transition-all duration-300">
              Demo Drive
            </Button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}