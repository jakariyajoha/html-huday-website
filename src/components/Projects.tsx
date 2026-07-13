import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Platform',
    desc: 'A modern e-commerce solution built with Next.js, Stripe, and Sanity CMS. Features seamless checkout and inventory management.',
    tags: ['React', 'Next.js', 'Tailwind', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
  },
  {
    title: 'AI Analytics Dashboard',
    desc: 'Data visualization dashboard for AI model metrics and user engagement. Highly responsive charts and dark mode.',
    tags: ['TypeScript', 'Recharts', 'Tailwind', 'Vite'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  },
  {
    title: 'Task Management App',
    desc: 'Collaborative task management tool with real-time updates, drag-and-drop interfaces, and rich text editing.',
    tags: ['React', 'Firebase', 'Framer Motion'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80',
  }
];

export function Projects() {
  return (
    <section id="projects" className="border-t border-gray-200 pt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 className="text-2xl font-light mb-12">Selected Work.</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group flex flex-col"
            >
              <div className="aspect-[4/3] bg-gray-200 mb-6 overflow-hidden relative">
                <div className="absolute inset-0 bg-gray-100 z-0"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out relative z-10 opacity-80 group-hover:opacity-100" 
                />
                <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-widest text-white mix-blend-difference z-20">0{i + 1} / Case</div>
              </div>
              
              <div className="flex justify-between items-baseline mb-2">
                <h3 className="text-[10px] font-bold uppercase tracking-wider">{project.title}</h3>
                <div className="flex gap-4">
                  <a href="#" className="text-gray-400 hover:text-black transition-colors"><ExternalLink className="w-3.5 h-3.5" /></a>
                  <a href="#" className="text-gray-400 hover:text-black transition-colors"><Github className="w-3.5 h-3.5" /></a>
                </div>
              </div>
              
              <p className="text-xs text-gray-500 mb-4 flex-grow">{project.desc}</p>
              
              <div className="flex flex-wrap gap-x-3 gap-y-1 mt-auto">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[9px] text-gray-400 uppercase tracking-widest">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
