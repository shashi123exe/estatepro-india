import { useState, useEffect } from 'react';
import { Building2, Menu, X, ChevronDown, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Buy', href: '#', hasDropdown: true },
  { label: 'Rent', href: '#', hasDropdown: true },
  { label: 'New Projects', href: '#', hasDropdown: false },
  { label: 'Commercial', href: '#', hasDropdown: false },
  { label: 'PG / Co-Living', href: '#', hasDropdown: false },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center shadow-sm">
              <Building2 className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`text-base font-bold tracking-tight transition-colors ${
                  isScrolled ? 'text-gray-900' : 'text-white'
                }`}
              >
                EstatePro
              </span>
              <span
                className={`text-[10px] font-semibold tracking-widest uppercase transition-colors ${
                  isScrolled ? 'text-amber-600' : 'text-amber-300'
                }`}
              >
                India
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`flex items-center gap-0.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
                  isScrolled
                    ? 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
                {link.hasDropdown && (
                  <ChevronDown
                    className="w-3.5 h-3.5 opacity-60"
                    strokeWidth={2.5}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+918001234567"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors ${
                isScrolled ? 'text-gray-600 hover:text-gray-900' : 'text-white/80 hover:text-white'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>1800-123-4567</span>
            </a>
            <a
              href="#"
              className={`px-4 py-2 text-sm font-medium rounded-lg border transition-all ${
                isScrolled
                  ? 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  : 'border-white/40 text-white hover:bg-white/10'
              }`}
            >
              Sign In
            </a>
            <a
              href="#"
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600 transition-all shadow-sm hover:shadow-md"
            >
              Post Property <span className="text-amber-200 font-normal">Free</span>
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isMobileOpen ? 'max-h-screen' : 'max-h-0'
        } bg-white border-t border-gray-100`}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center justify-between px-3 py-2.5 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              {link.label}
              {link.hasDropdown && <ChevronDown className="w-4 h-4 text-gray-400" />}
            </a>
          ))}
          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            <a
              href="#"
              className="w-full text-center px-4 py-2.5 text-sm font-medium rounded-lg border border-gray-300 text-gray-700"
            >
              Sign In
            </a>
            <a
              href="#"
              className="w-full text-center px-4 py-2.5 text-sm font-semibold rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white"
            >
              Post Free Property
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
