// ─── Site ────────────────────────────────────────────────────────────────────

export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "CT Nails | Premium Nail Salon",
  description: "Experience luxury nail care at CT Nails. Book your manicure, pedicure, gel nails, acrylics, and custom nail art. Professional service in a serene, modern environment.",
  language: "en",
};

// ─── Navigation ──────────────────────────────────────────────────────────────

export interface MenuLink {
  label: string;
  href: string;
}

export interface SocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface NavigationConfig {
  brandName: string;
  menuLinks: MenuLink[];
  socialLinks: SocialLink[];
  searchPlaceholder: string;
  cartEmptyText: string;
  cartCheckoutText: string;
  continueShoppingText: string;
  menuBackgroundImage: string;
}

export const navigationConfig: NavigationConfig = {
  brandName: "CT Nails",
  menuLinks: [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Journal", href: "#journal" },
    { label: "Contact", href: "#contact" },
  ],
  socialLinks: [
    { icon: "Instagram", label: "Instagram", href: "https://instagram.com/ctnails" },
    { icon: "Facebook", label: "Facebook", href: "https://facebook.com/ctnails" },
  ],
  searchPlaceholder: "Search services...",
  cartEmptyText: "Your cart is empty",
  cartCheckoutText: "Book Appointment",
  continueShoppingText: "Continue Browsing",
  menuBackgroundImage: "/images/menu-bg.jpg",
};

// ─── Hero ────────────────────────────────────────────────────────────────────

export interface HeroConfig {
  tagline: string;
  title: string;
  ctaPrimaryText: string;
  ctaPrimaryTarget: string;
  ctaSecondaryText: string;
  ctaSecondaryTarget: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  tagline: "PREMIUM NAIL CARE",
  title: "Where Beauty\nMeets Serenity",
  ctaPrimaryText: "Book Now",
  ctaPrimaryTarget: "https://fresha.com/ctnails",
  ctaSecondaryText: "View Services",
  ctaSecondaryTarget: "#services",
  // NOTE: Replace with your actual salon interior photo
  // Recommended: Wide landscape shot of your salon entrance or main floor
  backgroundImage: "/images/background.jpg",
};

// ─── SubHero ─────────────────────────────────────────────────────────────────

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface SubHeroConfig {
  tag: string;
  heading: string;
  bodyParagraphs: string[];
  linkText: string;
  linkTarget: string;
  image1: string;
  image2: string;
  stats: Stat[];
}

export const subHeroConfig: SubHeroConfig = {
  tag: "OUR PHILOSOPHY",
  heading: "Crafted with Care,\nDesigned for You",
  bodyParagraphs: [
    "At CT Nails, we believe that beautiful nails are more than just aesthetics—they're a form of self-expression and self-care. Our skilled technicians combine artistry with precision to create looks that reflect your unique style.",
    "Using only premium products and the latest techniques, we ensure every visit leaves you feeling pampered, confident, and absolutely radiant. Your satisfaction is our masterpiece."
  ],
  linkText: "Discover Our Story",
  linkTarget: "#about",
  // NOTE: Replace with your actual finished nail work photos or salon details
  image1: "/images/subhero-1.jpg",
  image2: "/images/subhero-2.jpg",
  stats: [
    { value: 10, suffix: "+", label: "Years Experience" },
    { value: 5000, suffix: "+", label: "Happy Clients" },
    { value: 50, suffix: "+", label: "Nail Designs" },
  ],
};

// ─── Video Section ───────────────────────────────────────────────────────────

export interface VideoSectionConfig {
  tag: string;
  heading: string;
  bodyParagraphs: string[];
  ctaText: string;
  ctaTarget: string;
  backgroundImage: string;
}

export const videoSectionConfig: VideoSectionConfig = {
  tag: "THE EXPERIENCE",
  heading: "Indulge in\nPure Relaxation",
  bodyParagraphs: [
    "Step into our tranquil sanctuary where every detail is designed for your comfort. From our plush massage chairs to our signature aromatherapy, we transform ordinary nail care into an extraordinary escape.",
    "Whether you're preparing for a special occasion or simply treating yourself to some well-deserved me-time, our team is dedicated to making every moment memorable."
  ],
  ctaText: "Book Your Experience",
  ctaTarget: "https://fresha.com/ctnails",
  backgroundImage: "/images/video-section.jpg",
};

// ─── Products (Services) ─────────────────────────────────────────────────────

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
}

