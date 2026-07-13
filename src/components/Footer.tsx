export function Footer() {
  return (
    <footer className="mt-auto flex flex-col md:flex-row justify-between items-center border-t border-gray-200 pt-8 pb-8 px-8 md:px-16 gap-6">
      <div className="text-[10px] text-gray-400 uppercase tracking-widest">
        &copy; {new Date().getFullYear()} Jane Doe. All Rights Reserved.
      </div>
      <div className="flex gap-8">
        <span className="text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-gray-500 transition-colors">Twitter</span>
        <span className="text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-gray-500 transition-colors">Dribbble</span>
        <span className="text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:text-gray-500 transition-colors">LinkedIn</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-500"></div>
        <span className="text-[10px] text-gray-500 uppercase tracking-widest">Available for projects</span>
      </div>
    </footer>
  );
}
