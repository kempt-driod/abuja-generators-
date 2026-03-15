import { Link } from "wouter";
import { Button, Card } from "@/components/ui-elements";
import { Award, Users, Target, Shield } from "lucide-react";

export default function About() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="bg-secondary py-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About PowerFix</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Over a decade of keeping Abuja powered. Learn about our journey, our team, and our commitment to excellence.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-3">Our Story</h2>
              <h3 className="text-3xl md:text-4xl font-bold mb-6 text-secondary">Established 2012 in the Heart of Abuja</h3>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  PowerFix Generators started with a simple mission: to provide fast, transparent, and high-quality generator repair services to residents and businesses in Abuja who were tired of unreliable technicians.
                </p>
                <p>
                  What began as a small two-man operation out of a workshop in Wuse Zone 5 has grown into a leading service provider with a fleet of mobile service vans covering the entire Federal Capital Territory.
                </p>
                <p>
                  Today, we maintain hundreds of generators monthly, from small 2.5kVA home units to massive 1000kVA industrial sets. Our growth is fueled by one thing: the trust our clients place in us.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src={`${import.meta.env.BASE_URL}images/technician.png`} 
                alt="PowerFix Team" 
                className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Award size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-secondary">12+ Years</p>
                  <p className="text-sm text-muted-foreground font-medium">Of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-secondary">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center border-none shadow-md">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <Shield size={32} />
              </div>
              <h4 className="text-xl font-bold mb-3">Integrity</h4>
              <p className="text-muted-foreground">We diagnose honestly and price fairly. No unnecessary part replacements, just what you need to get running.</p>
            </Card>
            <Card className="p-8 text-center border-none shadow-md">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <Target size={32} />
              </div>
              <h4 className="text-xl font-bold mb-3">Precision</h4>
              <p className="text-muted-foreground">We fix it right the first time. Our technical training ensures we pinpoint the root cause, not just the symptom.</p>
            </Card>
            <Card className="p-8 text-center border-none shadow-md">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                <Users size={32} />
              </div>
              <h4 className="text-xl font-bold mb-3">Customer First</h4>
              <p className="text-muted-foreground">Your emergency is our emergency. We prioritize your comfort and business continuity above all else.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-secondary mb-6">Ready to work with the best?</h2>
          <Link href="/contact">
            <Button size="lg" className="px-10">Book a Service Today</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
