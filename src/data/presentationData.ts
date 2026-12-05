export interface ContactDetails {
  website: string;
  email: string;
  instagram: string;
  location: string;
}

export type ImageSlotId =
  | 'cover'
  | 'portrait'
  | 'hospitality'
  | 'digital'
  | 'destination';

export type CustomImagesMap = Record<ImageSlotId, string>;

export interface SlideMeta {
  number: number;
  title: string;
  division: 'Studio' | 'Creative Studio' | 'Digital Solutions' | 'Contact';
  theme: 'ivory' | 'sand' | 'greige' | 'visuals';
}

export const DEFAULT_CONTACT_DETAILS: ContactDetails = {
  website: 'https://28wq6hxx56.wixsite.com/portfolio-pro',
  email: 'Glesspro@hotmail.com',
  instagram: 'Gl.ess',
  location: 'Belgium',
};

export const DEFAULT_IMAGES: CustomImagesMap = {
  cover: '/assets/aistudio/IMG_4307_d691b5f1.jpg',
  portrait: '/assets/aistudio/IMG_8328_dbb7935e.jpg',
  hospitality: '/src/assets/images/hospitality_gastronomy_1795698275095.jpg',
  digital: '/src/assets/images/digital_workspace_minimal_1795698275707.jpg',
  destination: '/assets/aistudio/IMG_7954_a9fb7476.jpg',
};

export const IMAGE_SLOT_LABELS: Record<ImageSlotId, { label: string; context: string }> = {
  cover: {
    label: 'Studio Architecture',
    context: 'Cover & Creative Introduction',
  },
  portrait: {
    label: 'Editorial Portrait',
    context: 'About & Brand Identity',
  },
  hospitality: {
    label: 'Gastronomy & Hospitality',
    context: 'Photography Services & Packages',
  },
  digital: {
    label: 'Minimalist Workspace',
    context: 'GL.ESS Digital Introduction',
  },
  destination: {
    label: 'Destination Architecture',
    context: 'Hospitality & UGC Showcase',
  },
};

export const SLIDES: SlideMeta[] = [
  { number: 1, title: 'Cover — GL.ESS', division: 'Studio', theme: 'visuals' },
  { number: 2, title: 'About the Studio', division: 'Studio', theme: 'visuals' },
  { number: 3, title: 'Brand Identity & Two Divisions', division: 'Studio', theme: 'ivory' },
  { number: 4, title: 'Creative Studio Introduction', division: 'Creative Studio', theme: 'sand' },
  { number: 5, title: 'Photography & Video Services', division: 'Creative Studio', theme: 'visuals' },
  { number: 6, title: 'Creative Packages & Pricing', division: 'Creative Studio', theme: 'visuals' },
  { number: 7, title: 'Hospitality & UGC', division: 'Creative Studio', theme: 'visuals' },
  { number: 8, title: 'Digital Studio Introduction', division: 'Digital Solutions', theme: 'greige' },
  { number: 9, title: 'Website Design', division: 'Digital Solutions', theme: 'greige' },
  { number: 10, title: 'Workflow Automation', division: 'Digital Solutions', theme: 'greige' },
  { number: 11, title: 'AI Integration', division: 'Digital Solutions', theme: 'greige' },
  { number: 12, title: 'Digital Optimization', division: 'Digital Solutions', theme: 'greige' },
  { number: 13, title: 'Digital Business Packages', division: 'Digital Solutions', theme: 'ivory' },
  { number: 14, title: 'Monthly Support & Conditions', division: 'Digital Solutions', theme: 'ivory' },
  { number: 15, title: 'Contact & Closing', division: 'Contact', theme: 'greige' },
];

export const CREATIVE_SERVICES = [
  {
    index: '01',
    name: 'Professional Photography',
    detail: 'Editorial stills, brand imagery, and natural-light visual essays.',
  },
  {
    index: '02',
    name: 'Cinematic Video Production',
    detail: 'Story-driven short films, reels, and atmospheric motion pieces.',
  },
  {
    index: '03',
    name: 'Social Media Content Creation',
    detail: 'Cohesive vertical formats designed for contemporary editorial feeds.',
  },
  {
    index: '04',
    name: 'UGC Content',
    detail: 'Authentic, refined creator-led narratives tailored to brand voice.',
  },
  {
    index: '05',
    name: 'Creative Direction',
    detail: 'Visual concepting, mood articulation, styling, and art direction.',
  },
  {
    index: '06',
    name: 'Visual Storytelling',
    detail: 'Narrative framing that translates brand identity into lasting imagery.',
  },
  {
    index: '07',
    name: 'Travel & Hospitality Content',
    detail: 'Boutique hotels, architectural destinations, and spatial experiences.',
  },
  {
    index: '08',
    name: 'Beauty & Lifestyle Content',
    detail: 'Intimate textures, sensory rituals, and tactile product storytelling.',
  },
  {
    index: '09',
    name: 'Gastronomy & Restaurant Photography',
    detail: 'Culinary craft, table compositions, and dining atmosphere.',
  },
];

export const CREATIVE_PACKAGES = [
  {
    tier: 'ESSENTIAL CONTENT',
    price: '€250',
    subtitle: 'Focused visual foundation for emerging campaigns.',
    items: [
      '1 vertical video (15–30 seconds)',
      '5 professionally edited photographs',
      'Editing and color grading',
      'Creative direction',
    ],
  },
  {
    tier: 'SIGNATURE CONTENT',
    price: '€450',
    subtitle: 'Balanced storytelling across motion and still photography.',
    items: [
      '2 vertical videos (15–45 seconds)',
      '10 edited photographs',
      'Storytelling and creative direction',
      'Cinematic editing and color grading',
      'One revision per video',
    ],
  },
  {
    tier: 'PREMIUM CAMPAIGN',
    price: '€700',
    subtitle: 'Full editorial production with layered scenes and direction.',
    items: [
      '3 vertical videos',
      '15 edited photographs',
      'Creative concept and storytelling',
      'Multiple scenes and visual atmospheres',
      'Premium editing',
      'One revision per video',
    ],
  },
];

