import { Menu, X, Zap } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          
          {/* Logo - Lumina AI */}
          <div className="flex items-center space-x-2 group cursor-pointer">
            <div className="relative flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10">
              {/* Using Zap for a "Lumina/Electric" feel */}
              <Zap className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-400 relative z-10 fill-emerald-400/20 group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute inset-0 bg-emerald-500/30 blur-xl rounded-full group-hover:bg-emerald-500/50 transition-colors" />
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-tighter uppercase">
              <span className="text-white">Lum</span>
              <span className="text-emerald-400">ina</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-10">
            {["Features", "Pricing", "Testimonials"].map((item) => (
               <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="text-gray-300 hover:text-emerald-400 text-sm lg:text-base font-bold transition-all duration-200"
              >
                {item}
              </a>
            ))}
            
            <button className="px-6 py-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-bold hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/30">
              Launch App
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-emerald-400 transition-colors"
            onClick={() => setMobileMenuIsOpen(prev => !prev)}
          >
            {mobileMenuIsOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuIsOpen && (
        <div className="md:hidden bg-slate-950/98 backdrop-blur-2xl border-t border-emerald-500/10 animate-in slide-in-from-top duration-300">
          <div className="px-4 py-8 space-y-6">
            {["Features", "Pricing", "Testimonials"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-xl font-bold text-gray-300 hover:text-emerald-400 transition-colors"
                onClick={() => setMobileMenuIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="w-full py-4 bg-emerald-600 text-white font-bold rounded-xl shadow-xl shadow-emerald-900/40">
              Launch App
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}