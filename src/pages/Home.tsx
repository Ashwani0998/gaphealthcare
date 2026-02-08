import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  Clock,
  Headphones,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { IMAGES } from '@/assets/images';
import { ROUTE_PATHS, cn } from '@/lib/index';
import { companyInfo, products } from '@/data/index';
import { ProductCard, FeatureCard } from '@/components/Cards';

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  },
  viewport: { once: true }
};

export default function Home() {
  // Selecting one featured product from each main category
  const featuredProducts = [
    products.find(p => p.category === 'Disposable'),
    products.find(p => p.category === 'Industrial'),
    products.find(p => p.category === 'Specialty')
  ].filter(Boolean);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-foreground">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.HEALTHCARE_HERO_2}
            alt="Premium Glove Manufacturing"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground via-foreground/80 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl text-white"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 mb-6 text-sm font-mono tracking-wider uppercase bg-primary/20 border border-primary/30 rounded-full text-primary-foreground">
              Est. {companyInfo.yearEstablished}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Premium Gloves <br />
              <span className="text-primary">Manufacturer & Importer</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-slate-300 font-light max-w-2xl">
              Delivering high-quality gloves for healthcare, industrial, and specialty applications worldwide with precision and trust.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to={ROUTE_PATHS.PRODUCTS}
                className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25"
              >
                Explore Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to={ROUTE_PATHS.CONTACT}
                className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold hover:bg-white/20 transition-all"
              >
                Request Quote
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Snapshot Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Global Protection Through Quality Engineering
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Gap Healthcare is a trusted gloves manufacturer and importer, committed to safety, durability, and comfort. Serving both domestic and international markets, we provide solutions for healthcare, industrial, and specialty needs.
              </p>
              <div className="space-y-4 mb-10">
                {['Strict Quality Control', 'Global Logistics Network', 'Advanced Material Science'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-primary h-6 w-6" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Link
                to={ROUTE_PATHS.ABOUT}
                className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all underline decoration-primary/30 underline-offset-8"
              >
                Learn More About Our Heritage
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={IMAGES.MEDICAL_GLOVES_1}
                  alt="Medical Gloves Excellence"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-primary p-8 rounded-2xl text-white shadow-xl hidden md:block">
                <p className="text-4xl font-bold mb-1">15+</p>
                <p className="text-sm uppercase tracking-widest opacity-80 font-mono">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product Highlights Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Product Range</h2>
              <p className="text-muted-foreground text-lg">
                Our gloves are designed to meet international standards of safety and quality, providing superior protection across diverse environments.
              </p>
            </div>
            <Link
              to={ROUTE_PATHS.PRODUCTS}
              className="bg-background px-6 py-3 rounded-full border border-border font-medium hover:bg-accent transition-colors"
            >
              View All Products
            </Link>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            {featuredProducts.map((product) => (
              <motion.div key={product?.id} variants={fadeInUp}>
                {product && <ProductCard product={product} />}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Gap Healthcare Section */}
      <section className="py-24 bg-background border-y border-border">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Gap Healthcare</h2>
            <p className="text-muted-foreground text-lg">
              Setting the gold standard in protective handwear through rigorous testing and customer-centric service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard
              icon={<ShieldCheck className="h-8 w-8 text-primary" />}
              title="Consistent Quality"
              description="Trusted manufacturer and importer with consistent high-quality products across all batches."
            />
            <FeatureCard
              icon={<Award className="h-8 w-8 text-primary" />}
              title="Global Standards"
              description="Fully compliant with international safety standards including ISO, ASTM, and EN certifications."
            />
            <FeatureCard
              icon={<Clock className="h-8 w-8 text-primary" />}
              title="Reliable Logistics"
              description="Competitive pricing paired with timely delivery to over 40 countries worldwide."
            />
            <FeatureCard
              icon={<Headphones className="h-8 w-8 text-primary" />}
              title="Bulk Support"
              description="Dedicated customer support team specializing in bulk procurement and custom orders."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="bg-foreground text-white rounded-3xl p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-foreground/20"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full -ml-32 -mb-32 blur-3xl" />
            
            <h2 className="text-3xl md:text-5xl font-bold mb-8 relative z-10">Ready to Elevate Your Safety Standards?</h2>
            <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto relative z-10">
              Whether you need medical-grade protection or industrial-strength durability, we have the solution. Contact us for bulk pricing and custom specifications.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <Link
                to={ROUTE_PATHS.CONTACT}
                className="inline-flex items-center justify-center px-10 py-5 rounded-full bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all hover:scale-105 shadow-xl shadow-primary/20"
              >
                Contact Us Today
              </Link>
              <Link
                to={ROUTE_PATHS.SERVICES}
                className="inline-flex items-center justify-center px-10 py-5 rounded-full border border-white/20 hover:bg-white/10 transition-all font-semibold"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
