export function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <ul className="flex flex-wrap justify-center gap-6 text-xs text-white/60 font-medium tracking-widest uppercase mb-8">
          <li><a href="#" className="hover:text-white transition-colors">Tesla © 2025</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Privacy & Legal</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Vehicle Recalls</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          <li><a href="#" className="hover:text-white transition-colors">News</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Get Updates</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Locations</a></li>
        </ul>
      </div>
    </footer>
  );
}