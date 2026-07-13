import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="flex flex-col justify-center min-h-[60vh] max-w-3xl">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-[10px] text-gray-400 uppercase tracking-widest mb-6">Hi, I'm Jane Doe</h2>
          <h1 className="text-4xl md:text-6xl font-light leading-[1.1] mb-8">
            Crafting digital experiences with <span className="italic font-serif">modern</span> technologies.
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-12 max-w-2xl">
            I'm a frontend developer specializing in building exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products.
          </p>
          <div className="flex flex-wrap gap-8 items-center">
            <a href="#projects" className="text-sm font-medium border-b border-black pb-1 hover:opacity-70 transition-opacity flex items-center gap-2">
              View My Work <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#contact" className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
