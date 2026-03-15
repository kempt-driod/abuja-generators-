import { Link } from "wouter";
import { Zap, Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui-elements";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group inline-flex">
              <div className="bg-primary p-2 rounded-xl text-white">
                <Zap size={24} fill="currentColor" />
              </div>
              <div>
                <h2 className="text-xl font-display font-bold leading-none text-white">
                  PowerFix
                </h2>
                <span className="text-[10px] font-bold tracking-widest uppercase text-primary">
                  Generators
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Abuja's most trusted generator repair and maintenance service. We keep your power running so your business and home never stay in the dark.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg">Quick Links</h3>
            <ul className="space-y-4">
              {[
                { name: "Home", path: "/" },
                { name: "Our Services", path: "/services" },
                { name: "About Us", path: "/about" },
                { name: "Contact & Booking", path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.path}
                    className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2 text-sm"
                  >
                    <ArrowRight size={14} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg">Our Services</h3>
            <ul className="space-y-4">
              {["Emergency Repairs", "Preventive Maintenance", "Generator Installation", "Engine Overhaul", "Genuine Spare Parts"].map((service) => (
                <li key={service} className="text-slate-400 text-sm flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span>Plot 15, Wuse Zone 5,<br/>Abuja, FCT, Nigeria</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Phone size={18} className="text-primary shrink-0" />
                <a href="tel:+2347068860840" className="hover:text-white transition-colors">
                  07068860840
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail size={18} className="text-primary shrink-0" />
                <a href="mailto:info@powerfixgenerators.ng" className="hover:text-white transition-colors">
                  info@powerfix.ng
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <Clock size={18} className="text-primary shrink-0 mt-0.5" />
                <span>Mon-Sat: 7:00 AM - 7:00 PM<br/><span className="text-primary font-semibold">24/7 Emergency Service</span></span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} PowerFix Generators Abuja. All rights reserved.
          </p>
          <div className="flex gap-4">
            {/* Social placeholders */}
            {['Facebook', 'Twitter', 'Instagram'].map(social => (
              <a key={social} href="#" className="text-slate-500 hover:text-white text-sm transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
