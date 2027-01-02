/**
 * 16 Major Indian City Website Design & Digital Marketing Location Pages
 * Zero overlap with existing 156 SEO landing pages.
 */
const CITIES = [
  { slug: 'website-design-mumbai', label: 'Website Design Mumbai', city: 'Mumbai', state: 'Maharashtra', focus: 'FinTech, D2C Brands & Corporate Enterprises', hero: '/images/hero1.webp' },
  { slug: 'website-design-delhi', label: 'Website Design Delhi', city: 'Delhi NCR', state: 'Delhi', focus: 'B2B Enterprises, SaaS & Legal/Consulting Firms', hero: '/images/innovate_future.webp' },
  { slug: 'website-design-ahmedabad', label: 'Website Design Ahmedabad', city: 'Ahmedabad', state: 'Gujarat', focus: 'Manufacturing, Textiles, Pharma & Export Portals', hero: '/images/tech_capabilities.webp' },
  { slug: 'website-design-hyderabad', label: 'Website Design Hyderabad', city: 'Hyderabad', state: 'Telangana', focus: 'SaaS Startups, Healthcare & IT Services', hero: '/images/hero_boy_dev.webp' },
  { slug: 'website-design-kanpur', label: 'Web Design Kanpur', city: 'Kanpur', state: 'Uttar Pradesh', focus: 'Industrial Suppliers, Leather/Export & Education', hero: '/images/hero1.webp' },
  { slug: 'website-design-lucknow', label: 'Web Design Lucknow', city: 'Lucknow', state: 'Uttar Pradesh', focus: 'Healthcare Clinics, Real Estate & EdTech Institutes', hero: '/images/innovate_future.webp' },
  { slug: 'website-design-raipur', label: 'Web Design Raipur', city: 'Raipur', state: 'Chhattisgarh', focus: 'Steel & Industrial B2B, Real Estate & Local Retail', hero: '/images/tech_capabilities.webp' },
  { slug: 'website-design-bangalore', label: 'Web Design Bangalore', city: 'Bangalore', state: 'Karnataka', focus: 'High-Growth Startups, SaaS & AI Platforms', hero: '/images/hero_boy_dev.webp' },
  { slug: 'website-design-chennai', label: 'Website Design Chennai', city: 'Chennai', state: 'Tamil Nadu', focus: 'Automotive, SaaS, Healthcare & B2B Engineering', hero: '/images/hero1.webp' },
  { slug: 'website-design-pune', label: 'Website Design Pune', city: 'Pune', state: 'Maharashtra', focus: 'IT Product Companies, EdTech & Manufacturing', hero: '/images/innovate_future.webp' },
  { slug: 'website-design-ranchi', label: 'Website Design Ranchi', city: 'Ranchi', state: 'Jharkhand', focus: 'Institutions, Mining/Industrial Supply & Hospitality', hero: '/images/tech_capabilities.webp' },
  { slug: 'website-design-indore', label: 'Website Design Indore', city: 'Indore', state: 'Madhya Pradesh', focus: 'D2C E-Commerce, Coaching & Commercial Enterprises', hero: '/images/hero_boy_dev.webp' },
  { slug: 'website-design-visakhapatnam', label: 'Web Design Visakhapatnam', city: 'Visakhapatnam', state: 'Andhra Pradesh', focus: 'Logistics, Maritime/Export, Tourism & Healthcare', hero: '/images/hero1.webp' },
  { slug: 'website-design-jaipur', label: 'Web Design Jaipur', city: 'Jaipur', state: 'Rajasthan', focus: 'Jewelry E-Commerce, Heritage Tourism & Handicrafts', hero: '/images/innovate_future.webp' },
  { slug: 'website-design-chandigarh', label: 'Web Design Chandigarh', city: 'Chandigarh', state: 'Punjab & Haryana', focus: 'Immigration/EdTech, Clinics & Boutique Brands', hero: '/images/tech_capabilities.webp' },
  { slug: 'website-design-madurai', label: 'Web Design Madurai', city: 'Madurai', state: 'Tamil Nadu', focus: 'Textiles, Hospitals, Travel & Regional Commerce', hero: '/images/hero_boy_dev.webp' }
];

module.exports = CITIES.map(c => ({
  slug: c.slug,
  label: c.label,
  kw: `Website Design Company in ${c.city}`,
  secondaryKw: `web development ${c.city}, SEO services ${c.city}, digital marketing agency ${c.city}, custom website ${c.state}`,
  cat: `${c.city} Web & Growth`,
  region: `${c.city}, ${c.state}`,
  city: c.city,
  state: c.state,
  local: false,
  hero: c.hero,
  parentHub: '/locations/',
  related: ['/services/web-dev/', '/services/seo/', '/services/ecommerce/', '/corporate-website-design-india/'],
  lead: `High-converting custom websites, 90+ PageSpeed engineering, and ROI-driven SEO tailored for ${c.focus} in ${c.city}, ${c.state}.`,
  problems: [
    [`Generic Templates Failing ${c.city} Buyers`, `In a competitive market like ${c.city}, slow off-the-shelf themes lose high-intent prospects within seconds.`],
    [`Low Visibility in ${c.city} Google Searches`, `Without clean Core Web Vitals, local schema, and city-targeted service architecture, competitors capture your organic leads.`],
    [`Disconnected Forms & Slow Follow-Ups`, `Inquiries without instant WhatsApp/CRM routing and Nodemailer alerts delay sales response and drop conversion rates.`]
  ],
  deliverables: [
    [`Custom ${c.city} Brand UX`, `Mobile-first UI/UX crafted specifically for ${c.focus} with clear conversion funnels.`],
    ['90+ Core Web Vitals Speed', 'Compressed WebP media, clean semantic HTML/Next.js/WordPress, and Cloudflare edge caching.'],
    [`${c.city} Local & Technical SEO`, 'Structured JSON-LD schema, clean canonical URLs, and high-intent regional keyword targeting.'],
    ['WhatsApp, CRM & Analytics Sync', 'Instant WhatsApp lead triggers, GA4 conversion tracking, and full source-code ownership.']
  ],
  stack: ['HTML5 / Next.js', 'React / WordPress', 'Node.js API', 'Cloudflare CDN', 'Technical SEO', 'GA4 + GTM'],
  faqs: [
    [`How does Pabitra Technology deliver website projects for ${c.city} clients remotely?`, `Our Bhubaneswar engineering HQ works seamlessly with ${c.city} businesses via live staging URLs, dedicated WhatsApp/Zoom sprints, and transparent Git milestones.`],
    [`What types of businesses in ${c.city} do you work with?`, `We specialize in ${c.focus}, building corporate websites, e-commerce stores, custom CRMs, and full-funnel SEO/Ads campaigns.`],
    [`How long does a custom ${c.city} business website take?`, `Most custom business websites launch in 2 to 4 weeks with full mobile optimization, SEO setup, and training.`]
  ]
}));
