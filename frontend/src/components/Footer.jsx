import { Compass, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-16 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        
        {/* Brand & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-rose-500" />
            <span className="font-bold text-base text-white">Basera</span>
          </div>
          <span className="text-xs text-slate-400">
            © 2026 Basera. All rights reserved.
          </span>
        </div>

        {/* Corporate Footer Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-400 font-medium">
          <a href="#" className="hover:text-white transition">Privacy</a>
          <a href="#" className="hover:text-white transition">Terms</a>
          <a href="#" className="hover:text-white transition">Sitemap</a>
          <a href="#" className="hover:text-white transition">Company Details</a>
        </div>

        {/* Region & Currency Selector */}
        <div className="flex items-center gap-3 text-xs font-semibold text-slate-300">
          <div className="flex items-center gap-1 hover:text-white transition cursor-pointer">
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>English (IN)</span>
          </div>
          <span>•</span>
          <div className="hover:text-white transition cursor-pointer">
            <span>₹ INR</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