export interface ProductsConfig {
  tag: string;
  heading: string;
  description: string;
  viewAllText: string;
  addToCartText: string;
  addedToCartText: string;
  categories: string[];
  products: Product[];
}

export const productsConfig: ProductsConfig = {
  tag: "OUR SERVICES",
  heading: "Signature Treatments",
  description: "From classic manicures to elaborate nail art, discover our range of premium services tailored to elevate your style and nurture your nails.",
  viewAllText: "View All Services",
  addToCartText: "Book This Service",
  addedToCartText: "Added to Booking",
  categories: ["All", "Manicure", "Pedicure", "Enhancements", "Art"],
  products: [
    { 
      id: 1, 
      name: "Classic Manicure", 
      price: 35, 
      category: "Manicure", 
      image: "/images/service-manicure.jpg" 
    },
    { 
      id: 2, 
      name: "Spa Pedicure", 
      price: 55, 
      category: "Pedicure", 
      image: "/images/service-pedicure.jpg" 
    },
    { 
      id: 3, 
      name: "Gel Manicure", 
      price: 50, 
      category: "Manicure", 
      image: "/images/service-gel.jpg" 
    },
    { 
      id: 4, 
      name: "Acrylic Full Set", 
      price: 75, 
      category: "Enhancements", 
      image: "/images/service-acrylic.jpg" 
    },
    { 
      id: 5, 
      name: "Custom Nail Art", 
      price: 25, 
      category: "Art", 
      image: "/images/service-nailart.jpg" 
    },
    { 
      id: 6, 
      name: "Luxury Add-Ons", 
      price: 20, 
      category: "Enhancements", 
      image: "/images/service-addon.jpg" 
    },
  ],
};

// ─── Features ────────────────────────────────────────────────────────────────

export interface Feature {
  icon: "Truck" | "ShieldCheck" | "Leaf" | "Heart";
  title: string;
  description: string;
}

export interface FeaturesConfig {
  features: Feature[];
}

export const featuresConfig: FeaturesConfig = {
  features: [
    { 
      icon: "ShieldCheck", 
      title: "Sanitized Tools", 
      description: "Hospital-grade sterilization for every tool. Your safety is our priority." 
    },
    { 
      icon: "Leaf", 
      title: "Premium Products", 
      description: "Only the finest polishes and treatments for long-lasting, healthy nails." 
    },
    { 
      icon: "Heart", 
      title: "Expert Care", 
      description: "Certified technicians with years of experience in nail artistry." 
    },
    { 
      icon: "Truck", 
      title: "Easy Booking", 
      description: "Book anytime through Fresha. Flexible scheduling to fit your lifestyle." 
    },
  ],
};

// ─── Blog (Journal) ──────────────────────────────────────────────────────────

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  image: string;
  excerpt: string;
}

export interface BlogConfig {
  tag: string;
  heading: string;
  viewAllText: string;
  readMoreText: string;
  posts: BlogPost[];
}

export const blogConfig: BlogConfig = {
  tag: "JOURNAL",
  heading: "Nail Care Insights",
  viewAllText: "View All Articles",
  readMoreText: "Read More",
  posts: [
    { 
      id: 1, 
      title: "2024 Nail Trends to Watch", 
      date: "March 1, 2024", 
      image: "/images/blog-1.jpg",
      excerpt: "From minimalist chic to bold artistic expressions, discover the nail trends defining this year."
    },
    { 
      id: 2, 
      title: "The Art of Nail Care", 
      date: "February 15, 2024", 
      image: "/images/blog-2.jpg",
      excerpt: "Learn how to maintain healthy, beautiful nails between salon visits with our expert tips."
    },
    { 
      id: 3, 
      title: "Seasonal Nail Inspiration", 
      date: "January 28, 2024", 
      image: "/images/blog-3.jpg",
      excerpt: "Embrace the changing seasons with nail art that captures the essence of each moment."
    },
  ],
};

// ─── FAQ ─────────────────────────────────────────────────────────────────────

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface FaqConfig {
  tag: string;
  heading: string;
  ctaText: string;
  ctaTarget: string;
  faqs: FaqItem[];
}

