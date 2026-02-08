import React, { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, MapPin, ChevronRight, Globe } from "lucide-react";
import { SiFacebook, SiLinkedin, SiX } from "react-icons/si";
import { ROUTE_PATHS, CURRENT_YEAR, cn } from "@/lib/index";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navItems = [
    { label: "Home", path: ROUTE_PATHS.HOME },
    { label: "About Us", path: ROUTE_PATHS.ABOUT },
    { label: "Products", path: ROUTE_PATHS.PRODUCTS },
    { label: "Services", path: ROUTE_PATHS.SERVICES },
    { label: "Contact", path: ROUTE_PATHS.CONTACT },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300 h-20",
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to={ROUTE_PATHS.HOME} className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-primary-foreground group-hover:scale-105 transition-transform">
              <Globe className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl leading-tight tracking-tight text-foreground">
                GAP <span className="text-primary">HEALTHCARE</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-muted-foreground">
                Global Glove Experts
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    "text-sm font-medium transition-colors hover:text-primary relative py-2",
                    isActive ? "text-primary" : "text-foreground/70"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link to={ROUTE_PATHS.CONTACT}>
              <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6 shadow-md transition-all hover:shadow-primary/20">
                Request Quote
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l border-border">
                <SheetHeader className="mb-8">
                  <SheetTitle className="text-left flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary" />
                    Gap Healthcare
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center justify-between py-3 px-4 rounded-lg transition-colors",
                          isActive
                            ? "bg-primary/10 text-primary font-semibold"
                            : "text-foreground/70 hover:bg-accent"
                        )
                      }
                    >
                      {item.label}
                      <ChevronRight className="w-4 h-4" />
                    </NavLink>
                  ))}
                  <div className="mt-8 pt-8 border-t border-border">
                    <Link to={ROUTE_PATHS.CONTACT} className="w-full">
                      <Button className="w-full bg-primary text-primary-foreground rounded-full">
                        Contact Us Today
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Info */}
            <div className="space-y-6">
              <Link to={ROUTE_PATHS.HOME} className="flex items-center gap-2">
                <Globe className="w-6 h-6 text-primary" />
                <span className="font-bold text-xl tracking-tight">
                  GAP <span className="text-primary">HEALTHCARE</span>
                </span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed">
                A leading gloves manufacturer and importer, committed to providing high-quality protection solutions for healthcare, industrial, and specialty applications worldwide.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-all">
                  <SiLinkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-all">
                  <SiFacebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-all">
                  <SiX className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-6">Quick Links</h3>
              <ul className="space-y-4">
                {navItems.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <ChevronRight className="w-3 h-3" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 className="font-semibold text-foreground mb-6">Our Solutions</h3>
              <ul className="space-y-4">
                <li>
                  <Link to={ROUTE_PATHS.PRODUCTS} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                    <ChevronRight className="w-3 h-3" />
                    Disposable Gloves
                  </Link>
                </li>
                <li>
                  <Link to={ROUTE_PATHS.PRODUCTS} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                    <ChevronRight className="w-3 h-3" />
                    Industrial Gloves
                  </Link>
                </li>
                <li>
                  <Link to={ROUTE_PATHS.PRODUCTS} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                    <ChevronRight className="w-3 h-3" />
                    Specialty Gloves
                  </Link>
                </li>
                <li>
                  <Link to={ROUTE_PATHS.SERVICES} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                    <ChevronRight className="w-3 h-3" />
                    Custom Solutions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="font-semibold text-foreground mb-6">Contact Us</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    [Your Company Address],<br />
                    Healthcare District, Industrial Hub
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-sm text-muted-foreground">+91 XXXXX XXXXX</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-sm text-muted-foreground">info@gaphealthcare.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© {CURRENT_YEAR} Gap Healthcare. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
