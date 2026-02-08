export const ROUTE_PATHS = {
  HOME: "/",
  ABOUT: "/about",
  PRODUCTS: "/products",
  SERVICES: "/services",
  CONTACT: "/contact",
} as const;

export interface ContactForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

export interface Product {
  id: string;
  name: string;
  category: "Disposable" | "Industrial" | "Specialty";
  subCategory: string;
  description: string;
  features: string[];
  image: string;
  specifications: {
    label: string;
    value: string;
  }[];
  certifications: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

export interface Certification {
  id: string;
  title: string;
  code: string;
  description: string;
}

export function cn(...inputs: (string | undefined | null | boolean | { [key: string]: boolean })[]) {
  return inputs
    .filter(Boolean)
    .map((input) => {
      if (typeof input === "object") {
        return Object.entries(input!)
          .filter(([_, value]) => value)
          .map(([key]) => key)
          .join(" ");
      }
      return input;
    })
    .join(" ");
}

export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
};

export const CURRENT_YEAR = 2026;