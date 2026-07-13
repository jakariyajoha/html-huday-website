import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-end px-8 md:px-16 py-8 bg-[#F9F9F9]/90 backdrop-blur-sm border-b border-gray-200"
    >
      <div className="flex flex-col">
        <a href="#" className="text-xl font-semibold tracking-tight hover:opacity-80 transition-opacity">
          JANE DOE
        </a>
        <span className="text-[10px] text-gray-400 tracking-widest uppercase mt-1">Frontend Developer</span>
      </div>
      <div className="flex gap-8 text-sm font-medium items-center">
        <a href="#projects" className="border-b border-black pb-1 hidden md:block">Work</a>
        <a href="#skills" className="text-gray-400 hover:text-black transition-colors hidden md:block">Expertise</a>
        <a href="#contact" className="text-gray-400 hover:text-black transition-colors hidden md:block">Contact</a>
        <div className="flex gap-4 md:ml-4">
          <a href="#" className="text-gray-400 hover:text-black transition-colors"><Github className="w-4 h-4" /></a>
          <a href="#" className="text-gray-400 hover:text-black transition-colors"><Linkedin className="w-4 h-4" /></a>
        </div>
      </div>
    </motion.nav>
  );
}
