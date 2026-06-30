import { MapPin, Phone, Mail, Globe, Facebook, Sparkles, Navigation } from "lucide-react";
import { GENERAL_STATS } from "../data";

export default function ContactSection() {
  const facebookProfilePic = "https://scontent-gru2-2.xx.fbcdn.net/v/t39.30808-1/277590609_391089869685979_7235035239722521896_n.jpg?stp=dst-jpg_tt6&cstp=mx958x959&ctp=s200x200&_nc_cat=106&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=8W6DTzU7h4kQ7kNvwEdMZMd&_nc_oc=AdoKfWrwm10jYLtL7jBeLZEIRhjuEvvs2s4nv9jqv2M_-C1_UNgN5MLTTrpFr2hi1Lagg5jGT8TM3GKD7KliCboY&_nc_zt=24&_nc_ht=scontent-gru2-2.xx&_nc_gid=GUSvIjKw6o3WY5atuW6l6w&_nc_ss=7b2a8&oh=00_Af-WiLsKJSVlMH2AaOmtadivxImP-pbiXZ2Sx4JolztcRg&oe=6A47632C";

  return (
    <section id="contact" className="py-24 bg-stone-50 text-stone-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-emerald-deep font-bold font-mono">
            Location & Access
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-stone-950 mt-1">
            Visit Orchard Green
          </h2>
          <div className="h-1 w-20 bg-emerald-deep mx-auto mt-4" />
          <p className="text-stone-600 text-sm mt-3 font-light">
            Conveniently situated in Iowa City with complimentary professional valet parking available every day.
          </p>
        </div>

        {/* Info & Map Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Details & Hours Card */}
          <div className="lg:col-span-5 bg-white border border-stone-200 shadow-xl rounded-2xl p-6 md:p-8 flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              <h3 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-100 pb-3">
                Contact Information
              </h3>

              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-deep shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs uppercase font-mono text-stone-500 font-semibold tracking-wider">Our Address</h4>
                    <p className="text-xs md:text-sm text-stone-800 mt-1 leading-relaxed">
                      521 S. Gilbert Street, <br />
                      Iowa City, IA, 52240
                    </p>
                    <a 
                      href="https://maps.google.com/?q=Orchard+Green+Restaurant+and+Lounge+521+S+Gilbert+St+Iowa+City+IA+52240"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-deep hover:underline mt-1 font-semibold"
                    >
                      <Navigation className="w-3 h-3" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-emerald-deep shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs uppercase font-mono text-stone-500 font-semibold tracking-wider">Telephone</h4>
                    <a 
                      href="tel:319-354-1642"
                      className="text-xs md:text-sm text-stone-800 hover:text-emerald-deep transition-colors font-semibold mt-1 block"
                    >
                      +1 (319) 354-1642
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-emerald-deep shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs uppercase font-mono text-stone-500 font-semibold tracking-wider">Email Inquiry</h4>
                    <a 
                      href="mailto:orchardgreenrestaurant@gmail.com"
                      className="text-xs md:text-sm text-stone-800 hover:text-emerald-deep transition-colors mt-1 block"
                    >
                      orchardgreenrestaurant@gmail.com
                    </a>
                  </div>
                </div>

                {/* Website */}
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-emerald-deep shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs uppercase font-mono text-stone-500 font-semibold tracking-wider">Website</h4>
                    <a 
                      href="https://www.orchardgreenrestaurant.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs md:text-sm text-stone-800 hover:text-emerald-deep transition-colors mt-1 block"
                    >
                      {GENERAL_STATS.web}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Badge */}
            <div className="pt-6 border-t border-stone-100 flex items-center gap-4">
              <img 
                src={facebookProfilePic} 
                alt="Orchard Green Facebook Profile" 
                className="w-12 h-12 rounded-full border border-stone-200 shadow-inner shrink-0"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1">
                <span className="text-[10px] uppercase font-mono text-stone-500 font-semibold block">Join Our Community</span>
                <a 
                  href="https://www.facebook.com/p/Orchard-Green-Restaurant-Lounge-100063546733979/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-deep hover:text-emerald-gold-dark font-serif font-bold mt-1 transition-colors"
                >
                  <Facebook className="w-4 h-4 fill-emerald-deep text-white" />
                  <span>Connect on Facebook</span>
                </a>
              </div>
            </div>

          </div>

          {/* Interactive Nested Iframe Map */}
          <div className="lg:col-span-7 bg-white border border-stone-200 shadow-xl rounded-2xl overflow-hidden p-3 min-h-[400px] flex flex-col justify-between">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2975.2497678518973!2d-91.5317772!3d41.655811799999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87e441ee45ca6ef7%3A0xc3b8a3e7efce1bc3!2sOrchard%20Green%20Restaurant%20and%20Lounge!5e0!3m2!1sen!2sus!4v1719600000000!5m2!1sen!2sus" 
              className="w-full h-full rounded-xl border border-stone-150 min-h-[350px] lg:min-h-0 flex-1"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Orchard Green Restaurant location map"
            />
            
            <div className="flex items-center gap-2 px-3 pt-3 text-[10px] text-stone-500 font-mono uppercase justify-between">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-emerald-gold" />
                <span>Downtown Iowa City Adjacent</span>
              </span>
              <span>Complimentary Valet Everyday</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
