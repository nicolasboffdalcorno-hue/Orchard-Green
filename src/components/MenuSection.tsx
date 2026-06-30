import { useState } from "react";
import { MENU_CATEGORIES, POPULAR_DISHES } from "../data";
import { Star, Mail, Award, Beer, Compass, ChevronRight, Sparkles } from "lucide-react";

export default function MenuSection() {
  // We'll group the categories into major tabs to avoid UI clutter
  const menuGroups = [
    {
      id: "dinner",
      label: "Fine Dining Dinner",
      categories: ["appetizers", "boards", "soups-salads", "entrees", "vegetarian"]
    },
    {
      id: "lounge",
      label: "Downstairs Lounge",
      categories: ["lounge-small-plates", "happy-hour", "lounge-specials"]
    },
    {
      id: "sweet-kids",
      label: "Desserts & Children",
      categories: ["desserts", "children"]
    }
  ];

  const [activeGroup, setActiveGroup] = useState("dinner");
  const [activeCategory, setActiveCategory] = useState("appetizers");

  // Handle switching groups to auto-select first category in group
  const handleGroupChange = (groupId: string) => {
    setActiveGroup(groupId);
    const group = menuGroups.find(g => g.id === groupId);
    if (group && group.categories.length > 0) {
      setActiveCategory(group.categories[0]);
    }
  };

  const selectedCategoryData = MENU_CATEGORIES.find(cat => cat.id === activeCategory);
  const currentGroupCategories = menuGroups.find(g => g.id === activeGroup)?.categories || [];

  return (
    <section id="menu" className="py-24 bg-stone-950 text-stone-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-emerald-gold font-bold font-mono">
            Gastronomic Excellence
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-1">
            Our Seasonal Menu
          </h2>
          <div className="h-1 w-20 bg-emerald-gold mx-auto mt-4" />
          <p className="text-stone-400 text-sm mt-3 font-light">
            Each recipe is structurally designed and cooked to highlight the natural purity of local produce, 
            combining timeless Mediterranean concepts with progressive American flair.
          </p>
        </div>

        {/* 1. Feature Highlights Section ("Mais Pedidos") */}
        <div className="mb-24">
          <div className="flex items-center gap-2 mb-8 justify-center lg:justify-start">
            <Award className="w-5 h-5 text-emerald-gold" />
            <h3 className="font-serif text-xl md:text-2xl font-bold text-white uppercase tracking-wider">
              Chef's Featured Masterpieces
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {POPULAR_DISHES.map((dish, idx) => (
              <div 
                key={idx} 
                className="bg-stone-900 border border-stone-800/80 rounded-2xl overflow-hidden shadow-xl group hover:border-emerald-gold/45 transition-all duration-300 flex flex-col h-full"
              >
                {/* Image Container with Hover zoom */}
                <div className="relative aspect-3/4 overflow-hidden bg-stone-950">
                  <img 
                    src={dish.imageUrl} 
                    alt={dish.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-500 filter brightness-95"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-stone-950/80 backdrop-blur px-3 py-1 rounded-full border border-emerald-gold/30 text-xs font-serif font-bold text-emerald-gold">
                    {dish.price}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent p-4 pt-12" />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col justify-between flex-1 space-y-3">
                  <div>
                    <h4 className="font-serif text-base font-semibold text-white tracking-wide group-hover:text-emerald-gold-light transition-colors">
                      {dish.name}
                    </h4>
                    <p className="text-stone-400 text-[11px] leading-relaxed mt-1.5 font-light">
                      {dish.description}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-1.5 text-[9px] uppercase font-mono text-emerald-gold tracking-widest pt-2 border-t border-stone-800">
                    <Sparkles className="w-3 h-3 text-emerald-gold" />
                    <span>Highly Recommended</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Interactive Interactive Menu Browser */}
        <div className="bg-stone-900/60 border border-stone-800 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden backdrop-blur-sm">
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-emerald-deep/5 rounded-full filter blur-2xl" />
          
          {/* Menu Main Tab Groups */}
          <div className="flex flex-wrap items-center justify-center gap-3 border-b border-stone-800 pb-6 mb-8">
            {menuGroups.map((group) => (
              <button
                key={group.id}
                onClick={() => handleGroupChange(group.id)}
                className={`py-2 px-5 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300 border cursor-pointer ${
                  activeGroup === group.id
                    ? "bg-emerald-gold text-stone-950 border-emerald-gold"
                    : "bg-stone-950/50 text-stone-400 border-stone-800 hover:border-stone-700 hover:text-white"
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>

          {/* Sub-Category Tags of Active Group */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {MENU_CATEGORIES.filter(cat => currentGroupCategories.includes(cat.id)).map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`py-1.5 px-4 rounded-lg text-[10px] md:text-xs font-medium uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-emerald-deep text-white shadow-inner border border-emerald-gold/30"
                    : "bg-stone-950/30 text-stone-400 border border-transparent hover:bg-stone-950/60 hover:text-stone-200"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Note / Disclaimer for specific active category */}
          {selectedCategoryData?.note && (
            <div className="mb-6 p-3 bg-emerald-deep/10 border border-emerald-deep/20 rounded-xl text-center text-xs text-emerald-gold-light max-w-2xl mx-auto">
              {selectedCategoryData.note}
            </div>
          )}

          {/* Category Items List Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6 pt-4 min-h-[300px]">
            {selectedCategoryData?.items.map((item, index) => (
              <div 
                key={index}
                className="group p-4 rounded-xl hover:bg-stone-900/80 transition-all duration-200 flex flex-col justify-between border border-transparent hover:border-stone-800"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="font-serif text-sm md:text-base font-semibold text-white group-hover:text-emerald-gold-light transition-colors flex items-center gap-2">
                    <span>{item.name}</span>
                    {item.isPopular && (
                      <span className="inline-flex items-center gap-0.5 bg-emerald-deep/60 text-emerald-gold border border-emerald-gold/20 text-[9px] px-1.5 py-0.5 rounded-full font-mono uppercase font-bold tracking-wider">
                        <Star className="w-2.5 h-2.5 fill-emerald-gold stroke-emerald-gold" />
                        <span>Favorite</span>
                      </span>
                    )}
                  </h4>
                  <span className="font-mono text-xs md:text-sm font-semibold text-emerald-gold">
                    {item.price}
                  </span>
                </div>
                
                {item.description && (
                  <p className="text-stone-400 text-xs mt-1.5 leading-relaxed font-light">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Special warnings of Lounge Specials / Happy Hour */}
          {(activeCategory === "happy-hour" || activeCategory === "lounge-specials") && (
            <div className="mt-12 pt-6 border-t border-stone-800 text-center text-xs text-stone-500">
              <p>* Lounge promotions are available for <strong>Dine-in only</strong> inside our downstairs lounge facility.</p>
              <p className="mt-1">Beverage specials and pricing may vary with seasonal updates.</p>
            </div>
          )}

          {/* Footer party inquiry call to action */}
          <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-stone-400">
              * Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.
            </span>
            <a 
              href="mailto:orchardgreenrestaurant@gmail.com"
              className="flex items-center gap-1.5 text-xs text-emerald-gold hover:text-white transition-colors duration-200 shrink-0 uppercase tracking-widest font-mono font-bold"
            >
              <Mail className="w-4 h-4 text-emerald-gold" />
              <span>Menu Inquiry: orchardgreenrestaurant@gmail.com</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
