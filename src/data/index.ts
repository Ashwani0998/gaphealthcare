import { Product, Service, Certification } from "@/lib/index";
import { IMAGES } from "@/assets/images";

export const companyInfo = {
  name: "Gap Healthcare",
  tagline: "Premium Gloves Manufacturer & Importer",
  yearEstablished: 2010,
  currentYear: 2026,
  email: "info@gaphealthcare.com",
  phone: "+91 98765 43210",
  address: "123 Healthcare Plaza, Medical District, New Delhi, India",
  mission: "To provide premium gloves that combine comfort, durability, and protection for every user.",
  vision: "To be the world’s most trusted supplier of high-quality gloves, ensuring safety in every industry we serve.",
  values: [
    {
      title: "Quality & Safety",
      description: "Uncompromising adherence to international safety protocols and manufacturing standards."
    },
    {
      title: "Customer Satisfaction",
      description: "Prioritizing client needs with responsive support and reliable product delivery."
    },
    {
      title: "Innovation & Reliability",
      description: "Continuously evolving our materials and processes to provide the most dependable protection."
    }
  ]
};

export const certifications: Certification[] = [
  {
    id: "cert-1",
    title: "Medical Grade Standard",
    code: "ISO 11193-1:2020",
    description: "International standard for single-use medical examination gloves."
  },
  {
    id: "cert-2",
    title: "Chemical Resistance",
    code: "EN 374-2",
    description: "Certified protection against penetration by chemicals and micro-organisms."
  },
  {
    id: "cert-3",
    title: "Nitrile Quality",
    code: "ASTM D6319",
    description: "Standard specification for nitrile examination gloves for medical application."
  },
  {
    id: "cert-4",
    title: "Quality Management",
    code: "ISO 13485",
    description: "Comprehensive quality management system for the design and manufacture of medical devices."
  }
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Nitrile Examination Gloves",
    category: "Disposable",
    subCategory: "Nitrile",
    description: "Latex-free, powder-free gloves offering superior puncture resistance and chemical protection.",
    image: IMAGES.MEDICAL_GLOVES_1,
    features: [
      "Textured fingertips for enhanced grip",
      "High tensile strength",
      "Hypoallergenic and latex-free",
      "Beaded cuff for easy donning"
    ],
    specifications: [
      { label: "Material", value: "Synthetic Nitrile Latex" },
      { label: "Thickness", value: "4.0 mil" },
      { label: "Color", value: "Nitrile Blue" }
    ],
    certifications: ["ISO 11193-1", "ASTM D6319", "FDA 510(k)"]
  },
  {
    id: "p2",
    name: "Latex Surgical Gloves",
    category: "Disposable",
    subCategory: "Latex",
    description: "Premium natural rubber latex gloves providing exceptional tactile sensitivity and comfort.",
    image: IMAGES.MEDICAL_GLOVES_2,
    features: [
      "Anatomical shape for reduced hand fatigue",
      "Micro-roughened surface",
      "Low protein content",
      "Sterile and non-sterile options"
    ],
    specifications: [
      { label: "Material", value: "Natural Rubber Latex" },
      { label: "Thickness", value: "6.0 mil" },
      { label: "Color", value: "Natural White" }
    ],
    certifications: ["ISO 13485", "EN 455", "CE Certified"]
  },
  {
    id: "p3",
    name: "Cut-Resistant Pro Series",
    category: "Industrial",
    subCategory: "Cut-resistant",
    description: "High-performance industrial gloves designed for sharp object handling and mechanical safety.",
    image: IMAGES.INDUSTRIAL_GLOVES_5,
    features: [
      "ANSI Level A4 cut protection",
      "Reinforced thumb crotch",
      "Breathable HPPE liner",
      "Washable for extended life"
    ],
    specifications: [
      { label: "Material", value: "HPPE / Glass Fiber" },
      { label: "Coating", value: "Polyurethane" },
      { label: "Standard", value: "EN 388:2016" }
    ],
    certifications: ["EN 388", "ANSI/ISEA 105"]
  },
  {
    id: "p4",
    name: "Chemical Shield Heavy Duty",
    category: "Industrial",
    subCategory: "Chemical-resistant",
    description: "Rugged gloves engineered for handling hazardous chemicals and corrosive substances.",
    image: IMAGES.INDUSTRIAL_GLOVES_6,
    features: [
      "Extra long cuff for forearm protection",
      "Diamond pattern grip",
      "Resistance to acids and alkalis",
      "Flock-lined for moisture absorption"
    ],
    specifications: [
      { label: "Material", value: "Neoprene / PVC Blend" },
      { label: "Length", value: "350mm" },
      { label: "Texture", value: "Rough Finish" }
    ],
    certifications: ["EN 374-1:2016", "EN 374-5"]
  },
  {
    id: "p5",
    name: "Precision Laboratory Gloves",
    category: "Specialty",
    subCategory: "Laboratory",
    description: "Specially designed for cleanroom environments and precision scientific research.",
    image: IMAGES.LAB_GLOVES_1,
    features: [
      "Cleanroom Class 100 compatible",
      "Static dissipative properties",
      "Ultra-low particulate count",
      "Excellent dexterity for small tools"
    ],
    specifications: [
      { label: "Material", value: "Low-Modulus Nitrile" },
      { label: "Finish", value: "Chlorinated" },
      { label: "Standard", value: "ISO 14644-1" }
    ],
    certifications: ["ISO 9001", "Cleanroom Certified"]
  }
];

export const services: Service[] = [
  {
    id: "s1",
    title: "Manufacturing & Supply",
    description: "We manufacture and supply high-quality gloves for multiple industries, maintaining strict quality standards.",
    icon: "Factory",
    details: [
      "State-of-the-art production facilities",
      "Automated quality control testing",
      "Scalable production for bulk orders",
      "Sustainable manufacturing practices"
    ]
  },
  {
    id: "s2",
    title: "Global Import & Export",
    description: "Gap Healthcare delivers to domestic and international markets with reliable logistics and timely delivery.",
    icon: "Globe",
    details: [
      "Licensed international distributor",
      "Streamlined customs documentation",
      "Real-time shipment tracking",
      "Strategic warehouse locations worldwide"
    ]
  },
  {
    id: "s3",
    title: "Custom Solutions",
    description: "Tailored gloves to meet specific industry requirements, ensuring maximum protection and performance.",
    icon: "Settings",
    details: [
      "OEM and private labeling services",
      "Material R&D for unique needs",
      "Custom sizing and color specifications",
      "Dedicated product development team"
    ]
  }
];