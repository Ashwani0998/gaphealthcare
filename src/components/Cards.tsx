import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  ChevronRight, 
  ShieldCheck, 
  ArrowRight, 
  Activity, 
  Factory, 
  Globe2, 
  Settings 
} from "lucide-react";
import { Product, Service, ROUTE_PATHS, cn } from "@/lib/index";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const springTransition = {
  type: "spring",
  stiffness: 300,
  damping: 25
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={springTransition}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Card className="overflow-hidden border-border bg-card flex flex-col h-full shadow-sm hover:shadow-xl transition-all duration-300">
        <div className="aspect-[4/3] overflow-hidden relative bg-muted">
          <img
            src={product.image}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
              {product.category}
            </Badge>
          </div>
        </div>
        
        <CardHeader className="pb-2">
          <CardDescription className="text-primary font-medium text-xs uppercase tracking-wider">
            {product.subCategory}
          </CardDescription>
          <CardTitle className="text-xl font-bold leading-tight">
            {product.name}
          </CardTitle>
        </CardHeader>

        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
            {product.description}
          </p>
          <ul className="space-y-1.5">
            {product.features.slice(0, 3).map((feature, idx) => (
              <li key={idx} className="text-xs flex items-center gap-2 text-foreground/80">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="pt-0">
          <Button asChild className="w-full group" variant="default">
            <Link to={`${ROUTE_PATHS.CONTACT}?product=${encodeURIComponent(product.name)}`}>
              Request a Quote
              <ChevronRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'factory': return <Factory className="w-8 h-8" />;
      case 'globe': return <Globe2 className="w-8 h-8" />;
      case 'settings': return <Settings className="w-8 h-8" />;
      default: return <Activity className="w-8 h-8" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={springTransition}
      className="h-full"
    >
      <Card className="border-border h-full flex flex-col hover:border-primary/50 transition-colors group">
        <CardHeader>
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            {getIcon(service.icon)}
          </div>
          <CardTitle className="text-2xl">{service.title}</CardTitle>
          <CardDescription className="text-base leading-relaxed">
            {service.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <ul className="space-y-3">
            {service.details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                {detail}
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button asChild variant="ghost" className="p-0 hover:bg-transparent hover:text-primary group">
            <Link to={ROUTE_PATHS.CONTACT} className="flex items-center gap-2">
              Learn More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div className="p-6 rounded-3xl border border-border bg-card/50 backdrop-blur-sm flex flex-col items-center text-center space-y-4 hover:shadow-lg transition-shadow">
      <div className="p-3 rounded-full bg-primary/5 text-primary">
        {icon}
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}

interface CertificationCardProps {
  title: string;
  description: string;
}

export function CertificationCard({ title, description }: CertificationCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="p-5 rounded-2xl border border-border bg-background flex flex-col gap-3 group"
    >
      <div className="flex items-center justify-between">
        <div className="p-2 rounded-lg bg-accent text-accent-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">Certified Standard</span>
      </div>
      <div>
        <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
          {title}
        </h4>
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
