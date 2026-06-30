import { ChefHat, Star, Award, MapPin, DollarSign, ExternalLink } from "lucide-react";
import { GENERAL_STATS } from "../data";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-stone-50 text-stone-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* About Orchard Green & Stats Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs uppercase tracking-widest text-emerald-deep font-bold font-mono">
              The Dining Experience
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-stone-950">
              Welcome to Orchard Green
            </h2>
            <div className="h-1 w-20 bg-emerald-deep" />
            
            <p className="text-stone-700 leading-relaxed text-sm md:text-base font-light">
              Orchard Green invites you to premier fine dining in Iowa City, with gourmet classics and innovative 
              American-Mediterranean cuisine created by Owner/Executive Chef <strong>Bryan Herzic</strong>. Orchard Green’s bold and natural 
              menu is artistically prepared with fresh, seasonal ingredients.
            </p>
            
            <p className="text-stone-700 leading-relaxed text-sm md:text-base font-light">
              The elegant ambience of the dining room is complemented by a casual and intimate downstairs lounge. With superior staff, local events, live music, hand-picked fine wines, and custom specialty drinks, Orchard Green is familiar, yet unlike anywhere else.
            </p>

            <div className="p-4 rounded-xl bg-emerald-deep/5 border border-emerald-deep/10">
              <p className="text-xs font-semibold text-emerald-deep uppercase tracking-wider">
                Bookings & Large Parties
              </p>
              <p className="text-xs text-stone-600 mt-1">
                For all private bookings, full buyouts, and customized party inquiries, please email us at:{" "}
                <a 
                  href="mailto:orchardgreenrestaurant@gmail.com" 
                  className="text-emerald-deep underline font-semibold hover:text-emerald-gold-dark transition-colors"
                >
                  orchardgreenrestaurant@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Quick Google Overview Card */}
          <div className="lg:col-span-5 bg-white border border-stone-200 shadow-xl rounded-2xl p-6 md:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <h3 className="font-serif text-lg font-bold text-stone-900">Google Registry</h3>
              <span className="flex items-center gap-1 bg-amber-50 text-amber-700 font-bold text-xs py-1 px-2.5 rounded-full border border-amber-200">
                <Star className="w-3.5 h-3.5 fill-amber-500 stroke-amber-500" />
                <span>{GENERAL_STATS.rating} / 5</span>
              </span>
            </div>

            <div className="space-y-4">
              {/* Rating Details */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-deep/5 text-emerald-deep flex items-center justify-center shrink-0 mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">Reputation</h4>
                  <p className="text-xs text-stone-700 mt-0.5">Highly Rated with <strong>{GENERAL_STATS.totalReviews} genuine reviews</strong> online.</p>
                </div>
              </div>

              {/* Price Details */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-deep/5 text-emerald-deep flex items-center justify-center shrink-0 mt-0.5">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">Average Cost</h4>
                  <p className="text-xs text-stone-700 mt-0.5">{GENERAL_STATS.priceRange}</p>
                </div>
              </div>

              {/* Location Details */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-deep/5 text-emerald-deep flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">Address Location</h4>
                  <p className="text-xs text-stone-700 mt-0.5">{GENERAL_STATS.address}</p>
                </div>
              </div>
            </div>

            {/* Quick call badge */}
            <div className="pt-4 border-t border-stone-100 text-center">
              <span className="text-[11px] text-stone-500 block uppercase tracking-widest font-semibold font-mono">
                Secure Reservations
              </span>
              <a 
                href="tel:319-354-1642" 
                className="text-emerald-deep hover:text-emerald-gold-dark font-serif text-lg font-bold block mt-1 transition-colors"
              >
                +1 (319) 354-1642
              </a>
            </div>
          </div>
        </div>

        {/* Meet the Chef Sub-Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center pt-16 border-t border-stone-200">
          
          {/* Chef Image Column */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-emerald-deep rounded-2xl rotate-3 scale-102 opacity-10 group-hover:rotate-1 group-hover:scale-105 transition-all duration-300" />
              <img 
                src="https://orchardgreenrestaurant.com/wp-content/uploads/2014/07/DSC_0915-200x300.jpg" 
                alt="Owner and Executive Chef Bryan Herzic"
                className="relative rounded-2xl shadow-xl w-64 object-cover filter brightness-95"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur px-4 py-2.5 rounded-xl border border-stone-100 shadow-lg text-center">
                <p className="text-xs font-serif font-bold text-stone-900">Bryan Herzic</p>
                <p className="text-[10px] uppercase tracking-widest text-emerald-deep font-bold mt-0.5">Owner & Executive Chef</p>
              </div>
            </div>
          </div>

          {/* Chef Philosophy */}
          <div className="md:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-1.5 text-emerald-deep">
              <ChefHat className="w-5 h-5" />
              <span className="text-xs uppercase tracking-widest font-bold font-mono">Culinary Leadership</span>
            </div>
            
            <h3 className="font-serif text-2xl font-bold text-stone-950">
              Artist of Culinary Balance: Bryan Herzic
            </h3>
            
            <p className="text-stone-700 leading-relaxed text-sm md:text-base font-light">
              Executive Chef and Owner Bryan Herzic stands at the forefront of innovative American-Mediterranean cuisine. He envisions a dynamic culinary space where robust Midwestern classics meet the light, aromatic elements of Southern European cooking.
            </p>
            
            <p className="text-stone-700 leading-relaxed text-sm md:text-base font-light">
              Every creation on our bold menu is constructed around seasonal integrity and natural purity. By sourcing organic greens, day-boat scallops, and artisan meats, Bryan ensures that Orchard Green delivers food that is visually striking, conceptually cohesive, and unforgettable to the palate.
            </p>

            {/* Press / News Callout */}
            <div className="pt-6 border-t border-stone-200">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-stone-400 mb-3">In The News</h4>
              <div className="p-4 rounded-xl bg-stone-900 text-stone-200 border border-stone-800 relative">
                <blockquote className="text-xs italic leading-relaxed text-stone-300">
                  "Orchard Green Restaurant and Lounge is set to elevate the culinary landscape in Iowa City with an ambitious menu fusing fine French foundations with Mediterranean zest..."
                </blockquote>
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-stone-800">
                  <span className="text-[10px] uppercase tracking-widest font-mono text-emerald-gold font-semibold">
                    PRESS-CITIZEN.COM
                  </span>
                  <a 
                    href="#welcome" 
                    className="text-[10px] text-stone-400 hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <span>Read Press Coverage</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
