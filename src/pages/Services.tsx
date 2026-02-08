import React from 'react';
import { motion } from 'framer-motion';
import { 
  Factory, 
  Globe, 
  Settings, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Truck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '@/data/index';
import { ServiceCard } from '@/components/Cards';
import { ROUTE_PATHS, cn } from '@/lib/index';
import { IMAGES } from '@/assets/images';

const IconMap: Record<string, React.ElementType> = {
  Factory: Factory,
  Globe: Globe,
  Settings: Settings,
};

export default function Services() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-primary text-primary-foreground">
        <div className="absolute inset-0 z-0 opacity-20 overflow-hidden">
          <img 
            src={IMAGES.HEALTHCARE_HERO_8} 
            alt="Healthcare Logistics" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/40 to-primary/90" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Our Specialized Services
            </h1>
            <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto leading-relaxed font-light">
              Beyond manufacturing, Gap Healthcare provides comprehensive supply chain, logistics, and tailored product solutions for a global market.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service: Manufacturing */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border border-border/50">
                <img 
                  src={IMAGES.MANUFACTURING_1} 
                  alt="State-of-the-art manufacturing facility" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-xl shadow-xl hidden md:block border border-border/50">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-full text-primary">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Quality Standard</p>
                    <p className="text-xl font-bold">ISO 13485 Certified</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <Factory className="w-6 h-6 text-primary" />
                <span className="text-primary font-semibold tracking-widest uppercase text-sm">Service Excellence</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Advanced Manufacturing & Scalable Supply
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our production facilities utilize the latest automation technologies to ensure consistency, safety, and hygiene in every batch. We manage the entire lifecycle from raw material sourcing to final packaging.
              </p>
              <ul className="space-y-4">
                {services.find(s => s.id === 's1')?.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-foreground font-medium">{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Detailed Service: Global Logistics */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, order: 2 }}
              whileInView={{ opacity: 1, order: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="lg:order-1"
            >
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-6 h-6 text-primary" />
                <span className="text-primary font-semibold tracking-widest uppercase text-sm">Global Reach</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Seamless International Logistics & Export
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Operating across borders requires precision. Gap Healthcare simplifies international trade by managing complex documentation and logistics, ensuring your bulk orders arrive on time, every time.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-5 bg-muted/50 rounded-xl border border-border/50">
                  <Truck className="w-8 h-8 text-primary mb-3" />
                  <h4 className="font-bold mb-2">Reliable Delivery</h4>
                  <p className="text-sm text-muted-foreground">Partnerships with leading global freight carriers for optimized transit times.</p>
                </div>
                <div className="p-5 bg-muted/50 rounded-xl border border-border/50">
                  <Zap className="w-8 h-8 text-primary mb-3" />
                  <h4 className="font-bold mb-2">Real-time Tracking</h4>
                  <p className="text-sm text-muted-foreground">Full visibility of your shipment from our facility to your doorstep.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30, order: 1 }}
              whileInView={{ opacity: 1, x: 0, order: 2 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative lg:order-2"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={IMAGES.HEALTHCARE_HERO_8} 
                  alt="Global supply chain illustration" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-primary/10 rounded-2xl mix-blend-multiply" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Custom Solutions & Process */}
      <section className="py-24 bg-foreground text-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Settings className="w-12 h-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Custom Solutions for Every Need</h2>
            <p className="text-xl opacity-70 leading-relaxed">
              Every industry has unique safety requirements. We work closely with our partners to develop, prototype, and manufacture gloves that meet specific technical demands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-primary/30 -translate-y-1/2 z-0" />
            
            {['Discovery', 'Material R&D', 'Prototyping', 'Full Production'].map((step, idx) => (
              <div key={idx} className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-lg border-4 border-foreground">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold mb-2">{step}</h3>
                <p className="text-center text-sm opacity-60 px-4">
                  {idx === 0 && "Understanding your unique environment and safety risks."}
                  {idx === 1 && "Developing specialized polymer blends for maximum protection."}
                  {idx === 2 && "Rigorous testing of sample units in real-world scenarios."}
                  {idx === 3 && "Scale production with your custom branding and specs."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            className="bg-primary rounded-3xl p-12 md:p-20 text-center text-primary-foreground relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/3 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            
            <h2 className="text-3xl md:text-5xl font-bold mb-8 relative z-10">
              Ready to scale your glove supply?
            </h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto relative z-10">
              Whether you need bulk manufacturing or a custom-designed solution, our team is ready to deliver world-class safety products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <Link 
                to={ROUTE_PATHS.CONTACT} 
                className="inline-flex items-center justify-center px-8 py-4 bg-background text-primary font-bold rounded-xl hover:bg-secondary transition-colors group"
              >
                Partner With Us
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to={ROUTE_PATHS.PRODUCTS} 
                className="inline-flex items-center justify-center px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-colors"
              >
                Explore Catalog
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
