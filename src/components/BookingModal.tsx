import React, { useState } from "react";
import { X, Calendar, Clock, Users, Coffee, CheckCircle, AlertTriangle } from "lucide-react";
import { CLOSURE_NOTICES } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState("2026-06-30");
  const [time, setTime] = useState("18:30");
  const [guests, setGuests] = useState("2");
  const [area, setArea] = useState("Dining Room");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [hasValet, setHasValet] = useState(true);

  // Check if date has a closure notice
  const getClosureNotice = () => {
    if (!date) return null;
    
    // Parse selected date to check month & day
    // Selected format: YYYY-MM-DD
    const parts = date.split("-");
    if (parts.length < 3) return null;
    const selectedYear = parts[0];
    const selectedMonth = parseInt(parts[1], 10);
    const selectedDay = parseInt(parts[2], 10);

    // Map month number to word
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const monthWord = months[selectedMonth - 1];

    // Find if there is a match in CLOSURE_NOTICES
    // Closure notice format example: "Friday, June 5" or "Saturday, June 13"
    return CLOSURE_NOTICES.find(notice => {
      const noticeStr = notice.date.toLowerCase();
      const matchMonth = noticeStr.includes(monthWord.toLowerCase());
      const matchDay = noticeStr.endsWith(` ${selectedDay}`) || noticeStr.includes(` ${selectedDay} `) || noticeStr.includes(` ${selectedDay},`);
      
      // If it's a full venue closure, warn no bookings.
      // If it's a lounge closure, warn if area is "Lounge".
      if (matchMonth && matchDay) {
        if (notice.facility.toLowerCase().includes("lounge") && area === "Lounge") {
          return true;
        }
        if (notice.facility.toLowerCase().includes("orchard green") || notice.facility.toLowerCase().includes("full venue")) {
          return true;
        }
      }
      return false;
    });
  };

  const closureWarning = getClosureNotice();

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (closureWarning && !closureWarning.facility.toLowerCase().includes("lounge")) {
        // block next step if full venue is closed
        return;
      }
      setStep(2);
    } else {
      // Complete booking
      // Save booking to localStorage for persistence
      const bookingData = {
        id: "OG-" + Math.floor(1000 + Math.random() * 9000),
        date,
        time,
        guests,
        area,
        name,
        email,
        phone,
        notes,
        hasValet,
        bookedAt: new Date().toISOString()
      };
      
      const existingBookings = JSON.parse(localStorage.getItem("og_bookings") || "[]");
      existingBookings.push(bookingData);
      localStorage.setItem("og_bookings", JSON.stringify(existingBookings));
      
      setStep(3);
    }
  };

  const handleReset = () => {
    setStep(1);
    setDate("2026-06-30");
    setTime("18:30");
    setGuests("2");
    setArea("Dining Room");
    setName("");
    setEmail("");
    setPhone("");
    setNotes("");
    setHasValet(true);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-stone-950/70 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-stone-900 border border-stone-800 text-stone-100 shadow-2xl">
        {/* Gold Border Accent */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-gold to-emerald-gold-dark" />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-100 p-1.5 rounded-full hover:bg-stone-800 transition-colors duration-200"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8">
          {step === 1 && (
            <form onSubmit={handleNext}>
              <div className="text-center mb-6">
                <span className="text-xs uppercase tracking-widest text-emerald-gold font-medium">Fine Dining Experience</span>
                <h3 className="text-2xl font-serif text-white mt-1">Reserve Your Table</h3>
                <p className="text-stone-400 text-sm mt-1">Complimentary valet parking available for all guests</p>
              </div>

              {/* Progress Indicator */}
              <div className="flex items-center justify-center gap-2 mb-6 text-xs text-stone-400">
                <span className="px-2 py-1 rounded bg-emerald-deep text-emerald-gold font-medium">1. Select Details</span>
                <span className="w-4 h-px bg-stone-700" />
                <span className="px-2 py-1 rounded">2. Your Contact</span>
                <span className="w-4 h-px bg-stone-700" />
                <span className="px-2 py-1 rounded">3. Confirmed</span>
              </div>

              <div className="space-y-4">
                {/* Date Selection */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1.5">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-gold" />
                    <input 
                      type="date" 
                      required
                      min="2026-06-28"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-emerald-gold focus:ring-1 focus:ring-emerald-gold"
                    />
                  </div>
                </div>

                {/* Time & Guests Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1.5">Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-gold" />
                      <select 
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-emerald-gold focus:ring-1 focus:ring-emerald-gold appearance-none"
                      >
                        <option value="17:00">5:00 PM (Last seating)</option>
                        <option value="17:30">5:30 PM</option>
                        <option value="18:00">6:00 PM</option>
                        <option value="18:30">6:30 PM</option>
                        <option value="19:00">7:00 PM</option>
                        <option value="19:30">7:30 PM</option>
                        <option value="20:00">8:00 PM</option>
                        <option value="20:30">8:30 PM</option>
                        <option value="20:45">8:45 PM (Last seating Sun-Thu)</option>
                        <option value="21:00">9:00 PM (Lounge/Fri-Sat only)</option>
                        <option value="21:30">9:30 PM (Lounge/Fri-Sat only)</option>
                        <option value="21:45">9:45 PM (Last seating Fri-Sat)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1.5">Guests</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-gold" />
                      <select 
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-emerald-gold focus:ring-1 focus:ring-emerald-gold appearance-none"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5">5 Guests</option>
                        <option value="6">6 Guests</option>
                        <option value="7">7 Guests</option>
                        <option value="8">8 Guests (Large Group)</option>
                        <option value="10">10+ Guests (Contact Us)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Atmosphere Preference */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1.5">Preferred Seating Area</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setArea("Dining Room")}
                      className={`py-3 px-4 rounded-lg border text-sm font-medium transition-all flex flex-col items-center gap-1 ${
                        area === "Dining Room" 
                          ? "border-emerald-gold bg-emerald-deep/20 text-white" 
                          : "border-stone-800 bg-stone-950/50 text-stone-400 hover:border-stone-700"
                      }`}
                    >
                      <span className="text-white">Main Dining Room</span>
                      <span className="text-[10px] text-stone-400 font-normal">Towering ceilings & elegant setup</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setArea("Lounge")}
                      className={`py-3 px-4 rounded-lg border text-sm font-medium transition-all flex flex-col items-center gap-1 ${
                        area === "Lounge" 
                          ? "border-emerald-gold bg-emerald-deep/20 text-white" 
                          : "border-stone-800 bg-stone-950/50 text-stone-400 hover:border-stone-700"
                      }`}
                    >
                      <span className="text-white">Downstairs Lounge</span>
                      <span className="text-[10px] text-stone-400 font-normal">Intimate speakeasy atmosphere</span>
                    </button>
                  </div>
                </div>

                {/* Intelligent Closure warnings to prevent booking conflicts */}
                {closureWarning && (
                  <div className="p-3 bg-red-950/40 border border-red-900 rounded-lg text-xs flex items-start gap-2 text-red-200">
                    <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold">Notice: Facility Closed</p>
                      <p className="mt-0.5">
                        On <strong className="text-white">{closureWarning.date}</strong>, the <strong className="text-white">{closureWarning.facility}</strong> is closed for a private event.
                      </p>
                      {closureWarning.facility.toLowerCase().includes("lounge") ? (
                        <p className="mt-1 text-emerald-gold-light">
                          * Please change your area to <strong>Main Dining Room</strong> to continue booking.
                        </p>
                      ) : (
                        <p className="mt-1 text-red-300">
                          * The full venue is closed on this date. Please select another evening.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-between items-center">
                <span className="text-xs text-stone-400">Complimentary Valet Parking included</span>
                <button
                  type="submit"
                  disabled={!!closureWarning && !closureWarning.facility.toLowerCase().includes("lounge")}
                  className={`py-2.5 px-6 rounded-lg text-sm font-semibold tracking-wide transition-all ${
                    closureWarning && !closureWarning.facility.toLowerCase().includes("lounge")
                      ? "bg-stone-800 text-stone-500 cursor-not-allowed"
                      : "bg-emerald-gold text-stone-950 hover:bg-white hover:scale-102 cursor-pointer"
                  }`}
                >
                  Continue to Contact
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleNext}>
              <div className="text-center mb-6">
                <span className="text-xs uppercase tracking-widest text-emerald-gold font-medium">Step 2 of 2</span>
                <h3 className="text-2xl font-serif text-white mt-1">Contact Information</h3>
                <p className="text-stone-400 text-sm mt-1">
                  Selected: {area} on {new Date(date + "T00:00:00").toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'})} at {time} ({guests} {parseInt(guests) === 1 ? 'Guest' : 'Guests'})
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="flex items-center justify-center gap-2 mb-6 text-xs text-stone-400">
                <span className="px-2 py-1 rounded bg-stone-800">1. Select Details</span>
                <span className="w-4 h-px bg-stone-700" />
                <span className="px-2 py-1 rounded bg-emerald-deep text-emerald-gold font-medium">2. Your Contact</span>
                <span className="w-4 h-px bg-stone-700" />
                <span className="px-2 py-1 rounded">3. Confirmed</span>
              </div>

              <div className="space-y-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="E.g., Julian Vance"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-lg py-2.5 px-4 text-sm text-white focus:outline-none focus:border-emerald-gold focus:ring-1 focus:ring-emerald-gold"
                  />
                </div>

                {/* Email and Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1">Email</label>
                    <input 
                      type="email" 
                      required
                      placeholder="E.g., julian@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-lg py-2.5 px-4 text-sm text-white focus:outline-none focus:border-emerald-gold focus:ring-1 focus:ring-emerald-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="E.g., 319-555-0199"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-lg py-2.5 px-4 text-sm text-white focus:outline-none focus:border-emerald-gold focus:ring-1 focus:ring-emerald-gold"
                    />
                  </div>
                </div>

                {/* Special Notes */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-stone-300 font-medium mb-1">Special Occasion / Dietary Notes (Optional)</label>
                  <textarea 
                    rows={2}
                    placeholder="E.g., Anniversary dinner, gluten-free accommodations..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-lg py-2 px-4 text-sm text-white focus:outline-none focus:border-emerald-gold focus:ring-1 focus:ring-emerald-gold resize-none"
                  />
                </div>

                {/* Valet Toggle */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-stone-950/50 border border-stone-800">
                  <div>
                    <p className="text-xs font-semibold text-stone-200">Complimentary Valet Parking</p>
                    <p className="text-[10px] text-stone-400">Include complimentary professional valet parking for your vehicle.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={hasValet}
                    onChange={(e) => setHasValet(e.target.checked)}
                    className="w-4 h-4 text-emerald-gold bg-stone-900 border-stone-700 rounded focus:ring-emerald-gold accent-emerald-gold"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="py-2.5 px-4 rounded-lg text-sm font-semibold border border-stone-700 text-stone-300 hover:bg-stone-800 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-6 rounded-lg text-sm font-semibold tracking-wide bg-emerald-gold text-stone-950 hover:bg-white hover:scale-102 transition-all cursor-pointer"
                >
                  Confirm Table Booking
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center py-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-deep/20 text-emerald-gold border border-emerald-gold/30 mb-4">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif text-white">Table Reserved Successfully</h3>
              <p className="text-emerald-gold-light text-sm mt-1 font-medium">Your experience at Orchard Green is secured.</p>
              
              {/* Receipt Summary */}
              <div className="my-6 p-4 rounded-xl bg-stone-950/80 border border-stone-800 text-left space-y-3">
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-xs text-stone-400">Guest Name</span>
                  <span className="text-xs text-white font-semibold">{name}</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-xs text-stone-400">Party Size</span>
                  <span className="text-xs text-white font-semibold">{guests} {parseInt(guests) === 1 ? 'Guest' : 'Guests'}</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-xs text-stone-400">Atmosphere</span>
                  <span className="text-xs text-white font-semibold">{area}</span>
                </div>
                <div className="flex justify-between border-b border-stone-800 pb-2">
                  <span className="text-xs text-stone-400">Date & Time</span>
                  <span className="text-xs text-white font-semibold">
                    {new Date(date + "T00:00:00").toLocaleDateString('en-US', {month: 'long', day: 'numeric', year: 'numeric'})} at {time}
                  </span>
                </div>
                {hasValet && (
                  <div className="flex justify-between border-b border-stone-800 pb-2 text-[11px]">
                    <span className="text-stone-400">Valet Services</span>
                    <span className="text-emerald-gold-light font-medium">Included (Complimentary)</span>
                  </div>
                )}
                {notes && (
                  <div className="text-[11px] pt-1">
                    <span className="text-stone-400 block">Occasion & Diet notes:</span>
                    <p className="text-stone-200 mt-0.5 italic">"{notes}"</p>
                  </div>
                )}
              </div>

              <p className="text-stone-400 text-xs px-4">
                A confirmation summary has been saved to your session. If you need to make changes or cancel, please email us directly at <span className="text-emerald-gold">orchardgreenrestaurant@gmail.com</span> or call <span className="text-emerald-gold">319-354-1642</span>.
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 w-full py-3 rounded-lg text-sm font-semibold bg-stone-100 text-stone-900 hover:bg-stone-200 transition-colors cursor-pointer"
              >
                Close & Return
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
