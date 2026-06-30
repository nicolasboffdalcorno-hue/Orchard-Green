import { Accessibility, Flame, CreditCard, Sparkles, Car, ShieldCheck, Heart, Coffee } from "lucide-react";

export default function AmenitiesSection() {
  const amenityCategories = [
    {
      title: "Accessibility",
      icon: <Accessibility className="w-5 h-5 text-emerald-gold" />,
      items: [
        "Wheelchair-accessible main entrance & foyer",
        "Wheelchair-accessible premium restroom facilities",
        "Adaptive table seating arrangements in both dining levels",
        "Assisted entry paths from valet parking drop-off"
      ]
    },
    {
      title: "Atmosphere & Comfort",
      icon: <Flame className="w-5 h-5 text-emerald-gold" />,
      items: [
        "Cozy historic wood fireplace in downstairs lounge",
        "Stunning custom-blown glass lighting & chandeliers",
        "Cloakroom & coat check services",
        "High-fidelity live acoustic music on selected nights",
        "Complimentary secure High-speed Wi-Fi"
      ]
    },
    {
      title: "Premium Parking",
      icon: <Car className="w-5 h-5 text-emerald-gold" />,
      items: [
        "Complimentary professional valet parking available daily",
        "Spacious dedicated off-street customer parking lot",
        "Nearby metered street parking"
      ]
    },
    {
      title: "Culinary Inclusions",
      icon: <Heart className="w-5 h-5 text-emerald-gold" />,
      items: [
        "Extensive vegetarian & organic menu offerings",
        "Gluten-free menu alternatives upon reservation request",
        "Hand-crafted kids' meals (Kids' Tortellini Alfredo)",
        "Organic spirits, artisanal cocktails & fine wine collections"
      ]
    },
    {
      title: "Convenient Amenities",
      icon: <Coffee className="w-5 h-5 text-emerald-gold" />,
      items: [
        "Rich full bar on both dining room and lounge floors",
        "High chairs available for families with infants",
        "Full-scale event catering services & multi-tier custom setups",
        "Comfortable dining room booths & leather lounge chairs"
      ]
    },
    {
      title: "Accepted Payments",
      icon: <CreditCard className="w-5 h-5 text-emerald-gold" />,
      items: [
        "Major Credit Cards (Visa, Mastercard, AMEX, Discover)",
        "Major Debit Cards & Contactless NFC Mobile Payments",
        "Note: We do not accept Iowa City Downtown District or Visa Gift Cards"
      ]
    }
  ];

  return (
    <section id="amenities" className="py-24 bg-stone-900 text-stone-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-emerald-gold font-bold font-mono">
            Commitment to Comfort
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-1">
            Amenities & Comforts
          </h2>
          <div className="h-1 w-20 bg-emerald-gold mx-auto mt-4" />
          <p className="text-stone-400 text-sm mt-3 font-light">
            We are dedicated to creating a safe, comfortable, and seamless dining experience for all guests, 
            blending modern convenience with old-world fine dining service.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenityCategories.map((cat, idx) => (
            <div 
              key={idx}
              className="bg-stone-950/60 border border-stone-800 rounded-2xl p-6 md:p-8 hover:border-emerald-gold/20 transition-all duration-300 flex flex-col space-y-4"
            >
              {/* Category Title */}
              <div className="flex items-center gap-3 border-b border-stone-800 pb-3">
                <div className="p-2 rounded-lg bg-emerald-deep/30 border border-emerald-gold/20">
                  {cat.icon}
                </div>
                <h3 className="font-serif text-lg font-bold text-white tracking-wide">
                  {cat.title}
                </h3>
              </div>

              {/* Items list */}
              <ul className="space-y-2.5 flex-1">
                {cat.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-stone-300 leading-relaxed">
                    <ShieldCheck className="w-4.5 h-4.5 text-emerald-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact reminder */}
        <div className="mt-12 text-center text-xs text-stone-500">
          Have unique physical accessibility requests or specific dietary accommodation questions? <br />
          Contact our front-of-house guest experience team at <span className="text-emerald-gold font-semibold">319-354-1642</span>.
        </div>

      </div>
    </section>
  );
}
