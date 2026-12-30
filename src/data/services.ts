import {
  AppWindow,
  BarChart3,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Gauge,
  Hammer,
  LayoutDashboard,
  Lightbulb,
  Megaphone,
  MessageCircle,
  Palette,
  PenTool,
  PhoneCall,
  ReceiptText,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  /** One short line: what the client gets. */
  description: string;
  featured?: boolean;
}

/** Full service list. No prices: every project is quoted on its real scope. */
export const services: Service[] = [
  {
    icon: Store,
    title: "Small Business Websites",
    description: "Get found on Google and turn visitors into calls, WhatsApp messages and walk-ins.",
    featured: true,
  },
  {
    icon: Building2,
    title: "Business Websites",
    description: "Polished, multi-page sites that present your brand and build trust.",
  },
  {
    icon: Megaphone,
    title: "Landing Pages",
    description: "One focused page for an ad, an offer or a product launch.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Stores",
    description: "Sell your products online with a store you own: no marketplace fees.",
  },
  {
    icon: ShoppingBag,
    title: "Orders & Bookings",
    description: "Online orders, table or appointment bookings, and UPI or card payments.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Ordering",
    description: "Customers pick from your site and order straight on WhatsApp.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin Panel & CMS",
    description: "Update prices, photos and offers yourself, right from your phone.",
  },
  {
    icon: AppWindow,
    title: "Web Applications",
    description: "Dashboards, portals and custom platforms built around your workflow.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Android and iOS apps, published on the Play Store and App Store.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Clean, easy-to-use designs for websites and apps, before any code.",
  },
  {
    icon: RefreshCw,
    title: "Website Redesign",
    description: "Give an old or slow website a modern, fast, mobile-friendly refresh.",
  },
  {
    icon: Gauge,
    title: "Speed & Performance",
    description: "Make a slow site load fast, so visitors stay instead of leaving.",
  },
  {
    icon: Search,
    title: "SEO & Google Presence",
    description: "Search setup, Google Business Profile, local listings and reviews.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reports",
    description: "See how many people visited, called or asked for directions.",
  },
  {
    icon: Rocket,
    title: "Deployment & Hosting",
    description: "Domain, SSL, hosting and business email, all in your own name.",
  },
  {
    icon: ShieldCheck,
    title: "Care & Maintenance",
    description: "Backups, security updates and regular changes after launch.",
  },
];

/** Smaller extras that can be added to any project. */
export const serviceExtras = [
  "Scroll, 3D & animated product stories",
  "Live Google reviews on your site",
  "Hindi & Urdu versions",
  "Logo clean-up & simple logo design",
  "Instagram & Facebook page setup",
  "Photo editing & cut-outs",
  "Extra pages as you grow",
];

/** Three ways a client can start, depending on how clear their idea is. */
export const startingPoints = [
  {
    icon: PenTool,
    title: "You have a design",
    description: "Send us your layout, sketches or reference sites. We build it exactly as you picture it.",
  },
  {
    icon: Lightbulb,
    title: "You have an idea",
    description: "Tell us what you want. We shape it into a design and refine it with you.",
  },
  {
    icon: Sparkles,
    title: "Leave it to us",
    description: "No idea where to start? We guide you, show samples and create everything for you.",
  },
];

/** How a project runs, start to finish. Kept short on purpose. */
export const process = [
  { icon: PhoneCall, title: "Reach out", description: "Message, email or call us." },
  { icon: CalendarCheck, title: "Meet & discuss", description: "Your goals, timeline, references and our samples." },
  { icon: ReceiptText, title: "Clear quote", description: "An itemised price. No hidden costs." },
  { icon: PenTool, title: "Design", description: "From your references, or created for you." },
  { icon: ClipboardCheck, title: "Your approval", description: "Revisions until it’s exactly right." },
  { icon: Hammer, title: "Build & launch", description: "Developed, tested on real phones, deployed." },
  { icon: ShieldCheck, title: "Care", description: "Updates, backups and support after launch." },
];

/** Answers to the questions that stop people from getting in touch. */
export const faqs = [
  {
    question: "How much will my website cost?",
    answer:
      "It depends on what you need: pages, features, admin panel, SEO. After a short call you get a clear, itemised quote, so you only pay for what you choose.",
  },
  {
    question: "How long does it take?",
    answer:
      "A simple business website usually takes one to three weeks. Larger sites and apps take longer. We agree on a timeline before we start and keep you updated.",
  },
  {
    question: "Will I see the design before it’s built?",
    answer:
      "Yes. You approve the design first, and you can ask for changes along the way. Nothing goes live without your OK.",
  },
  {
    question: "Who owns the website?",
    answer:
      "You do. Domain, hosting and accounts are set up in your name, so your website is always yours.",
  },
  {
    question: "Can I update it myself later?",
    answer:
      "Yes, with an admin panel you can change prices, photos and offers from your phone. Or we handle updates for you with a care plan.",
  },
  {
    question: "What if I don’t know what I need?",
    answer:
      "That’s completely fine. Tell us about your business, and we’ll suggest what makes sense and show you samples before you decide anything.",
  },
];
