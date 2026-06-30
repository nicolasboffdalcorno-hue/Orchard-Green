import React from "react";
import { Phone, Mail, MapPin, Sparkles, Navigation } from "lucide-react";
import { GENERAL_STATS } from "../data";

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const currentYear = 2026; // Set as specified by user metadata/requirements

  const footerLinks = [
    { name: "Welcome", href: "#welcome" },
    { name: "About Us", href: "#about" },
    { name: "Our Menu", href: "#menu" },
    { name: "Weddings & Private Events", href: "#events" },
    { name: "Amenities & Comforts", href: "#amenities" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact & Location", href: "#contact" }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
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
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-900 pt-16 pb-8 font-light relative overflow-hidden">
      {/* Absolute background accent */}
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-deep/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
        
        {/* Brand Information */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-deep flex items-center justify-center border border-emerald-gold/30">
              <span className="font-serif font-semibold text-sm text-emerald-gold">OG</span>
            </div>
            <div>
              <span className="block font-serif text-base font-bold tracking-wider text-white uppercase">
                Orchard Green
              </span>
              <span className="block text-[8px] uppercase tracking-widest text-emerald-gold font-mono">
                Restaurant & Lounge
              </span>
            </div>
          </div>
          
          <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
            Fusing Midwestern freshness with Mediterranean culinary roots, Owner/Executive Chef Bryan Herzic invites you to Iowa City's premier fine dining establishment.
          </p>

          <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono text-emerald-gold tracking-widest font-semibold pt-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Complimentary Valet Parking</span>
          </div>
        </div>

        {/* Useful Navigation Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs uppercase font-mono text-white font-semibold tracking-wider border-b border-stone-900 pb-2">
            Navigation Links
          </h4>
          <ul className="space-y-2 text-xs">
            {footerLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="hover:text-emerald-gold-light transition-colors duration-200 block"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Direct Contact Info */}
        <div className="md:col-span-5 space-y-4">
          <h4 className="text-xs uppercase font-mono text-white font-semibold tracking-wider border-b border-stone-900 pb-2">
            Connect With Us
          </h4>
          
          <ul className="space-y-3 text-xs">
            {/* Address */}
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-emerald-gold shrink-0 mt-0.5" />
              <span>
                521 S. Gilbert Street, <br />
                Iowa City, IA, 52240, United States
              </span>
            </li>
            
            {/* Phone */}
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-emerald-gold shrink-0" />
              <a href="tel:319-354-1642" className="hover:text-white transition-colors">
                +1 (319) 354-1642
              </a>
            </li>

            {/* Email */}
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-emerald-gold shrink-0" />
              <a href="mailto:orchardgreenrestaurant@gmail.com" className="hover:text-white transition-colors">
                orchardgreenrestaurant@gmail.com
              </a>
            </li>
          </ul>

          <div className="pt-2">
            <button 
              onClick={onOpenBooking}
              className="w-full sm:w-auto py-2.5 px-5 rounded-lg border border-emerald-gold hover:bg-emerald-gold hover:text-stone-950 text-emerald-gold text-xs font-semibold uppercase tracking-widest transition-all duration-300 text-center cursor-pointer"
            >
              Reserve Table Online
            </button>
          </div>
        </div>

      </div>

      {/* Copyright Notice */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
        <div>
          <span>© {currentYear} Orchard Green. All rights reserved. </span>
          <span className="hidden sm:inline">|</span>
          <span className="block sm:inline sm:ml-1 text-stone-600">Premium Fine Dining & Lounge in Iowa City, Iowa.</span>
        </div>
        
        <div className="flex gap-4">
          <a href="#welcome" onClick={(e) => handleLinkClick(e, "#welcome")} className="hover:text-stone-300">Back to Top</a>
          <span>•</span>
          <a href="https://www.facebook.com/p/Orchard-Green-Restaurant-Lounge-100063546733979/" target="_blank" rel="noopener noreferrer" className="hover:text-stone-300">Facebook Page</a>
        </div>
      </div>
    </footer>
  );
}
