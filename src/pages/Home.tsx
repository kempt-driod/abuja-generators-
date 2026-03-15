import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button, Card } from "@/components/ui-elements";
import { 
  Phone, Wrench, ShieldCheck, Clock, Settings, Zap, 
  CheckCircle, ArrowRight, Star, MapPin 
} from "lucide-react";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative bg-secondary overflow-hidden min-h-[90vh] flex items-center">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-generator.png`} 
            alt="Industrial Generator" 
            className="w-full h-full object-cover object-center opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 lg:py-0">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary font-medium text-sm mb-6 border border-primary/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Abuja's #1 Generator Repair Experts
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight text-balance">
              Never Let Power Outages <span className="text-primary relative whitespace-nowrap">
                Stop You
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="transparent" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg lg:text-xl text-slate-300 mb-10 max-w-xl leading-relaxed">
              Fast, reliable, and professional generator repair and maintenance services across all locations in Abuja. We service Mikano, Honda, Perkins, and more.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button size="lg" className="w-full sm:w-auto text-lg gap-2">
                  <Wrench size={20} />
                  Request Service
                </Button>
              </Link>
              <a href="tel:+2347068860840">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg border-white/30 text-white hover:bg-white/10 gap-2">
                  <Phone size={20} />
                  Call Now: 07068860840
                </Button>
              </a>
            </div>

            <div className="mt-12 flex items-center gap-6 text-sm text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-primary" size={18} />
                24/7 Emergency Support
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-primary" size={18} />
                Certified Technicians
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-24 bg-background relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 text-secondary">Complete Generator Solutions</h3>
            <p className="text-muted-foreground text-lg">We provide end-to-end services to ensure your power backup systems operate at peak efficiency.</p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { icon: Wrench, title: "Repair & Troubleshooting", desc: "Expert diagnosis and repair for engines, alternators, and control panels." },
              { icon: Settings, title: "Preventive Maintenance", desc: "Scheduled servicing (oil changes, filters) to prevent sudden breakdowns." },
              { icon: Zap, title: "Installation & Setup", desc: "Professional installation of new generators and automatic transfer switches (ATS)." },
              { icon: Clock, title: "24/7 Emergency Service", desc: "Round-the-clock availability for critical power failures in Abuja." },
              { icon: ShieldCheck, title: "Fuel System Repair", desc: "Cleaning and repairing fuel injectors, pumps, and addressing leaks." },
              { icon: Settings, title: "Genuine Spare Parts", desc: "We supply and install only authentic parts with warranties for all brands." },
            ].map((service, i) => (
              <motion.div key={i} variants={item}>
                <Card className="p-8 h-full border-border/60 hover:border-primary/30 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <service.icon size={28} />
                  </div>
                  <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                  <p className="text-muted-foreground">{service.desc}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-12 text-center">
            <Link href="/services">
              <Button variant="outline" size="lg" className="gap-2">
                View All Services <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full">
           <img 
            src={`${import.meta.env.BASE_URL}images/parts.png`} 
            alt="Generator Parts" 
            className="w-full h-full object-cover object-left opacity-10 md:opacity-20"
            style={{ maskImage: 'linear-gradient(to right, transparent, black)' }}
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Why PowerFix?</h2>
              <h3 className="text-3xl md:text-5xl font-bold mb-6 text-secondary">The Most Reliable Choice in Abuja</h3>
              <p className="text-muted-foreground text-lg mb-8">
                With over a decade of experience servicing residential, commercial, and industrial generators across the FCT, we've built a reputation for excellence, speed, and honesty.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Licensed & Experienced Technicians", desc: "Our team undergoes rigorous training on all major brands." },
                  { title: "Same-Day Service", desc: "We aim to diagnose and fix most problems on our first visit." },
                  { title: "Transparent Pricing", desc: "No hidden fees. You approve the quote before we start work." },
                  { title: "1-Year Workmanship Warranty", desc: "We stand behind the quality of our repairs and installations." },
                ].map((point, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1 bg-white rounded-full p-1 shadow-sm h-fit">
                      <CheckCircle className="text-primary" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-secondary text-lg">{point.title}</h4>
                      <p className="text-muted-foreground">{point.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative hidden lg:block">
               <img 
                  src={`${import.meta.env.BASE_URL}images/technician.png`} 
                  alt="PowerFix Technician" 
                  className="rounded-2xl shadow-2xl relative z-10 border-8 border-white"
                />
                <div className="absolute -bottom-8 -left-8 bg-primary text-white p-8 rounded-2xl shadow-xl z-20 max-w-xs">
                  <p className="font-display text-4xl font-bold mb-2">10+</p>
                  <p className="font-medium text-primary-foreground/90">Years keeping Abuja powered and productive.</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Simple Process</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-16 text-secondary">How We Get Your Power Back</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-border border-dashed border-t-2" />
            
            {[
              { step: "01", title: "Call or Book Online", desc: "Reach out to us detailing your generator issue and location in Abuja." },
              { step: "02", title: "We Diagnose", desc: "Our technicians arrive promptly to inspect and identify the exact problem." },
              { step: "03", title: "Problem Fixed", desc: "We perform the necessary repairs using quality parts to restore your power." }
            ].map((item, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center">
                <div className="w-24 h-24 rounded-full bg-white border-4 border-primary/20 flex items-center justify-center text-3xl font-display font-bold text-primary shadow-lg mb-6">
                  {item.step}
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-muted-foreground max-w-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Testimonials</h2>
            <h3 className="text-3xl md:text-4xl font-bold">What Abuja Residents Say</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { text: "My 100kVA Mikano generator broke down right before a major event. The PowerFix team arrived in Wuse 2 within an hour and fixed the fuel injection issue swiftly.", author: "Emeka O.", location: "Wuse 2" },
              { text: "I've been using them for preventive maintenance for my home generator in Gwarinpa for 2 years. Never had a surprise breakdown since. Highly recommended.", author: "Amina Y.", location: "Gwarinpa" },
              { text: "Very professional. They gave me a clear quote before starting work on our office Perkins generator and even cleaned up the generator house after.", author: "David T.", location: "Maitama" },
            ].map((review, i) => (
              <Card key={i} className="bg-white/5 border-white/10 text-white p-8 backdrop-blur-sm hover:bg-white/10 transition-colors">
                <div className="flex gap-1 text-primary mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
                </div>
                <p className="text-slate-300 italic mb-6">"{review.text}"</p>
                <div>
                  <p className="font-bold text-lg">{review.author}</p>
                  <p className="text-sm text-primary">{review.location}, Abuja</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-border flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/3">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                <MapPin size={32} />
              </div>
              <h3 className="text-3xl font-bold text-secondary mb-4">Areas We Cover</h3>
              <p className="text-muted-foreground">We deploy technicians quickly across all major districts in the Federal Capital Territory.</p>
            </div>
            <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-8">
              {['Wuse (1-2 & Zones)', 'Maitama', 'Garki', 'Asokoro', 'Gwarinpa', 'Jabi', 'Life Camp', 'Kubwa', 'Lugbe'].map(area => (
                <div key={area} className="flex items-center gap-2 font-medium text-secondary">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Generator Acting Up? Let's Fix It Today.</h2>
          <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
            Don't let a faulty generator disrupt your comfort or business. Our experts are on standby to restore your power immediately.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link href="/contact">
              <Button size="lg" variant="secondary" className="text-lg px-8 h-14 w-full sm:w-auto">
                Book a Technician
              </Button>
            </Link>
            <a href="tel:+2347068860840">
              <Button size="lg" variant="outline" className="text-lg px-8 h-14 border-white text-white hover:bg-white/10 w-full sm:w-auto">
                Call 07068860840
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
