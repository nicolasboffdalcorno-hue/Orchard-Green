import React, { useState, useEffect } from "react";
import { Menu, X, Calendar, Phone, Sparkles } from "lucide-react";

interface HeaderProps {
  onOpenBooking: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Welcome", href: "#welcome" },
    { name: "About Us", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Private Events", href: "#events" },
    { name: "Amenities", href: "#amenities" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const headerOffset = 90;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header 
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? "bg-emerald-deep/95 border-b border-emerald-gold/20 shadow-xl backdrop-blur-md py-3" 
          : "bg-gradient-to-b from-stone-950/80 via-stone-950/40 to-transparent py-5"
      }`}
    >
      {/* Upper bar: Valet Alert */}
      {!isScrolled && (
        <div className="hidden md:flex justify-between items-center max-w-7xl mx-auto px-6 mb-2 text-[11px] text-stone-300 font-mono tracking-widest uppercase">
          <div className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-gold" />
            <span>Complimentary Valet Parking Daily</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="tel:319-354-1642" className="hover:text-emerald-gold transition-colors flex items-center gap-1">
              <Phone className="w-3 h-3 text-emerald-gold" /> 319-354-1642
            </a>
            <span className="text-stone-600">|</span>
            <span className="text-emerald-gold-light font-medium">Fine Dining Iowa City</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo and Branding */}
        <a 
          href="#welcome" 
          onClick={(e) => handleLinkClick(e, "#welcome")}
          className="flex items-center gap-3 group focus:outline-none focus:ring-1 focus:ring-emerald-gold rounded-lg p-1"
          aria-label="Orchard Green home page"
        >
          {/* Custom Stylized Monogram Graphic */}
          <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-deep to-emerald-deep/80 flex items-center justify-center border border-emerald-gold/35 shadow-inner group-hover:border-emerald-gold transition-colors duration-300">
            <span className="font-serif font-semibold text-lg text-emerald-gold group-hover:text-white transition-colors duration-300">OG</span>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-gold" />
          </div>
          <div>
            <span className="block font-serif text-lg md:text-xl font-bold tracking-wider text-white uppercase group-hover:text-emerald-gold-light transition-colors duration-300">
              Orchard Green
            </span>
            <span className="block text-[9px] uppercase tracking-widest text-emerald-gold font-mono">
              Restaurant & Lounge
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="relative py-2 text-xs uppercase tracking-widest font-medium text-stone-300 hover:text-white transition-colors duration-200 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-gold transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Action Button & Menu Button */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onOpenBooking}
            className="hidden sm:flex items-center gap-2 bg-emerald-gold hover:bg-white hover:text-stone-950 text-stone-950 font-semibold text-xs uppercase tracking-widest py-3 px-5 rounded-full shadow-lg hover:shadow-emerald-gold/20 transition-all duration-300 border border-emerald-gold hover:scale-102 cursor-pointer"
            aria-label="Reserve your table at Orchard Green"
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>Reserve Table</span>
          </button>

          {/* Mobile Menu Trigger */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-stone-300 hover:text-white p-2 rounded-lg hover:bg-white/5 transition-colors focus:outline-none focus:ring-1 focus:ring-emerald-gold"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full inset-x-0 bg-stone-950 border-b border-stone-800 shadow-2xl py-6 px-6 flex flex-col gap-6 animate-slide-up">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block py-2 text-sm uppercase tracking-widest font-medium text-stone-300 hover:text-emerald-gold transition-colors duration-200"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-stone-900 flex flex-col gap-4">
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="flex items-center justify-center gap-2 bg-emerald-gold hover:bg-white text-stone-950 font-bold text-xs uppercase tracking-widest py-3.5 px-6 rounded-lg transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Table Reservation</span>
            </button>
            
            <a 
              href="tel:319-354-1642" 
              className="flex items-center justify-center gap-2 text-stone-400 hover:text-white text-xs font-mono py-2"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-gold" />
              <span>Call 319-354-1642</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
