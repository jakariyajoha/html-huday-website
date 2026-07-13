import { motion } from 'motion/react';
import { Mail } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="border-t border-gray-200 pt-24 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <h2 className="text-4xl font-light mb-6">Let's work together.</h2>
        <p className="text-gray-500 text-lg mb-10 leading-relaxed">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <a href="mailto:hello@example.com" className="inline-flex items-center gap-3 border-b border-black pb-1 text-sm font-medium hover:text-gray-500 hover:border-gray-500 transition-colors">
          <Mail className="w-4 h-4" /> Say Hello
        </a>
      </motion.div>
    </section>
  );
}
