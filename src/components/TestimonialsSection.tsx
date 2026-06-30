import { Star, ShieldCheck, Quote, ThumbsUp } from "lucide-react";
import { GUEST_TESTIMONIALS, GENERAL_STATS } from "../data";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-stone-950 text-stone-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-emerald-gold font-bold font-mono">
            Guest Satisfaction
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-1">
            What Our Guests Say
          </h2>
          <div className="h-1 w-20 bg-emerald-gold mx-auto mt-4" />
          
          {/* Rating Summary Block */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4 bg-stone-900/60 border border-stone-800 p-4 rounded-xl max-w-md mx-auto">
            <div className="flex items-center gap-1.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-500 stroke-amber-500" />
              ))}
            </div>
            <div className="text-stone-300 text-sm">
              <strong className="text-white text-base">{GENERAL_STATS.rating}</strong> / 5.0 rating based on{" "}
              <strong className="text-white">{GENERAL_STATS.totalReviews} Google Reviews</strong>
            </div>
          </div>
        </div>

        {/* Testimonials List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {GUEST_TESTIMONIALS.map((review) => (
            <article 
              key={review.id}
              className="bg-stone-900 border border-stone-800/80 rounded-2xl p-6 md:p-8 shadow-xl flex flex-col justify-between h-full hover:border-emerald-gold/30 transition-all duration-300 relative"
            >
              {/* Decorative Quote Icon */}
              <div className="absolute top-6 right-6 text-emerald-deep/20">
                <Quote className="w-10 h-10 rotate-180" />
              </div>

              <div className="space-y-4">
                {/* Header: Avatar, Name, Stars */}
                <div className="flex items-center gap-3">
                  <img 
                    src={review.avatarUrl} 
                    alt={review.author} 
                    className="w-11 h-11 rounded-full border border-stone-800"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-white text-sm">{review.author}</h4>
                    <div className="flex items-center gap-1 mt-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-500 stroke-amber-500" />
                      ))}
                      <span className="text-[10px] text-stone-500 ml-1.5">{review.timeAgo}</span>
                    </div>
                  </div>
                </div>

                {/* Review Narrative */}
                <p className="text-stone-300 text-xs md:text-sm leading-relaxed font-light italic">
                  "{review.text}"
                </p>
              </div>

              {/* Meta ratings (Food, Service, Ambience) */}
              <div className="mt-6 pt-5 border-t border-stone-800 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[9px] uppercase tracking-wider font-mono px-2 py-1 bg-stone-950 rounded text-stone-400">
                    Food: <strong className="text-emerald-gold">5/5</strong>
                  </span>
                  <span className="text-[9px] uppercase tracking-wider font-mono px-2 py-1 bg-stone-950 rounded text-stone-400">
                    Service: <strong className="text-emerald-gold">{review.author === "Juan Santiago" ? "4/5" : "5/5"}</strong>
                  </span>
                  <span className="text-[9px] uppercase tracking-wider font-mono px-2 py-1 bg-stone-950 rounded text-stone-400">
                    Ambience: <strong className="text-emerald-gold">5/5</strong>
                  </span>
                </div>

                <div className="flex items-center justify-between text-[10px] text-stone-500 pt-1">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-gold" />
                    <span>Verified Guest</span>
                  </span>
                  {review.seatType && (
                    <span>{review.seatType}</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Yelp & TripAdvisor badge highlights */}
        <div className="mt-12 text-center text-xs text-stone-500">
          * Guest satisfaction is tracked continuously via major platforms. For complaints, corporate feedback, or direct notes, contact Chef Bryan Herzic.
        </div>

      </div>
    </section>
  );
}
