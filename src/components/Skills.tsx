import { motion } from 'motion/react';
import { Code2, Palette, Terminal, Database } from 'lucide-react';

const skills = [
  { name: 'Frontend Development', icon: Code2, desc: 'React, Vue, TypeScript, Tailwind CSS, Framer Motion' },
  { name: 'UI/UX Design', icon: Palette, desc: 'Figma, Prototyping, Wireframing, User Research' },
  { name: 'Backend Integration', icon: Terminal, desc: 'Node.js, Express, RESTful APIs, GraphQL' },
  { name: 'Database & Cloud', icon: Database, desc: 'PostgreSQL, MongoDB, Firebase, AWS basics' },
];

export function Skills() {
  return (
    <section id="skills" className="border-t border-gray-200 pt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-light mb-12">Expertise.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col group"
            >
              <div className="w-10 h-10 mb-6 text-gray-400 group-hover:text-black transition-colors">
                <skill.icon className="w-6 h-6 stroke-1" />
              </div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest mb-3">{skill.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