export const faqConfig: FaqConfig = {
  tag: "SUPPORT",
  heading: "Frequently Asked Questions",
  ctaText: "Still have questions? Contact us",
  ctaTarget: "#contact",
  faqs: [
    { 
      id: 1, 
      question: "How do I book an appointment?", 
      answer: "Booking is easy! Simply click any 'Book Now' button on our website to be redirected to our Fresha booking page. You can select your preferred service, date, and time slot."
    },
    { 
      id: 2, 
      question: "What is your cancellation policy?", 
      answer: "We understand plans change. We kindly request at least 24 hours notice for cancellations or rescheduling. Late cancellations may be subject to a fee."
    },
    { 
      id: 3, 
      question: "How long do gel manicures last?", 
      answer: "With proper care, our gel manicures typically last 2-3 weeks without chipping. We recommend using cuticle oil daily and wearing gloves for household chores."
    },
    { 
      id: 4, 
      question: "Do you accept walk-ins?", 
      answer: "While we recommend booking in advance to secure your preferred time, we do accommodate walk-ins based on availability. Call ahead to check!"
    },
    { 
      id: 5, 
      question: "What safety measures do you follow?", 
      answer: "We maintain the highest hygiene standards. All tools are sterilized using hospital-grade autoclave, and we use disposable files and buffers for each client."
    },
  ],
};

// ─── About ───────────────────────────────────────────────────────────────────

export interface AboutSection {
  tag: string;
  heading: string;
  paragraphs: string[];
  quote: string;
  attribution: string;
  image: string;
  backgroundColor: string;
  textColor: string;
}

export interface AboutConfig {
  sections: AboutSection[];
}

export const aboutConfig: AboutConfig = {
  sections: [],
};

// ─── Contact ─────────────────────────────────────────────────────────────────

export interface FormFields {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
}

export interface ContactConfig {
  heading: string;
  description: string;
  locationLabel: string;
  location: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  formFields: FormFields;
  submitText: string;
  submittingText: string;
  submittedText: string;
  successMessage: string;
  backgroundImage: string;
}

export const contactConfig: ContactConfig = {
  heading: "Get in Touch",
  description: "Have questions or special requests? We'd love to hear from you. Reach out and our team will get back to you within 24 hours.",
  locationLabel: "Visit Us",
  location: "123 Beauty Lane, Suite 100\nYour City, ST 12345",
  emailLabel: "Email",
  email: "hello@ctnails.com",
  phoneLabel: "Call Us",
  phone: "(555) 123-4567",
  formFields: {
    nameLabel: "Your Name",
    namePlaceholder: "Jane Doe",
    emailLabel: "Email Address",
    emailPlaceholder: "jane@example.com",
    messageLabel: "Your Message",
    messagePlaceholder: "Tell us how we can help...",
  },
  submitText: "Send Message",
  submittingText: "Sending...",
  submittedText: "Sent!",
  successMessage: "Thank you for reaching out! We'll be in touch soon.",
  // NOTE: Replace with your actual salon exterior or storefront photo
  backgroundImage: "/images/salon-interior-real.jpg",
};

// ─── Footer ──────────────────────────────────────────────────────────────────

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: FooterLink[];
}

export interface FooterSocialLink {
  icon: string;
  label: string;
  href: string;
}

export interface FooterConfig {
  brandName: string;
  brandDescription: string;
  newsletterHeading: string;
  newsletterDescription: string;
  newsletterPlaceholder: string;
  newsletterButtonText: string;
  newsletterSuccessText: string;
  linkGroups: FooterLinkGroup[];
  legalLinks: FooterLink[];
  copyrightText: string;
  socialLinks: FooterSocialLink[];
}

export const footerConfig: FooterConfig = {
  brandName: "CT Nails",
  brandDescription: "Premium nail care in a serene, modern environment. Book your experience today and discover the art of beautiful nails.",
  newsletterHeading: "Stay Updated",
  newsletterDescription: "Subscribe for exclusive offers, nail care tips, and seasonal promotions.",
  newsletterPlaceholder: "Enter your email",
  newsletterButtonText: "Subscribe",
  newsletterSuccessText: "Thank you for subscribing!",
  linkGroups: [
    {
      title: "Services",
      links: [
        { label: "Manicures", href: "#services" },
        { label: "Pedicures", href: "#services" },
        { label: "Gel & Acrylics", href: "#services" },
        { label: "Nail Art", href: "#services" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#about" },
        { label: "Our Story", href: "#about" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "#contact" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "FAQs", href: "#faq" },
        { label: "Booking", href: "https://fresha.com/ctnails" },
        { label: "Gift Cards", href: "#" },
        { label: "Policies", href: "#" },
      ],
    },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
  copyrightText: "© 2024 CT Nails. All rights reserved.",
  socialLinks: [
    { icon: "Instagram", label: "Instagram", href: "https://instagram.com/ctnails" },
    { icon: "Facebook", label: "Facebook", href: "https://facebook.com/ctnails" },
  ],
};
