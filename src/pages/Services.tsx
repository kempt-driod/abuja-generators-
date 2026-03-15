import { Link } from "wouter";
import { Button, Card } from "@/components/ui-elements";
import { Wrench, Settings, Zap, ShieldAlert, Droplets, BatteryCharging, Check } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "repair",
      icon: Wrench,
      title: "Comprehensive Repair",
      desc: "Full diagnostic and repair services for all generator components including engines, alternators, and AVRs. We resolve starting issues, strange noises, and power fluctuations.",
      features: ["Engine overhauls", "Alternator rewinding", "Control panel fixing", "Starter motor replacement"]
    },
    {
      id: "maintenance",
      icon: Settings,
      title: "Preventive Maintenance",
      desc: "Regular servicing prevents expensive breakdowns. Our maintenance contracts are designed to keep your unit running perfectly year-round.",
      features: ["Oil & filter changes", "Battery health checks", "Coolant system flushing", "Load testing"]
    },
    {
      id: "installation",
      icon: Zap,
      title: "Installation & Setup",
      desc: "Proper installation is critical for safety and performance. We handle site prep, mounting, wiring, and ATS (Automatic Transfer Switch) integration.",
      features: ["Site assessment", "Concrete pad casting", "ATS panel installation", "Exhaust routing"]
    },
    {
      id: "emergency",
      icon: ShieldAlert,
      title: "Emergency Response",
      desc: "Power outages don't wait for business hours. Our rapid response team is available 24/7 across Abuja for critical repair needs.",
      features: ["24/7 availability", "Priority dispatch", "Stocked service vans", "Temporary power solutions"]
    },
    {
      id: "fuel",
      icon: Droplets,
      title: "Fuel System Services",
      desc: "Contaminated fuel or faulty delivery systems can destroy engines. We clean tanks and repair injection systems.",
      features: ["Fuel tank cleaning", "Injector servicing", "Leak detection", "Fuel line replacement"]
    },
    {
      id: "parts",
      icon: BatteryCharging,
      title: "Genuine Parts Supply",
      desc: "We source and supply authentic replacement parts for major brands, ensuring longevity and maintaining your warranty.",
      features: ["OEM filters", "Genuine batteries", "Sensors & gauges", "Alternator parts"]
    }
  ];

  const brands = [
    "Mikano", "Honda", "Perkins", "Caterpillar", "FG Wilson", "Sumec Firman", "Elemax", "Jubaili Bros", "Cummins", "Kipor"
  ];

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="bg-secondary py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Comprehensive power solutions designed to keep your home or business running smoothly.
          </p>
        </div>
      </div>

      {/* Services List */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="p-8 flex flex-col sm:flex-row gap-6">
                <div className="shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <service.icon size={32} />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{service.desc}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-secondary font-medium">
                        <Check size={16} className="text-primary mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-12">Brands We Service</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {brands.map((brand) => (
              <div key={brand} className="px-6 py-3 bg-slate-50 border border-slate-200 rounded-lg text-lg font-bold text-slate-600 hover:text-primary hover:border-primary/50 transition-colors cursor-default">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-6">Need a service not listed here?</h2>
          <p className="text-muted-foreground mb-8 text-lg">Contact our team to discuss your specific generator requirements.</p>
          <Link href="/contact">
            <Button size="lg" className="px-10">Get in Touch</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
