import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Filter, 
  Search, 
  ShieldCheck, 
  ArrowRight, 
  Layers, 
  Wrench, 
  FlaskConical 
} from "lucide-react";
import { products } from "@/data/index";
import { Product, ROUTE_PATHS, CURRENT_YEAR } from "@/lib/index";
import { ProductCard } from "@/components/Cards";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IMAGES } from "@/assets/images";
import { Link } from "react-router-dom";
import { springPresets, fadeInUp, staggerContainer, staggerItem } from "@/lib/motion";

type CategoryType = "All" | "Disposable" | "Industrial" | "Specialty";

const CATEGORIES: { label: CategoryType; icon: React.ReactNode; description: string; image: string }[] = [
  {
    label: "Disposable",
    icon: <Layers className="w-5 h-5" />,
    description: "Latex, Nitrile, Vinyl. Ideal for medical, laboratory, and food-handling applications.",
    image: IMAGES.MEDICAL_GLOVES_2,
  },
  {
    label: "Industrial",
    icon: <Wrench className="w-5 h-5" />,
    description: "Heat, Chemical, and Cut-resistant solutions designed for maximum workplace safety.",
    image: IMAGES.INDUSTRIAL_GLOVES_6,
  },
  {
    label: "Specialty",
    icon: <FlaskConical className="w-5 h-5" />,
    description: "Custom-designed gloves tailored to meet specific and unique industrial requirements.",
    image: IMAGES.LAB_GLOVES_2,
  },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           product.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--primary-foreground)_1px,_transparent_1px)] bg-[size:40px_40px]" />
        </div>
        
        <div className="container relative mx-auto px-4 text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={springPresets.gentle}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-sm font-medium rounded-full bg-primary-foreground/10 border border-primary-foreground/20">
              <ShieldCheck className="w-4 h-4" />
              Certified Safety Standards
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Explore Our Range of <br />
              <span className="text-accent-foreground">Premium Gloves</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg opacity-90">
              From medical-grade examination gloves to high-performance industrial protection, 
              Gap Healthcare provides world-class hand protection solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-16 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
              <Button
                variant={activeCategory === "All" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveCategory("All")}
                className="shrink-0"
              >
                All Products
              </Button>
              {CATEGORIES.map((cat) => (
                <Button
                  key={cat.label}
                  variant={activeCategory === cat.label ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveCategory(cat.label)}
                  className="shrink-0 flex items-center gap-2"
                >
                  {cat.icon}
                  {cat.label}
                </Button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search gloves..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Display Area */}
      <main className="flex-grow container mx-auto px-4 py-12">
        {/* Category Description (Only shown when a specific category is active) */}
        <AnimatePresence mode="wait">
          {activeCategory !== "All" && (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="mb-12 p-8 rounded-2xl bg-muted/30 border border-border flex flex-col md:flex-row gap-8 items-center"
            >
              <div className="w-full md:w-1/3 aspect-video rounded-xl overflow-hidden">
                <img 
                  src={CATEGORIES.find(c => c.label === activeCategory)?.image} 
                  alt={activeCategory}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                  {CATEGORIES.find(c => c.label === activeCategory)?.icon}
                  {activeCategory} Gloves
                </h2>
                <p className="text-muted-foreground text-lg mb-6">
                  {CATEGORIES.find(c => c.label === activeCategory)?.description}
                </p>
                <div className="flex gap-4">
                  <Button asChild variant="secondary">
                    <Link to={ROUTE_PATHS.CONTACT} className="flex items-center gap-2">
                      Request a Quote <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <motion.div key={product.id} variants={staggerItem}>
                <ProductCard product={product} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-24 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                <Filter className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No products found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or category filters to find what you're looking for.
              </p>
              <Button 
                variant="link" 
                onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
                className="mt-4"
              >
                Reset all filters
              </Button>
            </div>
          )}
        </motion.div>
      </main>

      {/* Bulk Order CTA */}
      <section className="bg-muted py-20 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden bg-card border border-border shadow-xl">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 p-8 lg:p-12">
                <h2 className="text-3xl font-bold mb-6">Looking for Bulk Supply?</h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  As a leading manufacturer and importer, Gap Healthcare provides competitive pricing 
                  and reliable logistics for large-scale procurement and custom solutions.
                </p>
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center gap-3 text-sm font-medium">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    Volume-based pricing discounts
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    Custom packaging and labeling
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    Dedicated logistics support
                  </li>
                </ul>
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link to={ROUTE_PATHS.CONTACT}>Inquire for Bulk Orders</Link>
                </Button>
              </div>
              <div className="md:w-1/2 bg-primary/5 p-8 lg:p-12 flex flex-col justify-center border-l border-border">
                <div className="p-6 rounded-2xl bg-background border border-border shadow-sm">
                  <h4 className="font-semibold mb-4">Current Manufacturing Standards</h4>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground font-mono">ISO 11193-1:2020</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold uppercase">Active</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground font-mono">ASTM D6319</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold uppercase">Active</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground font-mono">EN 374-2</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold uppercase">Active</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground font-mono">ISO 13485</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold uppercase">Active</span>
                    </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-border">
                    <p className="text-xs text-muted-foreground">
                      © {CURRENT_YEAR} Gap Healthcare. All products are verified and tested in certified facilities.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
