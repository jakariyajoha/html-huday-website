/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#F9F9F9] min-h-screen text-[#111111] font-sans selection:bg-gray-200">
      <Navbar />
      <main className="pt-32 pb-16 px-8 md:px-16 max-w-7xl mx-auto flex flex-col gap-32">
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
