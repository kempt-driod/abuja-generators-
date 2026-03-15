import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, PhoneCall, Zap } from "lucide-react";
import { Button } from "@/components/ui-elements";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
        isScrolled ? "bg-white/90 backdrop-blur-md border-border/50 shadow-sm py-3" : "bg-white py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-xl text-white group-hover:scale-105 transition-transform">
            <Zap size={24} fill="currentColor" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold leading-none text-secondary">
              PowerFix
            </h1>
            <span className="text-[10px] font-bold tracking-widest uppercase text-primary">
              Generators
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.path}
                  className={cn(
                    "text-sm font-semibold transition-colors hover:text-primary relative py-2",
                    location === link.path ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {link.name}
                  {location === link.path && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
          
          <div className="flex items-center gap-4 border-l border-border pl-6">
            <div className="flex flex-col items-end">
              <span className="text-xs text-muted-foreground font-medium">Emergency 24/7</span>
              <a href="tel:+2347068860840" className="text-sm font-bold text-secondary hover:text-primary transition-colors">
                07068860840
              </a>
            </div>
            <Link href="/contact">
              <Button size="sm" className="gap-2">
                <PhoneCall size={16} />
                Book Repair
              </Button>
            </Link>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-secondary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "md:hidden absolute top-full left-0 w-full bg-white border-b border-border shadow-lg transition-all duration-300 overflow-hidden",
          mobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul className="flex flex-col px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.path}
                className={cn(
                  "block px-4 py-3 rounded-xl text-base font-semibold transition-colors",
                  location === link.path ? "bg-primary/10 text-primary" : "text-secondary hover:bg-slate-50"
                )}
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li className="pt-4 mt-2 border-t border-border">
            <a href="tel:+2347068860840" className="flex items-center gap-3 px-4 py-3 text-secondary font-bold">
              <div className="bg-primary/10 p-2 rounded-full text-primary">
                <PhoneCall size={18} />
              </div>
              <div>
                <span className="block text-xs font-normal text-muted-foreground">Call us anytime</span>
                07068860840
              </div>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
