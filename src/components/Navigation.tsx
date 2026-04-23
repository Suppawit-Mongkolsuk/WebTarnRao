import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-zinc-950/90 backdrop-blur-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="text-2xl font-bold bg-linear-to-r from-amber-500 to-amber-200 bg-clip-text text-transparent">
          ตาลทอง
        </div>
        <div className="hidden md:flex gap-8">
          <a href="#origin" className="text-zinc-300 hover:text-amber-400 transition-colors">
            เรื่องราว
          </a>
          <a href="#benefits" className="text-zinc-300 hover:text-amber-400 transition-colors">
            คุณประโยชน์
          </a>
          <a href="#product" className="text-zinc-300 hover:text-amber-400 transition-colors">
            ผลิตภัณฑ์
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
