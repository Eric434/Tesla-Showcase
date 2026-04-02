import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 z-50 relative">
          <svg className="w-24 h-auto fill-current text-white" viewBox="0 0 342 45" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0h84.5v13.5H49.1v31H35.4v-31H0V0zm94.5 0h81.9v13.5h-68.2v1.8h64.7v13.5h-64.7v2.2h68.2v13.5H94.5V0zm131.7 0H200c-15.5 0-25 11.2-25 24 0 12.3 8.3 21 21.6 21h25v-13.5h-21.6c-4.9 0-7.9-3.4-7.9-7.5h54.1V0zm-38.8 13.5h-11.4c-4.9 0-7.9 3.4-7.9 7.5 0 4.5 3.3 7.5 7.9 7.5h11.4v-15zM242 0h13.7v31h46.2v13.5H242V0zm100 0L326.6 44.5h-14.8l8.3-20.7L308.2 0h15l5.8 15.3L334.8 0h7.2z"/>
          </svg>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wider">
          <a href="#models" className="text-white hover:text-white/70 transition-colors">Models</a>
          <a href="#cybertruck" className="text-white hover:text-white/70 transition-colors">Cybertruck</a>
          <a href="#community" className="text-white hover:text-white/70 transition-colors">Community</a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Button variant="destructive" className="bg-[#E31937] hover:bg-[#E31937]/90 text-white font-semibold tracking-wide rounded-none px-8 py-5 uppercase text-xs">
            Order Now
          </Button>
        </div>

        <button 
          className="md:hidden z-50 relative text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full h-screen bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 z-40"
          >
            <a href="#models" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-white uppercase tracking-widest">Models</a>
            <a href="#cybertruck" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-white uppercase tracking-widest">Cybertruck</a>
            <a href="#community" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold text-white uppercase tracking-widest">Community</a>
            <Button variant="destructive" className="mt-8 bg-[#E31937] hover:bg-[#E31937]/90 text-white font-bold tracking-widest rounded-none px-12 py-6 uppercase text-sm">
              Order Now
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}