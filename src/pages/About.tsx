import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Lightbulb, Target, Eye, Award, Factory } from "lucide-react";
import { IMAGES } from "@/assets/images";
import { companyInfo, certifications } from "@/data/index";
import { FeatureCard, CertificationCard } from "@/components/Cards";
import { cn } from "@/lib/index";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function About() {
  // Map core values to icons
  const valueIcons = [
    <ShieldCheck className="w-6 h-6" />,
    <Users className="w-6 h-6" />,
    <Lightbulb className="w-6 h-6" />,
  ];

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.HEALTHCARE_HERO_7}
            alt="Healthcare professional with gloves"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            About Gap Healthcare
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto"
          >
            Leading the way in high-quality glove manufacturing and global sourcing since {companyInfo.yearEstablished}.
          </motion.p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-3xl font-bold text-primary mb-6">
                Global Protection Standards
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                <p>
                  Gap Healthcare is a leading gloves manufacturer and importer with years of experience in production and global sourcing. We are committed to delivering reliable, safe, and high-quality gloves that protect hands across industries.
                </p>
                <p>
                  Our expertise spans across healthcare, industrial safety, and specialized scientific environments. By maintaining strict control over our manufacturing processes and supply chain, we ensure that every pair of gloves meeting the "Gap Healthcare" name exceeds international safety expectations.
                </p>
                <div className="pt-4 flex items-center gap-6">
                  <div className="flex flex-col">
                    <span className="text-4xl font-bold text-primary">15+</span>
                    <span className="text-sm font-medium uppercase tracking-wider">Years Experience</span>
                  </div>
                  <div className="w-px h-12 bg-border" />
                  <div className="flex flex-col">
                    <span className="text-4xl font-bold text-primary">50M+</span>
                    <span className="text-sm font-medium uppercase tracking-wider">Gloves Supplied</span>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video lg:aspect-square"
            >
              <img
                src={IMAGES.MANUFACTURING_1}
                alt="Manufacturing Facility"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 right-0 bg-primary p-6 rounded-tl-2xl flex items-center gap-3 text-white">
                <Factory className="w-8 h-8" />
                <div>
                  <p className="font-bold text-lg">Precision Factory</p>
                  <p className="text-sm opacity-90">ISO Certified Operations</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/10 p-10 rounded-3xl border border-white/20 backdrop-blur-sm"
            >
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-lg text-white/80 leading-relaxed">
                {companyInfo.mission}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white/10 p-10 rounded-3xl border border-white/20 backdrop-blur-sm"
            >
              <div className="bg-white/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg text-white/80 leading-relaxed">
                {companyInfo.vision}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full" />
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {companyInfo.values.map((value, index) => (
              <FeatureCard
                key={value.title}
                title={value.title}
                description={value.description}
                icon={valueIcons[index]}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm mb-3">
                <Award className="w-5 h-5" />
                Quality Assurance
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Compliance with International Standards
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Our products undergo rigorous testing to meet and exceed global health and safety certifications.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {certifications.map((cert) => (
              <CertificationCard
                key={cert.id}
                title={`${cert.code}: ${cert.title}`}
                description={cert.description}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[2rem] p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/5 rounded-full -ml-32 -mb-32 blur-3xl" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to partner with a trusted manufacturer?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                Explore our range of medical and industrial gloves designed for safety, comfort, and durability.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/products"
                  className="px-8 py-4 bg-white text-primary font-bold rounded-xl hover:bg-white/90 transition-colors"
                >
                  View Products
                </a>
                <a
                  href="/contact"
                  className="px-8 py-4 bg-primary-foreground/10 border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 transition-colors"
                >
                  Get in Touch
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