export const ADDITIONAL_CREATIVE_SERVICES = [
  { label: 'Short vertical video', price: 'from €180' },
  { label: 'Extended video', price: 'from €250' },
  { label: '5 edited photographs', price: '€120' },
  { label: '10 edited photographs', price: '€200' },
  { label: 'UGC bundle (3 videos)', price: '€450' },
  { label: 'Additional stories', price: '€50' },
];

export const HOSPITALITY_PACKAGES = [
  {
    tier: 'HOSPITALITY EXPERIENCE',
    price: '€450',
    summary: 'Designed for boutique spaces, dining venues, and intimate brand stays.',
    items: [
      '1 cinematic Reel',
      '10 edited photographs',
      'Atmosphere, details and experience',
    ],
  },
  {
    tier: 'DESTINATION STORY',
    price: '€700–950',
    summary: 'Comprehensive multi-scene production capturing place, architecture, and mood.',
    items: [
      '2–3 cinematic videos',
      '15–20 edited photographs',
      'Visual storytelling',
      'Architecture, lifestyle and destination atmosphere',
    ],
  },
];

export const WEBSITE_SERVICES = [
  { name: 'Landing Page', price: 'from €350' },
  { name: 'Business Website (3–5 pages)', price: 'from €650' },
  { name: 'Professional Website (5–8 pages)', price: 'from €900' },
  { name: 'Portfolio Website', price: 'from €400' },
  { name: 'E-commerce Website', price: 'from €1,000' },
];

export const WEBSITE_INCLUDED = [
  'Responsive design across desktop, tablet, and mobile viewports',
  'Clear page structure and editorial information hierarchy',
  'Contact forms and social media integration',
  'Basic SEO optimization',
  'Website launch and practical handover',
];

export const AUTOMATION_SERVICES = [
  { name: 'Simple Automation', price: 'from €150' },
  { name: 'Multi-step Workflow', price: 'from €300' },
  { name: 'Complete Automation System', price: '€500–700' },
  { name: 'Workflow Audit', price: 'from €100' },
];

export const AUTOMATION_EXAMPLES = [
  'Automated contact forms and email confirmations',
  'Google Sheets and Google Workspace integrations',
  'Automated client follow-ups',
  'Appointment and booking workflows',
  'Business notifications',
  'Data organization and transfer',
];

export const AI_SERVICES = [
  { name: 'AI Business Audit', price: 'from €100' },
  { name: 'AI Tool Configuration', price: 'from €150' },
  { name: 'Simple AI Assistant Setup', price: 'from €250' },
  { name: 'Multi-step AI Solution', price: '€400–600' },
];

export const AI_EXAMPLES = [
  'ChatGPT and Gemini integration',
  'Custom prompt systems',
  'AI-assisted content workflows',
  'FAQ assistants',
  'AI-supported business processes',
  'Integration of AI into existing workflows',
];

export const OPTIMIZATION_SERVICES = [
  { name: 'Digital Audit', price: 'from €100' },
  { name: 'Google Workspace Organization', price: 'from €200' },
  { name: 'Digital Tool Optimization', price: '€150–300' },
  { name: 'Digital Support', price: '€60/hour' },
];

export const OPTIMIZATION_EXAMPLES = [
  'Google Drive organization',
  'Google Sheets dashboards',
  'Business document management',
  'Email organization',
  'Digital process optimization',
  'Centralized information management',
];

export const DIGITAL_PACKAGES = [
  {
    tier: 'DIGITAL STARTER',
    price: '€450',
    audience: 'For independent professionals and small businesses',
    items: [
      'One-page landing website',
      'Contact form',
      'Basic configuration',
      'Website launch',
    ],
  },
  {
    tier: 'BUSINESS AUTOMATION',
    price: '€450',
    audience: 'For businesses looking to save time',
    items: [
      'Workflow analysis',
      'Up to 2 simple automated workflows',
      'Google Workspace integration',
      'Automated notifications',
      'Testing and documentation',
    ],
  },
  {
    tier: 'SMART BUSINESS',
    price: '€750',
    audience: 'A combined digital solution',
    items: [
      'Business website up to 5 pages',
      'One automated workflow',
      'One basic AI tool configuration',
      'Contact form',
      'Basic onboarding and handover',
    ],
  },
];

export const MONTHLY_SUPPORT_PLANS = [
  {
    name: 'BASIC SUPPORT',
    price: '€60/month',
    focus: 'Essential upkeep, light adjustments, and ongoing reliability checks.',
  },
  {
    name: 'DIGITAL CARE',
    price: '€120/month',
    focus: 'Regular maintenance, workflow monitoring, and scheduled updates.',
  },
  {
    name: 'BUSINESS SUPPORT',
    price: '€200/month',
    focus: 'Priority operational support, iterative improvements, and continuous optimization.',
  },
];

export const COMMERCIAL_CONDITIONS_TEXT =
  'All prices are indicative starting prices. Final quotations depend on project scope, complexity, content requirements and delivery timeline. Software subscriptions, hosting, domain names and third-party costs are billed separately. Advertising usage rights and extended content licensing are quoted separately. Custom packages are available upon request.';
