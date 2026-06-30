import { useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import MenuSection from "./components/MenuSection";
import EventsSection from "./components/EventsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import AmenitiesSection from "./components/AmenitiesSection";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <div className="min-h-screen bg-stone-950 font-sans selection:bg-emerald-deep selection:text-emerald-gold-light antialiased overflow-x-hidden text-stone-300">
      
      {/* Premium Header/Navigation */}
      <Header onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Main Structural content sections */}
      <main>
        {/* Welcome Section (Hero Panel with Hours & Closure announcements) */}
        <HeroSection onOpenBooking={() => setIsBookingOpen(true)} />

        {/* About Orchard Green & Chef Bryan Herzic Section */}
        <AboutSection />

        {/* Interactive Menu Browser & Chef Highlights */}
        <MenuSection />

        {/* Weddings & Private Events Configuration Gallery */}
        <EventsSection />

        {/* Premium Accessibility & Comfort Amenities */}
        <AmenitiesSection />

        {/* Guests Google Testimonials and Ratings Grid */}
        <TestimonialsSection />

        {/* Contact info, social links & responsive nested map */}
        <ContactSection />
      </main>

      {/* Custom Designed Footer */}
      <Footer onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Interactive Booking Reservation Modal system */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />

    </div>
  );
}
