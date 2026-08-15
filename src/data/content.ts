import {
  Atom,
  BarChart,
  Boxes,
  Building2,
  Code2,
  Database,
  Figma,
  Flame,
  GitBranch,
  Github,
  Globe,
  Layers,
  Layout,
  LineChart,
  Mail,
  Monitor,
  MousePointerClick,
  Palette,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Type,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react';

export type Tech = { name: string; icon: LucideIcon; color: string };

export const techStack: Record<
  'frontend' | 'backend' | 'animation' | 'tools' | 'performance',
  { label: string; icon: LucideIcon; items: Tech[] }
> = {
  frontend: {
    label: 'Frontend',
    icon: Layout,
    items: [
      { name: 'React', icon: Atom, color: '#61dafb' },
      { name: 'Vite', icon: Zap, color: '#bd34fe' },
      { name: 'TypeScript', icon: Type, color: '#3178c6' },
      { name: 'JavaScript ES6+', icon: Code2, color: '#f7df1e' },
      { name: 'HTML5', icon: Globe, color: '#e34f26' },
      { name: 'CSS3', icon: Layers, color: '#1572b6' },
      { name: 'Tailwind CSS', icon: Wind, color: '#38bdf8' },
      { name: 'Next.js', icon: Boxes, color: '#ffffff' },
      { name: 'Shadcn UI', icon: Layout, color: '#e4e4e7' },
      { name: 'Bootstrap', icon: Layers, color: '#7952b3' },
      { name: 'Redux Toolkit', icon: Boxes, color: '#764abc' },
      { name: 'React Router', icon: GitBranch, color: '#ca4245' },
    ],
  },
  backend: {
    label: 'Backend & Database',
    icon: Database,
    items: [
      { name: 'Firebase', icon: Flame, color: '#ffca28' },
      { name: 'REST APIs', icon: Globe, color: '#60a5fa' },
      { name: 'Node.js', icon: Boxes, color: '#68a063' },
    ]   
  },
  animation: {
    label: 'Animation',
    icon: Sparkles,
    items: [
      { name: 'Framer Motion', icon: Sparkles, color: '#ff5cf0' },
      { name: 'GSAP', icon: LineChart, color: '#88ce02' },
      { name: 'Three.js', icon: Boxes, color: '#049ef4' },
    ],
  },
  tools: {
    label: 'Tools',
    icon: Terminal,
    items: [
      { name: 'Git', icon: GitBranch, color: '#f05133' },
      { name: 'GitHub', icon: Github, color: '#ffffff' },
      { name: 'Figma', icon: Figma, color: '#f24e1e' },
      { name: 'VS Code', icon: Code2, color: '#007acc' },
      { name: 'Vercel', icon: Rocket, color: '#ffffff' },
      { name: 'Netlify', icon: Globe, color: '#32e6e2' },
    ],
  },
  performance: {
    label: 'Performance',
    icon: ShieldCheck,
    items: [
      { name: 'Responsive Design', icon: Smartphone, color: '#38bdf8' },
      { name: 'Accessibility (WCAG)', icon: ShieldCheck, color: '#34e0c8' },
      { name: 'SEO Optimization', icon: LineChart, color: '#f59e0b' },
      { name: 'Lazy Loading', icon: MousePointerClick, color: '#a78bfa' },
      { name: 'Code Splitting', icon: Layers, color: '#60a5fa' },
      { name: 'Image Optimization', icon: Monitor, color: '#34d399' },
    ],
  },
};

export type Service = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export const services: Service[] = [
  {
    icon: Building2,
    title: 'Business Website Development',
    desc: 'Modern business websites for restaurants, clinics, bakeries, salons, and startups with responsive layouts and premium UI.',
  },
  {
    icon: Rocket,
    title: 'Landing Page Development',
    desc: 'High-converting landing pages optimized for marketing campaigns, product launches, and lead generation.',
  },
  {
    icon: BarChart,
    title: 'Dashboard Development',
    desc: 'Modern admin dashboards with analytics, reports, charts, CRUD operations, authentication, and role-based access.',
  },
  {
    icon: Palette,
    title: 'Website Redesign',
    desc: 'Transform outdated websites into modern, responsive, premium user experiences.',
  },
  {
    icon: Database,
    title: 'Backend & API Integration',
    desc: 'Authentication, database integration, REST APIs, real-time data, contact forms, and backend functionality for modern web apps.',
  },
  {
    icon: Monitor,
    title: 'UI Implementation',
    desc: 'Convert Figma designs into pixel-perfect React applications with reusable components and smooth animations.',
  },
];

export type Project = {
  title: string;
  category: string;
  image: string;
  alt: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  process: string;
  challenges: string;
  features: string[];
  tech: string[];
  live: string;
  repo: string;
  accent: string;
};

export const projects: Project[] = [
  {
    title: 'Premium Restaurant Website',
    category: 'Restaurant & Hospitality Website',
    image: '/images/projects/restaurant_.png.png',
    alt: 'Original Spice Garden restaurant website screenshot',
    description:
      'A modern restaurant management website crafted for an Indian restaurant. It includes an elegant menu showcase, online table reservation interface, food ordering experience, chef highlights, customer reviews, daily and weekly sales dashboard, analytics cards, responsive design, and premium UI that reflects a real business product.',
    problem: 'The restaurant needed one polished digital experience for showcasing its menu, taking reservations, and making ordering feel effortless.',
    solution: 'I shaped the brand into a warm, conversion-focused website with clear navigation, bold food visuals, and fast paths to ordering and booking.',
    impact: 'A stronger first impression, easier table bookings, and a more premium online ordering journey for returning customers.',
    process: 'Discovery, visual direction, responsive interface design, interaction polish, and cross-device refinement.',
    challenges: 'Balancing a rich restaurant atmosphere with readable content and clear actions across smaller screens.',
    features: [
      'Premium Food Menu',
      'Table Reservation',
      'Online Ordering',
      'Sales Dashboard',
      'Daily Reports',
      'Weekly Reports',
      'Customer Reviews',
      'Responsive Design',
      'Modern Dashboard UI',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    live: 'https://spice-garden-restaurant-gilt.vercel.app/',
    repo: '#',
    accent: 'from-orange-400/80 to-red-400/70',
  },
  {
    title: 'Client Healthcare Website',
    category: 'Healthcare Website',
    image: '/images/projects/shreecare.png.png',
    alt: 'Original ShreeCare medical clinic website screenshot',
    description:
      'A premium medical clinic website designed for modern healthcare providers. The website offers an intuitive appointment booking experience, detailed doctor profiles, medical services, health packages, patient testimonials, emergency contact information, and a clean, trustworthy user interface.',
    problem: 'Patients needed to quickly understand the clinic, trust its care team, and book the right appointment without confusion.',
    solution: 'I created a calm healthcare experience with clear service discovery, doctor credibility, emergency contact visibility, and prominent booking actions.',
    impact: 'A more confident patient journey with improved clarity around specialties, appointments, and the clinic’s care promise.',
    process: 'Healthcare content planning, accessible visual hierarchy, responsive development, and interaction testing.',
    challenges: 'Making important medical information feel approachable while keeping emergency and appointment actions highly visible.',
    features: [
      'Modern Healthcare Landing Page',
      'Online Appointment Booking',
      'Doctor Profiles',
      'Medical Services Showcase',
      'Health Packages',
      'Patient Testimonials',
      'Emergency Contact Section',
      'Responsive Design',
      'SEO Optimized',
      'Premium UI/UX',
      'Smooth Animations',
      'Contact Form Integration',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    live: 'https://shreecare-medical-clinic.vercel.app/',
    repo: '#',
    accent: 'from-sky-400/80 to-cyan-400/70',
  },
  {
    title: 'Premium Bakery Website',
    category: 'Food & Beverage Website',
    image: '/images/projects/image.png',
    alt: 'Original Sweet Crumble bakery website screenshot',
    description:
      'A premium bakery management website designed for modern bakeries. Features an elegant storefront, product catalog, online ordering, category browsing, featured products, inventory-friendly product management, customer testimonials, responsive UI, and a beautiful shopping experience.',
    problem: 'The bakery needed its freshness, craft, and product range to come through immediately while making online ordering simple.',
    solution: 'I built a warm storefront-led experience that pairs appetite appeal with clear product discovery, ordering, and brand storytelling.',
    impact: 'A memorable bakery presence that helps visitors explore products faster and take action with confidence.',
    process: 'Brand mood exploration, storefront composition, mobile-first layout work, and polished ordering touchpoints.',
    challenges: 'Keeping text readable over a visual bakery scene while preserving the inviting, handcrafted feeling of the brand.',
    features: [
      'Beautiful Landing Page',
      'Product Showcase',
      'Category Filtering',
      'Online Ordering UI',
      'Featured Products',
      'Responsive Design',
      'Modern Animations',
      'Premium UI Components',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    live: 'https://sweet-crumble-artisan-bakery.vercel.app/',
    repo: '#',
    accent: 'from-amber-400/80 to-rose-400/70',
  },
];

export type Plan = {
  name: string;
  price: string;
  note?: string;
  badge?: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: 'Starter Website',
    price: '₹7,999',
    features: [
      'Up to 5 Pages',
      'Responsive Design',
      'Premium UI Design',
      'Contact Form',
      'Basic SEO',
      'Performance Optimization',
      'WhatsApp Integration',
      'Delivery in 5–7 Days',
      '2 Free Revisions',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Professional Business Website',
    price: '₹17,999',
    badge: 'Most Popular',
    featured: true,
    features: [
      'Up to 10 Pages',
      'Premium UI/UX',
      'Admin Dashboard',
      'Backend Integration',
      'Authentication',
      'CRUD Operations',
      'Database Integration',
      'WhatsApp & Email Integration',
      'SEO Optimization',
      'Performance Optimization',
      'Responsive Design',
      'Deployment',
      '30 Days Support',
      '3 Free Revisions',
    ],
    cta: 'Hire Me',
  },
  {
    name: 'Premium Custom Web Application',
    price: 'Starting from ₹34,999',
    features: [
      'Fully Custom Solution',
      'Advanced Dashboard',
      'Authentication & Authorization',
      'Database Backend',
      'Real-time Features',
      'API Integration',
      'AI Integration',
      'Premium Animations',
      'Performance Optimization',
      'Deployment',
      '30 Days Support',
      'Post-Launch Consultation',
    ],
    cta: "Let's Talk",
  },
];


export const faqs: { q: string; a: string }[] = [
  {
    q: 'What types of websites do you build?',
    a: 'I build premium business websites, restaurant websites, bakery websites, medical clinic websites, portfolios, landing pages, dashboards, and custom web applications tailored to business needs.',
  },
  {
    q: 'What do you need before we get started?',
    a: 'I need your business requirements, logo, branding assets, content, preferred color scheme, feature list, and any design inspiration or reference websites.',
  },
  {
    q: 'How does the project development process work?',
    a: 'The process includes requirement gathering, UI/UX planning, development, testing, client review, revisions, deployment, and post-launch support to ensure a smooth and successful delivery.',
  },
  {
    q: 'What is the starting price for a project?',
    a: 'Business websites start from ₹9,999. The final cost depends on the project scope, features, design complexity, and timeline.',
  },
  {
    q: 'Can you build a website from my Figma or Adobe XD design?',
    a: 'Yes. I can convert your Figma or Adobe XD designs into fully responsive, pixel-perfect React applications.',
  },
  {
    q: 'Will my website work on mobile devices?',
    a: 'Yes. Every website is fully responsive and optimized for desktop, tablet, and mobile devices.',
  },
  {
    q: 'Can I request additional features after the project starts?',
    a: 'Absolutely. New features can be added at any stage after discussing the updated requirements and timeline.',
  },
  {
    q: 'Will I own the website after completion?',
    a: 'Yes. Once the project is completed and payment is finalized, you receive full ownership of the source code and project files.',
  },
  {
    q: 'Do you provide website maintenance?',
    a: 'Yes. I offer ongoing maintenance, updates, bug fixes, and performance improvements after project delivery.',
  },
  {
    q: 'Why should I choose you?',
    a: 'I focus on building premium, modern, responsive, and high-performance web applications with clean code, beautiful UI/UX, and scalable architecture that help businesses grow online.',
  },
];

export const highlights: string[] = [
  'Modern UI/UX',
  'Fully Responsive',
  'Performance Optimized',
  'Production-Ready Architecture',
  'Reusable Components',
  'Clean Code',
  'Cross Browser Support',
  'Pixel Perfect UI',
];

export const socials = {
  // github: 'https://github.com/',
  // linkedin: 'https://www.linkedin.com/',
  email: 'mailto:nehitha2021@gmail.com',
  whatsapp: 'https://wa.me/917339691911',
};

export const whatsappLink = `${socials.whatsapp}?text=${encodeURIComponent(
  'Hello, I would like to discuss a project.'
)}`;

export { Mail };
