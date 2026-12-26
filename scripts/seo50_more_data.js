/**
 * 50 Additional High-Intent SEO Pages (Zero overlap with existing 128 pages)
 * - 25 Industry & Odisha/India City Solutions
 * - 25 Tech Stack, AI Automation, Cloud, Security & Analytics Pages
 */
module.exports = [
  // ================= A. 25 INDUSTRY & LOCATION SOLUTIONS =================
  {
    slug: 'hospital-management-software-bhubaneswar',
    kw: 'Hospital Management Software in Bhubaneswar',
    secondaryKw: 'clinic management software Bhubaneswar, healthcare ERP Odisha, OPD IPD billing software, ABDM compliant HMS',
    cat: 'Healthcare Tech',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/tech_capabilities.webp',
    parentHub: '/solutions/healthcare/',
    related: ['/services/custom-software/', '/diagnostic-lab-software-odisha/', '/pharma-distributor-software-odisha/', '/api-development-company-bhubaneswar/'],
    lead: 'Custom OPD/IPD management, doctor scheduling, pharmacy billing, and digital patient records engineered for Bhubaneswar hospitals and multi-specialty clinics.',
    problems: [
      ['Paper & Disconnected Billing', 'Eliminate manual token queues, lost prescriptions, and mismatched pharmacy-to-accounts ledgers.'],
      ['Slow Lab & Discharge Turnaround', 'Sync pathology orders, ward bed status, and GST-ready discharge summaries in real time.'],
      ['Missed Follow-Up Appointments', 'Automate WhatsApp appointment confirmations and diagnostic report alerts for patients.']
    ],
    deliverables: [
      ['OPD Token & Doctor Queue', 'Live reception desk queue, slot booking, and multi-doctor consultation routing.'],
      ['IPD Ward & Bed Management', 'Real-time bed occupancy, nursing notes, package billing, and TPA/insurance desk tracking.'],
      ['Pharmacy & Lab Integration', 'Batch-wise stock alerts, barcode lab samples, and auto-linked patient invoices.'],
      ['Patient Portal & WhatsApp Alerts', 'Secure OTP login for patients to download prescriptions, invoices, and lab PDFs.']
    ],
    stack: ['React / Next.js', 'Node.js / PostgreSQL', 'Role-Based Access', 'WhatsApp API', 'PDF Report Engine', 'AWS Cloud'],
    faqs: [
      ['Can the hospital software run on our local clinic server or cloud?', 'Yes. We deploy on secure Indian cloud servers (AWS Mumbai) or hybrid local setups with daily encrypted backups.'],
      ['Does it support pharmacy GST billing and doctor commission reports?', 'Yes. Built-in HSN/GST invoicing, batch expiry tracking, and role-restricted doctor payout summaries are included.'],
      ['Can existing patient records be imported from Excel or legacy software?', 'Yes, we run a structured CSV/Excel migration and staging verification before go-live.']
    ]
  },
  {
    slug: 'school-erp-software-odisha',
    kw: 'School ERP Software in Odisha',
    secondaryKw: 'college management software Odisha, school fee management ERP, student attendance portal Odisha',
    cat: 'EdTech & ERP',
    region: 'Odisha',
    local: true,
    hero: '/images/innovate_future.webp',
    parentHub: '/solutions/education/',
    related: ['/coaching-institute-website-bhubaneswar/', '/services/custom-software/', '/mobile-app-development-odisha/', '/payment-gateway-integration-india/'],
    lead: 'Unified admissions, online fee collection, attendance, timetable, and exam report card software built for schools and colleges across Odisha.',
    problems: [
      ['Manual Fee Registers & Reconciliation', 'Stop chasing cash receipts and bank screenshots with instant UPI/Razorpay fee receipts.'],
      ['Disconnected Parent Communication', 'Send automated absence, homework, and fee-due alerts directly on WhatsApp and parent portals.'],
      ['Exam Result & TC Bottlenecks', 'Generate bulk mark sheets, CBSE/CHSE-aligned report cards, and transfer certificates in minutes.']
    ],
    deliverables: [
      ['Online Admissions & Inquiry CRM', 'Track prospective student inquiries, document uploads, and merit list approvals.'],
      ['UPI Fee & Defaulter Automation', 'Automated installment schedules, late-fee rules, and instant GST/non-GST PDF receipts.'],
      ['Attendance, Timetable & Transport', 'Daily class attendance, teacher substitution schedules, and bus route tracking.'],
      ['Exam Grading & Parent Portal', 'Marks entry by teachers, automated grade calculation, and mobile-friendly parent dashboards.']
    ],
    stack: ['Next.js', 'Laravel / Node.js', 'PostgreSQL', 'Razorpay / UPI', 'WhatsApp Cloud API', 'Cloudflare'],
    faqs: [
      ['Can parents pay school fees via PhonePe, Google Pay, or UPI?', 'Yes. Every fee challan includes a UPI/card checkout link that auto-updates your fee ledger.'],
      ['Do you support multi-branch schools across Odisha?', 'Yes. A single super-admin dashboard can switch between campuses while keeping branch data isolated.'],
      ['How fast can a school go live?', 'Core admissions, student directory, and fee modules typically go live within 3–4 weeks.']
    ]
  },
  {
    slug: 'travel-crm-software-india',
    kw: 'Travel CRM Software in India',
    secondaryKw: 'tour operator CRM India, itinerary builder software, travel agency CRM, hotel cab booking CRM',
    cat: 'Travel Tech',
    region: 'India',
    local: false,
    hero: '/images/hero1.webp',
    parentHub: '/services/crm/',
    related: ['/hotel-booking-engine-odisha/', '/whatsapp-business-api-integration-india/', '/services/custom-software/', '/google-ads-management-india/'],
    lead: 'Purpose-built CRM for Indian tour operators and DMCs—manage leads, build branded itineraries in minutes, track supplier payouts, and automate WhatsApp follow-ups.',
    problems: [
      ['Leads Lost in WhatsApp & Spreadsheets', 'Centralize website, Instagram, Meta Ads, and Justdial inquiries into one assigned sales pipeline.'],
      ['Slow Word/PDF Itinerary Creation', 'Replace copy-paste documents with reusable day-wise templates and instant PDF/web quote links.'],
      ['Missed Supplier & Payment Follow-Ups', 'Track hotel/cab vendor advances, customer installments, and GST margins per booking file.']
    ],
    deliverables: [
      ['Multi-Channel Lead Capture', 'Auto-assign inquiries from Google Ads, Meta Lead Forms, and website calculators to travel counselors.'],
      ['1-Click Itinerary & Quote Builder', 'Generate branded day-by-day itineraries with hotel options, inclusions, and live cost markups.'],
      ['Booking File & Vendor Ledger', 'Manage hotel vouchers, cab driver dispatch, partial payments, and profit-per-trip reports.'],
      ['Automated WhatsApp Reminders', 'Trigger payment reminders, trip countdowns, and post-tour Google Review links automatically.']
    ],
    stack: ['React', 'Node.js / Laravel', 'PostgreSQL', 'WhatsApp Business API', 'Razorpay Links', 'AWS S3'],
    faqs: [
      ['Is this based on your Travel & Hotel CRM suite?', 'Yes. Pabitra Technology builds and customizes proprietary Travel & Hotel CRM workflows for agencies across India.'],
      ['Can we track B2B agent rates separately from B2C packages?', 'Yes. Role-based pricing tiers and agent commission ledgers are supported out of the box.'],
      ['Can it integrate with our existing travel website?', 'Yes, inquiry forms on any WordPress, React, or static site push directly into the CRM pipeline.']
    ]
  },
  {
    slug: 'hotel-booking-engine-odisha',
    kw: 'Hotel Booking Engine & Website in Odisha',
    secondaryKw: 'resort booking website Puri, direct hotel booking Odisha, zero commission hotel website',
    cat: 'Hospitality Tech',
    region: 'Odisha (Puri, Bhubaneswar, Konark)',
    local: true,
    hero: '/images/web.webp',
    parentHub: '/solutions/hospitality/',
    related: ['/travel-crm-software-india/', '/web-development-company-puri/', '/seo-agency-odisha/', '/payment-gateway-integration-india/'],
    lead: 'High-speed hotel websites with zero-commission direct room booking, seasonal tariff rules, and instant UPI checkout for resorts and hotels across Odisha.',
    problems: [
      ['Heavy OTA Commissions (18%–25%)', 'Convert repeat guests and Google Maps searchers into direct zero-commission bookings.'],
      ['Outdated Mobile Galleries', 'Showcase rooms, banquet halls, and Puri/Chilika packages in fast WebP galleries without slow loading.'],
      ['Manual Availability Checks', 'Let guests check live room categories, extra-bed pricing, and pay booking advances online.']
    ],
    deliverables: [
      ['Direct Room & Package Engine', 'Dynamic weekday/weekend/festival tariffs, promo codes, and instant booking vouchers.'],
      ['UPI & Partial Advance Checkout', 'Accept 25%–100% booking advances via Razorpay/Cashfree with automated GST invoices.'],
      ['Banquet & Event Inquiry Funnels', 'Dedicated lead capture for weddings, corporate offsites, and group tours.'],
      ['Local & Google Hotel SEO', 'Schema.org Hotel markup, fast Core Web Vitals, and Google Business Profile optimization.']
    ],
    stack: ['Next.js / HTML5', 'Node.js', 'Razorpay / UPI', 'WebP Gallery Pipeline', 'Schema.org Hotel', 'Cloudflare'],
    faqs: [
      ['Do we pay per-booking commission on direct website bookings?', 'No. Once built, 100% of direct bookings on your website are commission-free (only standard payment gateway fees apply).'],
      ['Can we block dates during peak Puri Rath Yatra or winter seasons?', 'Yes. An admin calendar lets your front desk update room inventory and blackout dates in seconds.'],
      ['Can it connect to WhatsApp for instant reception alerts?', 'Yes, every confirmed booking or banquet inquiry sends an instant WhatsApp + email summary.']
    ]
  },
  {
    slug: 'real-estate-crm-bhubaneswar',
    kw: 'Real Estate CRM & Website in Bhubaneswar',
    secondaryKw: 'property portal development Odisha, builder CRM Bhubaneswar, RERA real estate website',
    cat: 'PropTech',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/hero_boy_dev.webp',
    parentHub: '/solutions/realestate/',
    related: ['/facebook-ads-agency-bhubaneswar/', '/google-ads-management-india/', '/whatsapp-business-api-integration-india/', '/services/crm/'],
    lead: 'RERA-ready project websites, interactive plot/flat inventory maps, and site-visit CRM pipelines engineered for Bhubaneswar builders and real estate developers.',
    problems: [
      ['Ad Leads Going Cold Overnight', 'Meta and Google Ads property inquiries often wait hours for a callback and lose buyer intent.'],
      ['Unclear Plot & Flat Availability', 'Static PDF brochures confuse buyers; interactive unit status filters accelerate site visits.'],
      ['Broker & Sales Team Tracking Gaps', 'Track which channel partner or sales executive owns each site visit and booking token.']
    ],
    deliverables: [
      ['Project Microsites & Unit Filters', 'Filter 2BHK/3BHK flats or residential plots by facing, carpet area, floor, and price band.'],
      ['Instant WhatsApp Brochure Bot', 'Automatically send floor plans, location pins, and RERA details within 5 seconds of form fill.'],
      ['Site-Visit & Follow-Up CRM', 'Schedule site visits, log call dispositions, and track booking-to-agreement milestones.'],
      ['EMI & Stamp Duty Calculators', 'Interactive home-loan calculators that increase on-page engagement and qualified leads.']
    ],
    stack: ['React / Next.js', 'Node.js / PostgreSQL', 'Meta CAPI', 'WhatsApp Cloud API', 'Google Maps API', 'Cloudflare'],
    faqs: [
      ['Can Meta Lead Ads sync directly into the Real Estate CRM?', 'Yes. Every Facebook/Instagram property lead enters the CRM in real time and triggers an instant WhatsApp brochure.'],
      ['Can we display ORERA registration numbers and project progress photos?', 'Yes. Dedicated RERA compliance sections and monthly construction update galleries are built in.'],
      ['Do you also manage Google and Meta Ads for Bhubaneswar projects?', 'Yes—our performance marketing team runs hyper-local real estate lead campaigns alongside the CRM.']
    ]
  },
  {
    slug: 'restaurant-pos-website-bhubaneswar',
    kw: 'Restaurant Website & Online Ordering in Bhubaneswar',
    secondaryKw: 'cafe ordering system Bhubaneswar, cloud kitchen website Odisha, QR menu ordering',
    cat: 'Food & Hospitality',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/web.webp',
    parentHub: '/solutions/hospitality/',
    related: ['/social-media-marketing-bhubaneswar/', '/payment-gateway-integration-india/', '/seo-company-bhubaneswar/', '/services/web-dev/'],
    lead: 'Zero-aggregator-commission direct ordering websites, QR table menus, and table reservation systems for restaurants, cafes, and cloud kitchens in Bhubaneswar.',
    problems: [
      ['High Delivery App Commissions', '25%–30% marketplace cuts shrink margins on repeat local customers who already know your brand.'],
      ['Static PDF Menus on Mobile', 'Pinch-and-zoom PDFs frustrate hungry diners; fast filterable veg/non-veg menus boost cart size.'],
      ['No Direct Customer Database', 'Own your customer phone numbers for direct WhatsApp combo offers and weekend specials.']
    ],
    deliverables: [
      ['Direct Ordering & UPI Checkout', 'Category filters, add-ons/toppings, delivery radius rules, and instant Razorpay/UPI checkout.'],
      ['QR Table Menu & Waiterless Ordering', 'Scan-and-order table QR codes synced directly to your kitchen ticket view.'],
      ['Table Booking & Catering Inquiries', 'Reserve tables for groups and capture corporate/birthday catering orders cleanly.'],
      ['Local Food SEO & Maps Integration', 'Menu Schema markup and Google Business Profile optimization for Bhubaneswar food searches.']
    ],
    stack: ['Next.js / PWA', 'Node.js', 'Razorpay UPI', 'WhatsApp Order Alerts', 'Schema.org Restaurant', 'Cloudflare'],
    faqs: [
      ['Can we charge zero delivery fee above a minimum order value in Bhubaneswar?', 'Yes. Configure free-delivery thresholds, packaging charges, and zone-based fees from the admin panel.'],
      ['Do customers need to install an app to order?', 'No. Our PWA storefront loads instantly in mobile browsers and can be saved to the home screen.'],
      ['Can we connect local delivery partners or our own riders?', 'Yes—order status updates support both your in-house riders and third-party hyperlocal delivery APIs.']
    ]
  },
  {
    slug: 'diagnostic-lab-software-odisha',
    kw: 'Diagnostic Lab & Pathology Portal in Odisha',
    secondaryKw: 'lab report portal Bhubaneswar, LIMS software Odisha, home sample collection booking',
    cat: 'Healthcare Tech',
    region: 'Odisha',
    local: true,
    hero: '/images/tech_capabilities.webp',
    parentHub: '/solutions/healthcare/',
    related: ['/hospital-management-software-bhubaneswar/', '/whatsapp-business-api-integration-india/', '/services/web-dev/', '/seo-agency-odisha/'],
    lead: 'Online home-sample collection booking, automated PDF report delivery on WhatsApp, and multi-center lab management portals for diagnostic centers in Odisha.',
    problems: [
      ['Patients Calling Repeatedly for Reports', 'Reduce front-desk phone load by auto-delivering password-protected PDF reports via WhatsApp & SMS.'],
      ['Manual Home-Collection Scheduling', 'Let patients pick test packages, preferred morning slots, and pin their address online.'],
      ['Doctor Referral Tracking Errors', 'Track B2B clinic referrals and monthly diagnostic package volumes accurately.']
    ],
    deliverables: [
      ['Test & Health Package Catalog', 'Searchable CBC, lipid, thyroid, and full-body checkup packages with clear prep instructions.'],
      ['Home Collection Slot Booking', 'Pincode availability check, phlebotomist assignment, and UPI/cash-on-collection options.'],
      ['Automated Report Delivery Portal', 'Patients verify via phone OTP to download historical lab reports anytime.'],
      ['Healthcare Local SEO', 'Optimized test pages so Odisha patients find your lab directly on Google Search & Maps.']
    ],
    stack: ['React / Next.js', 'Node.js / PostgreSQL', 'PDF Generator', 'WhatsApp API', 'Razorpay', 'AWS S3'],
    faqs: [
      ['Can reports be sent automatically on WhatsApp once approved by the pathologist?', 'Yes. As soon as a report is marked verified, an automated WhatsApp link/PDF is dispatched.'],
      ['Is patient diagnostic data stored securely?', 'Yes. All traffic runs over HTTPS/TLS with encrypted cloud storage and role-based staff access.'],
      ['Can we list branch collection centers across Cuttack, Bhubaneswar, and Puri?', 'Yes, multi-center locators and pincode routing are supported.']
    ]
  },
  {
    slug: 'coaching-institute-website-bhubaneswar',
    kw: 'Coaching Institute Website & LMS in Bhubaneswar',
    secondaryKw: 'online test series portal Odisha, edtech website Bhubaneswar, coaching admission funnel',
    cat: 'EdTech',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/innovate_future.webp',
    parentHub: '/solutions/education/',
    related: ['/school-erp-software-odisha/', '/google-ads-management-india/', '/seo-company-bhubaneswar/', '/services/web-dev/'],
    lead: 'High-converting admission websites, online mock-test portals, and recorded lecture LMS platforms built for competitive exam and skill coaching institutes in Bhubaneswar.',
    problems: [
      ['Low Inquiry Conversion from Mobile Visitors', 'Students browse on phones; slow cluttered sites lose admissions to competitors.'],
      ['Scattered Test Series & Notes', 'Give enrolled students one clean portal for PDFs, timed MCQs, and rank analytics.'],
      ['Manual Batch Fee Follow-Ups', 'Automate online batch registration, seat confirmation, and installment reminders.']
    ],
    deliverables: [
      ['Course & Batch Landing Pages', 'Clear syllabus, faculty credentials, topper results, and instant demo-class booking forms.'],
      ['Timed Online Mock Test Engine', 'Negative marking, section timers, instant scorecards, and leaderboard analytics.'],
      ['Protected Video & Notes Portal', 'Batch-restricted study materials with watermarked PDFs and student login controls.'],
      ['Admission Lead & WhatsApp Funnel', 'Instant brochure download and counselor callback alerts on WhatsApp.']
    ],
    stack: ['Next.js', 'Node.js / PostgreSQL', 'Razorpay', 'AWS S3 / CloudFront', 'WhatsApp API', 'GA4'],
    faqs: [
      ['Can students attempt OPSC, SSC, JEE, or NEET-style timed mock tests?', 'Yes. Our test engine supports multi-section timers, negative marking, and detailed solution reviews.'],
      ['Can we sell recorded courses and test series online across Odisha?', 'Yes. Integrated UPI/card checkout unlocks course access automatically upon payment.'],
      ['Will the website rank for Bhubaneswar coaching searches?', 'Yes—we build clean schema markup, fast mobile pages, and local SEO structure.']
    ]
  },
  {
    slug: 'jewelry-ecommerce-website-india',
    kw: 'Jewelry E-Commerce Website Development in India',
    secondaryKw: 'gold silver store website India, D2C jewelry Shopify WooCommerce, hallmark jewelry ecommerce',
    cat: 'E-Commerce',
    region: 'India',
    local: false,
    hero: '/images/360.webp',
    parentHub: '/services/ecommerce/',
    related: ['/ecommerce-website-development-india/', '/ecommerce-seo-services-india/', '/shopify-development-company-india/', '/payment-gateway-integration-india/'],
    lead: 'High-trust D2C and showroom jewelry e-commerce stores featuring live gold/silver rate pricing, BIS hallmark trust badges, 360° zoom, and insured shipping workflows.',
    problems: [
      ['Manual Price Updates When Gold Rates Fluctuate', 'Auto-calculate product prices from daily 22K/18K gold rates + making charges + 3% GST.'],
      ['High-Ticket Buyer Hesitation Online', 'Build showroom-grade trust with video call appointments, BIS HUID details, and crisp macro zoom.'],
      ['Complex Ring Size & Customization Rules', 'Let shoppers select ring size, metal purity, and engraving before adding to cart.']
    ],
    deliverables: [
      ['Dynamic Metal Rate & Making Charge Engine', 'Update 22K/18K/silver rates once daily and recalculate hundreds of SKUs automatically.'],
      ['High-Res Macro Zoom & Video Slots', 'WebP-optimized close-up galleries plus instant WhatsApp video-shopping booking.'],
      ['Insured Logistics & Pan-India Pincodes', 'Integrate Sequel/Bluedart/Shiprocket pincode serviceability and high-value OTP delivery.'],
      ['Product Schema & Jewelry SEO', 'Rich price, availability, and review snippets for competitive national jewelry searches.']
    ],
    stack: ['Shopify / WooCommerce / Next.js', 'Custom Rate Plugin', 'Razorpay', 'Cloudflare', 'Product Schema', 'GA4'],
    faqs: [
      ['Can the store automatically adjust prices based on daily gold rates?', 'Yes. We build a dynamic metal-weight × daily-rate + making-charge + GST pricing calculator.'],
      ['Which platform is best—Shopify, WooCommerce, or custom Next.js?', 'Shopify or WooCommerce suits fast D2C launches; custom Next.js works best for deep ERP/showroom sync.'],
      ['Can customers book a live video call before buying bridal jewelry?', 'Yes, integrated Calendly/WhatsApp video-appointment booking is included.']
    ]
  },
  {
    slug: 'manufacturing-erp-software-odisha',
    kw: 'Manufacturing ERP Software in Odisha',
    secondaryKw: 'factory inventory software Odisha, industrial billing ERP, BOM production tracking software',
    cat: 'Industrial & ERP',
    region: 'Odisha',
    local: true,
    hero: '/images/tech_capabilities.webp',
    parentHub: '/solutions/manufacturing/',
    related: ['/erp-software-development-bhubaneswar/', '/b2b-wholesale-portal-india/', '/services/custom-software/', '/aws-cloud-migration-services-india/'],
    lead: 'Custom Bill of Materials (BOM), raw-material inventory, production batch tracking, and GST e-way bill ERP systems built for Odisha manufacturers and MSMEs.',
    problems: [
      ['Raw Material Stockouts & Wastage', 'Track supplier POs, inward GRNs, and real-time raw-to-finished-goods consumption ratios.'],
      ['No Visibility Across Factory Floor & Office', 'Unify production shifts, quality checks, and dispatch teams on one web-based dashboard.'],
      ['Slow GST Invoicing & Dealer Reconciliation', 'Generate GST invoices, e-way data, and dealer credit-limit alerts without manual re-entry.']
    ],
    deliverables: [
      ['BOM & Production Batch Tracking', 'Define multi-level Bills of Materials, work orders, scrap tracking, and finished batch logs.'],
      ['Purchase, GRN & Warehouse Inventory', 'Multi-godown stock levels, reorder alerts, and vendor rate comparison history.'],
      ['Sales Dispatch & GST Billing', 'Proforma invoices, tax invoices, delivery challans, and Tally-compatible Excel/XML exports.'],
      ['Dealer Order Portal', 'Optional B2B login for distributors to place repeat orders and check ledger statements.']
    ],
    stack: ['TypeScript', 'React', 'Node.js / PostgreSQL', 'Tally Export', 'Docker', 'AWS Mumbai'],
    faqs: [
      ['Can it export vouchers or sales data to Tally Prime?', 'Yes. We build clean Excel/XML exports formatted for your accountant’s Tally import workflow.'],
      ['Do we pay per-user monthly license fees forever?', 'No. We build custom ERP systems that you own outright without restrictive per-seat SaaS fees.'],
      ['Can it work across multiple factory units or godowns in Odisha?', 'Yes, multi-warehouse stock transfers and plant-wise reporting are built in.']
    ]
  },
  {
    slug: 'logistics-fleet-tracking-software-india',
    kw: 'Logistics & Fleet Management Software in India',
    secondaryKw: 'transport ERP India, consignment tracking portal, LR bilti software India',
    cat: 'Logistics Tech',
    region: 'India',
    local: false,
    hero: '/images/hero_boy_dev.webp',
    parentHub: '/solutions/enterprise/',
    related: ['/api-development-company-bhubaneswar/', '/mobile-app-development-odisha/', '/services/custom-software/', '/aws-cloud-migration-services-india/'],
    lead: 'End-to-end LR/bilti generation, trip expense tracking, POD uploads, and live client consignment tracking portals for Indian fleet operators and logistics firms.',
    problems: [
      ['Paper LRs & Delayed POD Settlement', 'Drivers upload signed Proof-of-Delivery photos from mobile so client billing isn’t delayed by weeks.'],
      ['Uncontrolled Diesel & Trip Advances', 'Log driver bhatta, FASTag/fuel expenses, and route-wise profitability per vehicle.'],
      ['Constant "Where Is My Truck?" Calls', 'Give corporate shippers a clean tracking link with milestone updates from dispatch to delivery.']
    ],
    deliverables: [
      ['LR / Bilti & Manifest Generator', 'Print and WhatsApp digital LRs, loading slips, and vehicle manifests in seconds.'],
      ['Driver Mobile & POD Upload App', 'Lightweight Android workflow for trip milestones, expense bills, and e-POD capture.'],
      ['Fleet Maintenance & Compliance Alerts', 'Automated reminders for insurance, fitness, permit, PUC, and national permit renewals.'],
      ['Client Tracking & GST Billing Portal', 'Consolidate delivered LRs into monthly corporate invoices with attached PODs.']
    ],
    stack: ['React / Flutter', 'Node.js', 'PostgreSQL', 'GPS Webhook API', 'AWS S3', 'WhatsApp API'],
    faqs: [
      ['Can it integrate with our existing GPS tracker provider?', 'Yes, if your GPS vendor provides a REST API or webhook feed, we display live vehicle coordinates inside the portal.'],
      ['Does the driver app work on low-bandwidth 3G/4G highways?', 'Yes. Photos compress locally and queue cleanly when signal returns.'],
      ['Can we track own fleet vs. attached/market vehicles separately?', 'Yes, separate vendor freight payable and own-vehicle expense ledgers are supported.']
    ]
  },
  {
    slug: 'ngo-website-development-india',
    kw: 'NGO & Non-Profit Website Development in India',
    secondaryKw: 'charity donation website India, 80G receipt portal, CSR impact website India',
    cat: 'Non-Profit Tech',
    region: 'India',
    local: false,
    hero: '/images/innovate_future.webp',
    parentHub: '/services/web-dev/',
    related: ['/payment-gateway-integration-india/', '/wordpress-development-company-india/', '/seo-agency-odisha/', '/services/content-marketing/'],
    lead: 'Credible, fast-loading NGO and foundation websites with UPI/Razorpay donation funnels, automated 80G tax receipts, and CSR transparency reporting.',
    problems: [
      ['Manual 80G Receipt Generation', 'Automate PAN capture and instant 80G-compliant PDF receipts for every online donor.'],
      ['Low Donor Trust on Cluttered Sites', 'Present audited financials, CSR impact stories, and field photography with clear transparency.'],
      ['High Drop-Off on Donation Forms', 'Replace multi-step forms with 2-tap UPI/QR and recurring monthly giving options.']
    ],
    deliverables: [
      ['One-Time & Monthly Donation Flows', 'Preset cause tiers, UPI Autopay/card support, and instant WhatsApp/email thank-you receipts.'],
      ['Automated 80G Certificate Engine', 'Capture donor PAN/address and email compliant PDF receipts automatically.'],
      ['CSR & Volunteer Portals', 'Dedicated pages for corporate CSR partnerships, annual reports, and volunteer signups.'],
      ['Accessible & Fast Mobile UX', 'WCAG AA contrast compliance and lightweight pages for low-bandwidth outreach.']
    ],
    stack: ['HTML5 / WordPress / Next.js', 'Razorpay Donations', 'PDF Receipt Engine', 'Cloudflare', 'Schema NGO'],
    faqs: [
      ['Can donors download 80G receipts automatically after paying?', 'Yes. We capture PAN and email/WhatsApp a branded 80G PDF receipt immediately on successful payment.'],
      ['Can we showcase multiple causes or fundraising campaigns?', 'Yes, each cause gets its own progress bar, field gallery, and targeted donation link.'],
      ['Do you offer special NGO pricing?', 'Yes—our starter non-profit builds are scoped leanly so funds go toward your mission.']
    ]
  },
  {
    slug: 'ca-law-firm-website-design-india',
    kw: 'CA & Law Firm Website Design in India',
    secondaryKw: 'chartered accountant website India, legal firm portal, compliant CA advocate website',
    cat: 'Professional Services',
    region: 'India',
    local: false,
    hero: '/images/security.webp',
    parentHub: '/services/web-dev/',
    related: ['/cloudflare-security-setup-india/', '/services/seo/', '/services/content-marketing/', '/website-redesign-company-india/'],
    lead: 'Clean, authoritative, guideline-aligned websites with encrypted client document portals and consultation scheduling for Chartered Accountants and Law Firms in India.',
    problems: [
      ['Generic Outdated Templates', 'Present your practice areas, partner profiles, and regulatory insights with executive polish.'],
      ['Insecure Email Attachments for KYC/GST Docs', 'Replace scattered WhatsApp/email PDFs with a login-protected client document vault.'],
      ['Compliance & Guideline Sensitivity', 'Maintain factual, informational positioning aligned with ICAI and Bar Council norms.']
    ],
    deliverables: [
      ['Practice Area & Partner Architecture', 'Structured pages for tax, audit, corporate law, FEMA, or litigation advisory.'],
      ['Client Document Upload Portal', 'Optional HTTPS/encrypted vault for clients to upload GST, ITR, or case files safely.'],
      ['Appointment & Consultation Booking', 'Calendar slot selection with automated email/WhatsApp meeting confirmations.'],
      ['Knowledge Base & Regulatory Updates', 'Fast blog/circulars section for tax deadlines, compliance alerts, and legal articles.']
    ],
    stack: ['Next.js / Static HTML', 'Cloudflare SSL/WAF', 'Encrypted S3 Vault', 'Schema LegalService', 'Core Web Vitals'],
    faqs: [
      ['Are the websites designed keeping ICAI / BCI informational norms in mind?', 'Yes. We avoid prohibited promotional claims and focus strictly on factual practice areas, credentials, and knowledge resources.'],
      ['Can clients securely upload financial or legal PDFs through the website?', 'Yes, we can add a role-protected client portal backed by encrypted cloud storage.'],
      ['How fast can a firm website launch?', 'Informational practice websites typically launch in 10–14 days.']
    ]
  },
  {
    slug: 'fitness-gym-management-software-bhubaneswar',
    kw: 'Gym & Fitness Studio Software in Bhubaneswar',
    secondaryKw: 'fitness membership CRM Odisha, gym website Bhubaneswar, yoga studio booking',
    cat: 'Fitness & Wellness',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/360.webp',
    parentHub: '/solutions/sme/',
    related: ['/social-media-marketing-bhubaneswar/', '/facebook-ads-agency-bhubaneswar/', '/whatsapp-business-api-integration-india/', '/services/web-dev/'],
    lead: 'Membership renewal automation, trainer slot scheduling, QR check-in, and high-converting trial-pass landing pages for gyms and fitness studios in Bhubaneswar.',
    problems: [
      ['Silent Membership Drop-Offs', 'Missed renewal reminders cost gyms recurring revenue every single month.'],
      ['Manual Excel Attendance & PT Tracking', 'Track personal training sessions remaining, freeze requests, and plan expiries automatically.'],
      ['Weak Local Lead Capture', 'Turn Instagram Reels and Meta Ads traffic into booked 3-day trial passes via WhatsApp.']
    ],
    deliverables: [
      ['Membership & Renewal CRM', 'Auto-send WhatsApp renewal links 7 days, 3 days, and 1 day before plan expiry.'],
      ['QR Check-In & PT Session Tracker', 'Front-desk QR scan check-in and trainer session balance logs.'],
      ['Trial Pass & Transformation Showcase', 'Fast mobile landing page with facility tour, trainer bios, and instant trial booking.'],
      ['UPI Auto-Renewal & Invoices', 'Collect quarterly/annual fees via UPI with instant digital receipts.']
    ],
    stack: ['React / PWA', 'Node.js', 'WhatsApp API', 'Razorpay', 'Meta Pixel + CAPI', 'Cloudflare'],
    faqs: [
      ['Can members check in using a QR code on their phone?', 'Yes. Members scan the reception QR or show their pass QR for instant status verification.'],
      ['Can we connect Instagram and Facebook trial-pass ads directly to WhatsApp?', 'Yes, we configure Meta CAPI + WhatsApp automation for immediate trial slot booking.'],
      ['Does it track personal trainer commissions?', 'Yes, PT package sales and completed session counts are tracked per trainer.']
    ]
  },
  {
    slug: 'automotive-dealership-website-odisha',
    kw: 'Automobile Dealership Website & CRM in Odisha',
    secondaryKw: 'car bike showroom website Odisha, test drive booking portal, EV dealership website',
    cat: 'Automotive',
    region: 'Odisha',
    local: true,
    hero: '/images/hero1.webp',
    parentHub: '/solutions/sme/',
    related: ['/google-ads-management-india/', '/seo-agency-odisha/', '/whatsapp-business-api-integration-india/', '/services/crm/'],
    lead: 'Showroom microsites, interactive EMI calculators, test-drive scheduling, and service-bay booking portals for car, two-wheeler, and EV dealerships across Odisha.',
    problems: [
      ['OEM Sites Don’t Capture Local Showroom Leads', 'Stand out for city-specific "on-road price" and "test drive" searches in Odisha.'],
      ['Service Center Phone Congestion', 'Let existing owners book periodic service pickups online instead of jamming reception lines.'],
      ['Slow Sales Follow-Up Across Branches', 'Route showroom inquiries to the nearest Cuttack, Bhubaneswar, or district sales executive.']
    ],
    deliverables: [
      ['Model Catalog & On-Road Price Estimator', 'Variant comparison, color swatches, down-payment sliders, and EMI calculation.'],
      ['Test Drive & Exchange Valuation Funnel', 'Capture license/city details and preferred slot with instant WhatsApp confirmation.'],
      ['Service Bay Appointment Booking', 'Periodic maintenance scheduling, pickup/drop requests, and service reminder drips.'],
      ['Multi-Branch Showroom Locator', 'Separate Google Maps pins, sales numbers, and workshop hours per Odisha city.']
    ],
    stack: ['Next.js', 'Node.js', 'WhatsApp Cloud API', 'Google Maps API', 'Schema AutoDealer', 'Cloudflare'],
    faqs: [
      ['Can we run separate lead forms for New Sales, Used Car Exchange, and Service?', 'Yes, each funnel routes to its dedicated department manager and WhatsApp alert group.'],
      ['Does it work well for electric scooter and EV dealerships in Odisha?', 'Yes—we include range calculators, state EV subsidy info, and charging-station FAQs.'],
      ['Can we track Google Ads ROI per model?', 'Yes, GA4 event tracking records model-specific test-drive submissions.']
    ]
  },
  {
    slug: 'pharma-distributor-software-odisha',
    kw: 'Pharma Distribution & Billing Software in Odisha',
    secondaryKw: 'medical wholesale ERP Odisha, batch expiry billing software, chemist order app',
    cat: 'Healthcare & Wholesale',
    region: 'Odisha',
    local: true,
    hero: '/images/tech_capabilities.webp',
    parentHub: '/solutions/healthcare/',
    related: ['/hospital-management-software-bhubaneswar/', '/b2b-wholesale-portal-india/', '/erp-software-development-bhubaneswar/', '/services/custom-software/'],
    lead: 'Batch-and-expiry inventory control, GST stockist billing, and retailer mobile order portals engineered for pharmaceutical distributors and medical wholesalers in Odisha.',
    problems: [
      ['Losses from Expired Stock', 'Get automated 90/60/30-day near-expiry alerts and FEFO (First-Expired, First-Out) picking.'],
      ['Manual Phone & WhatsApp Chemist Orders', 'Let retail pharmacies browse live stock, scheme offers (10+1), and place orders 24/7.'],
      ['Slow Outstanding Collection Tracking', 'Track retailer credit limits, bill-by-bill aging, and salesperson collection receipts.']
    ],
    deliverables: [
      ['Batch, MRP, PTR & Expiry Ledger', 'Full drug batch traceability, GST slabs (5%/12%/18%), and free-quantity scheme rules.'],
      ['Retail Chemist B2B Order App/Web', 'Chemists log in to check stock availability, repeat past orders, and download invoices.'],
      ['Field Salesman Route & Collection', 'Mobile order booking on beats, daily collection logs, and credit-block controls.'],
      ['GST & Accounting Exports', 'GSTR-1 ready JSON/Excel summaries and Tally-compatible voucher exports.']
    ],
    stack: ['React / Flutter', 'Node.js / PostgreSQL', 'FEFO Inventory Logic', 'PDF GST Invoices', 'AWS Mumbai'],
    faqs: [
      ['Does it handle free-quantity schemes (e.g., 10+1) and flat/percentage discounts?', 'Yes. Flexible PTR/PTS pricing, scheme quantities, and party-specific discount slabs are supported.'],
      ['Can retail chemists place orders directly from their phone?', 'Yes, via a lightweight mobile web portal or Android app with live stock visibility.'],
      ['How are near-expiry medicines flagged?', 'Dashboard alerts highlight batches expiring within 30, 60, and 90 days before invoicing.']
    ]
  },
  {
    slug: 'wedding-event-website-bhubaneswar',
    kw: 'Event & Wedding Planner Website in Bhubaneswar',
    secondaryKw: 'event management website Odisha, wedding portfolio booking site, corporate event agency site',
    cat: 'Creative & Events',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/hero1.webp',
    parentHub: '/services/web-dev/',
    related: ['/social-media-marketing-bhubaneswar/', '/services/graphics-uiux/', '/seo-company-bhubaneswar/', '/facebook-ads-agency-bhubaneswar/'],
    lead: 'Visually rich yet ultra-fast portfolio websites with package inquiry funnels and WhatsApp quote flows for wedding planners, decorators, and event agencies in Bhubaneswar.',
    problems: [
      ['Heavy Uncompressed Photos Slowing Down Mobile', 'Large event galleries stall on 4G; our WebP responsive pipeline keeps galleries crisp and fast.'],
      ['Unqualified Budget Inquiries', 'Qualify wedding dates, venue city, guest count, and budget range before your first call.'],
      ['Invisible on Local Wedding Searches', 'Rank for destination wedding, mandap decor, and corporate event queries in Odisha.']
    ],
    deliverables: [
      ['High-Speed WebP Portfolio Galleries', 'Categorized albums (Mandap, Sangeet, Corporate, Haldi) with lazy-loaded lightbox zoom.'],
      ['Smart Event Quote Qualifier', 'Capture event date, venue, guest count, and service checklist into WhatsApp & email.'],
      ['Video Reel & Testimonial Showcase', 'Smooth lightweight video embeds without blocking initial page load speed.'],
      ['Local Event SEO & Schema', 'Structured service pages targeting Bhubaneswar, Puri, and Cuttack event planners.']
    ],
    stack: ['HTML5 / Next.js', 'WebP Gallery Engine', 'Cloudflare CDN', 'WhatsApp Quote Flow', 'Schema LocalBusiness'],
    faqs: [
      ['Will uploading 100+ wedding photos make the website slow?', 'No. We use responsive WebP compression, strict aspect-ratio boxes (zero CLS), and below-the-fold lazy loading.'],
      ['Can we update new event galleries ourselves?', 'Yes, we can set up an easy admin/CMS uploader for new albums and testimonials.'],
      ['Can inquiry forms send event dates and budgets directly to WhatsApp?', 'Yes—every submission opens a pre-formatted summary or sends an instant WhatsApp alert.']
    ]
  },
  {
    slug: 'interior-design-website-india',
    kw: 'Interior Design & Architecture Website in India',
    secondaryKw: 'architect portfolio website India, 3D interior showcase site, home interior cost calculator',
    cat: 'Design & Architecture',
    region: 'India',
    local: false,
    hero: '/images/web.webp',
    parentHub: '/services/graphics-uiux/',
    related: ['/website-redesign-company-india/', '/seo-company-bhubaneswar/', '/google-ads-management-india/', '/core-web-vitals-optimization-india/'],
    lead: 'Minimalist, editorial-grade portfolio websites with interactive room-cost estimators and fast WebP before/after sliders for Indian interior designers and architects.',
    problems: [
      ['Generic Agency Layouts Hide Craftsmanship', 'Your website should feel like an architectural studio—clean typography, grid discipline, and whitespace.'],
      ['Slow Rendering of 3D Renders & Walkthroughs', 'Optimize high-res interior renders so pages still score 95+ on Google PageSpeed.'],
      ['Low Inquiry Volume from Portfolio Views', 'Add interactive 2BHK/3BHK/villa budget estimators that convert browsers into booked consultations.']
    ],
    deliverables: [
      ['Editorial Project Case Studies', 'Showcase area (sq. ft.), location, scope (turnkey vs. design), and before/after sliders.'],
      ['Interactive Interior Cost Estimator', 'Let homeowners select BHK size, finish tier, and city to receive an estimated budget range.'],
      ['Ultra-Fast Render Optimization', 'Responsive `<picture>` WebP sets that preserve lighting detail at tiny file sizes.'],
      ['Lead Qualification & Consultation Slot', 'Capture floor-plan PDFs and schedule studio visits seamlessly.']
    ],
    stack: ['Next.js / HTML5', 'GSAP / CSS Motion', 'WebP Pipeline', 'Custom Calculator JS', 'Cloudflare'],
    faqs: [
      ['Can homeowners upload their builder floor plan when requesting a quote?', 'Yes. A secure floor-plan PDF/image upload field can be included in your consultation form.'],
      ['Will animations hurt mobile performance?', 'No. We use GPU-composited transforms and respect `prefers-reduced-motion` so Lighthouse stays 95+.'],
      ['Can we filter projects by Residential, Commercial, and Hospitality?', 'Yes, instant client-side category filtering is included.']
    ]
  },
  {
    slug: 'agriculture-agritech-portal-odisha',
    kw: 'AgriTech & Farm Supply Portal in Odisha',
    secondaryKw: 'FPO software Odisha, agri ecommerce website, bilingual Odia English farm portal',
    cat: 'AgriTech',
    region: 'Odisha',
    local: true,
    hero: '/images/innovate_future.webp',
    parentHub: '/solutions/sme/',
    related: ['/ecommerce-website-development-bhubaneswar/', '/mobile-app-development-odisha/', '/whatsapp-business-api-integration-india/', '/services/web-dev/'],
    lead: 'Lightweight, mobile-first agricultural input portals, FPO member registries, and bilingual Odia/English advisory platforms built for rural and semi-urban Odisha.',
    problems: [
      ['Heavy Apps Fail on Rural 3G/4G Networks', 'Keep page payloads tiny and offline-friendly so farmers and field officers can access data anywhere.'],
      ['Language Barriers in English-Only Portals', 'Support clean Odia + English bilingual labels and voice/WhatsApp-friendly workflows.'],
      ['Fragmented FPO Procurement & Sales Records', 'Track farmer member shares, seed/fertilizer distribution, and harvest aggregation cleanly.']
    ],
    deliverables: [
      ['Bilingual Odia & English Interface', 'Toggle effortlessly between English and Odia Unicode typography across product and advisory pages.'],
      ['FPO Member & Input Ledger', 'Manage shareholder farmers, input subsidies, and seasonal procurement batches.'],
      ['WhatsApp Crop Advisory & Order Bot', 'Send weather/crop alerts and accept seed/equipment orders over simple WhatsApp flows.'],
      ['Ultra-Light PWA Storefront', 'Works smoothly on budget Android devices with cached catalog browsing.']
    ],
    stack: ['PWA / Next.js', 'Node.js / PostgreSQL', 'Odia Unicode Fonts', 'WhatsApp API', 'Cloudflare'],
    faqs: [
      ['Can the portal support both Odia and English languages?', 'Yes. We build clean bilingual content structures with proper Unicode Odia rendering.'],
      ['Will it work on entry-level Android phones in rural Odisha districts?', 'Yes—we optimize bundle sizes and image weights specifically for budget devices and slower connections.'],
      ['Can Farmer Producer Organizations (FPOs) track member procurement?', 'Yes, custom member registries and procurement batch ledgers are supported.']
    ]
  },
  {
    slug: 'solar-epc-website-crm-india',
    kw: 'Solar EPC Website & Lead CRM in India',
    secondaryKw: 'solar company website India, rooftop solar calculator, PM Surya Ghar lead funnel',
    cat: 'CleanTech & Energy',
    region: 'India',
    local: false,
    hero: '/images/tech_capabilities.webp',
    parentHub: '/services/crm/',
    related: ['/google-ads-management-india/', '/facebook-ads-agency-bhubaneswar/', '/whatsapp-business-api-integration-india/', '/seo-agency-odisha/'],
    lead: 'High-converting solar EPC websites featuring interactive kW savings & subsidy calculators, site-survey tracking, and automated WhatsApp quotation workflows.',
    problems: [
      ['Buyers Confused About kW Size & Subsidy', 'An interactive monthly-bill-to-kW calculator educates homeowners and boosts lead quality.'],
      ['Long Solar Sales Cycles Drop Off', 'Track site surveys, net-metering approvals, DISCOM paperwork, and installation stages in one CRM.'],
      ['Wasted Ad Spend on Non-Serviceable Pincodes', 'Filter residential vs. commercial C&I leads by state and DISCOM before sales calls.']
    ],
    deliverables: [
      ['Interactive Solar Savings Calculator', 'Convert monthly electricity bill (₹) into recommended kW size, roof area, and estimated payback.'],
      ['Site Survey & Net-Metering CRM', 'Track lead -> roof survey -> quotation PDF -> subsidy/DISCOM milestone -> commissioning.'],
      ['Instant Quotation & WhatsApp Follow-Up', 'Send branded kW proposal summaries directly to prospects after calculator submission.'],
      ['Local & State Solar SEO', 'Target residential rooftop and commercial industrial solar searches across Odisha and India.']
    ],
    stack: ['Next.js / Vanilla JS', 'Node.js / PostgreSQL', 'Meta CAPI / GTM', 'WhatsApp API', 'PDF Proposals'],
    faqs: [
      ['Can the calculator estimate PM Surya Ghar subsidy alongside commercial C&I savings?', 'Yes. Separate residential (subsidy-eligible) and commercial/industrial ROI modes can be configured.'],
      ['Can our survey engineers update roof photos and shading notes from the field?', 'Yes, mobile-friendly CRM forms let site engineers upload photos directly to the customer record.'],
      ['Can it integrate with Google Ads and Meta Lead Forms?', 'Yes, all ad leads enter the CRM pipeline with campaign/ad-set attribution.']
    ]
  },
  {
    slug: 'b2b-wholesale-portal-india',
    kw: 'B2B Wholesale Ordering Portal in India',
    secondaryKw: 'dealer distributor portal India, B2B ecommerce platform, tiered wholesale pricing portal',
    cat: 'B2B E-Commerce',
    region: 'India',
    local: false,
    hero: '/images/360.webp',
    parentHub: '/services/ecommerce/',
    related: ['/manufacturing-erp-software-odisha/', '/pharma-distributor-software-odisha/', '/erp-software-development-bhubaneswar/', '/payment-gateway-integration-india/'],
    lead: 'Self-service B2B dealer and distributor ordering portals with login-gated wholesale pricing, MOQ rules, credit-limit checks, and bulk GST invoicing.',
    problems: [
      ['Sales Teams Stuck Taking Repeat Phone Orders', 'Let dealers log in anytime to reorder fast-moving SKUs in bulk quantities.'],
      ['Different Price Lists for Different Dealers', 'Assign Gold/Silver/Regional price tiers and volume discounts per distributor account.'],
      ['Overdue Credit & Disputed Ledgers', 'Show live outstanding balances, credit limits, and downloadable GST invoices inside the dealer portal.']
    ],
    deliverables: [
      ['Login-Gated Tiered Pricing', 'Hide wholesale rates from public visitors; show custom contract rates once a dealer logs in.'],
      ['Quick Bulk Order Matrix & Reorder', 'Order by SKU grid, CSV upload, or 1-click "Repeat Last Order" for speed.'],
      ['Credit Limit & Payment Integration', 'Block or flag orders exceeding credit limits, or accept instant NEFT/RTGS/UPI settlement.'],
      ['ERP & Tally Sync', 'Sync approved dealer orders and GST tax invoices cleanly with your accounting workflow.']
    ],
    stack: ['React / Next.js', 'Node.js / Laravel', 'PostgreSQL', 'Razorpay / UPI', 'Tally Export', 'AWS'],
    faqs: [
      ['Can we enforce Minimum Order Quantities (MOQ) and case-pack multiples?', 'Yes. Set per-SKU or category MOQs and box/carton step quantities.'],
      ['Can dealers pay via NEFT/RTGS as well as UPI/Cards?', 'Yes, we support virtual account NEFT tracking, cheque/UTR reference uploads, and instant UPI.'],
      ['Can field sales reps place orders on behalf of retailers?', 'Yes, "impersonate / order-on-behalf" mode is built for territory sales executives.']
    ]
  },
  {
    slug: 'coworking-space-booking-website-india',
    kw: 'Coworking Space Website & Booking System in India',
    secondaryKw: 'meeting room booking software India, shared office desk management, coworking portal',
    cat: 'PropTech & Spaces',
    region: 'India',
    local: false,
    hero: '/images/web.webp',
    parentHub: '/solutions/realestate/',
    related: ['/real-estate-crm-bhubaneswar/', '/payment-gateway-integration-india/', '/seo-company-bhubaneswar/', '/services/web-dev/'],
    lead: 'Modern coworking websites with live meeting-room hourly calendars, day-pass UPI checkout, and automated member invoicing for managed offices across India.',
    problems: [
      ['Double-Booked Conference Rooms', 'Replace shared Google Calendars and reception confusion with live slot availability and credit rules.'],
      ['Manual Day-Pass & Virtual Office Inquiries', 'Let remote workers book and pay for a day pass online in 60 seconds.'],
      ['Slow Monthly Seat & GST Billing', 'Automate recurring cabin/dedicated-desk invoices with GST and payment links.']
    ],
    deliverables: [
      ['Day-Pass & Meeting Room Checkout', 'Hourly conference room slots, projector/catering add-ons, and instant QR access pass.'],
      ['Virtual Office & Cabin Lead Funnel', 'Capture GST-registration virtual office inquiries and schedule workspace tours.'],
      ['Member Directory & Credit Allocation', 'Allocate free monthly meeting-room hours per cabin plan automatically.'],
      ['Local Workspace SEO', 'Rank for "coworking space" and "meeting room" searches in your target business districts.']
    ],
    stack: ['Next.js', 'Node.js / PostgreSQL', 'Razorpay Subscriptions', 'Google Calendar Sync', 'Cloudflare'],
    faqs: [
      ['Can members use included monthly credits before paying extra for meeting rooms?', 'Yes. Each member plan tracks monthly room-hour credits and only charges overages.'],
      ['Can we manage multiple coworking centers from one website?', 'Yes, location filters let users switch hubs and view branch-specific pricing and availability.'],
      ['Does it generate GST-compliant B2B tax invoices?', 'Yes, capture member GSTIN during signup and issue B2B tax invoices automatically.']
    ]
  },
  {
    slug: 'recruitment-job-portal-development-india',
    kw: 'Job Portal & Recruitment Platform Development in India',
    secondaryKw: 'job board development India, staffing website, candidate ATS portal India',
    cat: 'HRTech & Portals',
    region: 'India',
    local: false,
    hero: '/images/hero_boy_dev.webp',
    parentHub: '/services/web-dev/',
    related: ['/custom-web-application-bhubaneswar/', '/mobile-app-development-bhubaneswar/', '/flutter-app-development-company-india/', '/services/saas/'],
    lead: 'Scalable job boards, employer ATS dashboards, and candidate mobile portals engineered with structured search and clean role-based workflows.',
    problems: [
      ['Generic Forms Attract Unqualified Resumes', 'Filter candidates by skills, location, experience, and screening questions before employers see them.'],
      ['Slow Job Search & Poor Google Jobs Indexing', 'Add structured `JobPosting` JSON-LD schema so every listing appears in Google for Jobs.'],
      ['No Monetization Controls for Employers', 'Build paid job-post credits, featured listings, and resume-unlock subscription plans.']
    ],
    deliverables: [
      ['Candidate Profile & Resume Builder', 'Fast mobile signup, PDF resume upload/parsing, and 1-click job applications.'],
      ['Employer ATS & Shortlisting', 'Post jobs, filter applicants by stage (Shortlisted/Interview/Hired), and message candidates.'],
      ['Google Jobs Schema Automation', 'Every published job auto-generates valid `JobPosting` structured data for organic traffic.'],
      ['Paid Plans & Android App Ready', 'Monetize employer packages via Razorpay and extend seamlessly to a companion Android app.']
    ],
    stack: ['Next.js / React', 'Node.js / PostgreSQL', 'Elasticsearch / Full-Text', 'Google Jobs Schema', 'AWS S3'],
    faqs: [
      ['Have you built live portal and directory platforms before?', 'Yes—our team has engineered live high-traffic portals, service marketplaces like Pabitra Fixer, and custom CRM systems.'],
      ['Will job listings appear in Google Search "Jobs" boxes?', 'Yes. We implement complete `JobPosting` JSON-LD schema and clean canonical URLs for every active job.'],
      ['Can employers pay for featured job slots or resume database access?', 'Yes, credit-based or subscription employer plans can be integrated with Razorpay.']
    ]
  },
  {
    slug: 'web-development-company-cuttack',
    kw: 'Web Development Company in Cuttack',
    secondaryKw: 'website designer Cuttack, business website Cuttack, ecommerce website Cuttack Odisha',
    cat: 'Odisha City Expansion',
    region: 'Cuttack, Odisha',
    local: true,
    hero: '/images/web.webp',
    parentHub: '/web-development-company-odisha/',
    related: ['/web-development-company-odisha/', '/seo-agency-odisha/', '/ecommerce-website-development-bhubaneswar/', '/b2b-wholesale-portal-india/'],
    lead: 'Fast, mobile-first business websites, wholesale B2B portals, and local SEO engineered for Cuttack traders, clinics, legal practices, and growing enterprises.',
    problems: [
      ['Slow Outdated Sites Losing Local Trust', 'Silver City buyers check your website on mobile before visiting your Badambadi, CDA, or College Square office.'],
      ['No Direct WhatsApp or Wholesale Ordering', 'Turn catalog visitors into instant WhatsApp inquiries or B2B dealer orders.'],
      ['Dependence on Distant Agencies', 'Work with an Odisha engineering team just 30 minutes away in Bhubaneswar for smooth collaboration.']
    ],
    deliverables: [
      ['Custom Business & Showroom Sites', 'Clean responsive websites tailored for Cuttack healthcare, legal, jewelry, and trade businesses.'],
      ['B2B & Retail E-Commerce', 'UPI/Razorpay checkout, GST invoicing, and wholesale dealer inquiry flows.'],
      ['Cuttack Local SEO & Maps', 'Optimize your Google Business Profile and local service pages for Cuttack searchers.'],
      ['95+ Speed & Security Hardening', 'Self-hosted fonts, WebP images, SSL, and Cloudflare protection included.']
    ],
    stack: ['HTML5 / CSS3', 'Next.js / WordPress', 'Razorpay UPI', 'Cloudflare', 'Schema LocalBusiness'],
    faqs: [
      ['Can your team meet or support Cuttack businesses directly?', 'Yes. We are based in nearby Bhubaneswar and work seamlessly with Cuttack clients via in-person or video sprints.'],
      ['Do you build wholesale and jewelry/textile catalogs for Cuttack merchants?', 'Yes—both public showcases and login-gated B2B wholesale catalogs are supported.'],
      ['What is the typical timeline for a Cuttack business website?', 'Standard corporate websites launch in 10–14 days; custom portals take 3–6 weeks.']
    ]
  },
  {
    slug: 'web-development-company-puri',
    kw: 'Web Development Company in Puri',
    secondaryKw: 'hotel website design Puri, travel website Puri, resort booking portal Puri Odisha',
    cat: 'Odisha City Expansion',
    region: 'Puri, Odisha',
    local: true,
    hero: '/images/hero1.webp',
    parentHub: '/web-development-company-odisha/',
    related: ['/hotel-booking-engine-odisha/', '/travel-crm-software-india/', '/web-development-company-odisha/', '/seo-agency-odisha/'],
    lead: 'Commission-free hotel booking websites, Puri–Konark tour portals, and high-speed hospitality web design built for Puri resorts, homestays, and travel operators.',
    problems: [
      ['Losing 20%+ Margin to Booking Aggregators', 'Capture direct room bookings from pilgrims and tourists searching Google for Puri stays.'],
      ['Slow Image-Heavy Resort Pages', 'Showcase beach-facing rooms and temple proximity in crisp WebP galleries that load in under 2.5s.'],
      ['Manual Inquiry Handling During Peak Seasons', 'Automate room availability checks, package quotes, and WhatsApp booking confirmations.']
    ],
    deliverables: [
      ['Direct Hotel & Homestay Booking', 'Room categories, seasonal tariffs, UPI booking advances, and instant confirmation vouchers.'],
      ['Puri–Konark–Chilika Tour Portals', 'Day-wise itinerary pages built for organic search and quick WhatsApp bookings.'],
      ['Google Maps & Travel SEO', 'Schema markup for hotels and tour operators to capture high-intent tourist traffic.'],
      ['Multilingual & Mobile-First UX', 'Easy booking experience for domestic and international visitors on mobile networks.']
    ],
    stack: ['Next.js / HTML5', 'Razorpay UPI', 'WebP Galleries', 'WhatsApp API', 'Schema Hotel / Travel'],
    faqs: [
      ['Have you built Odisha travel and tour websites before?', 'Yes—we have delivered live Odisha tourism portals such as The Royal Journey and Odisha Holiday Planners.'],
      ['Can small Puri guesthouses and homestays afford a direct booking website?', 'Yes. We offer lean starter packages that eliminate ongoing OTA commissions on direct bookings.'],
      ['Can we update room tariffs during Rath Yatra or winter holidays?', 'Yes, an intuitive admin panel lets you adjust seasonal rates and blackout dates anytime.']
    ]
  },

  // ================= B. 25 TECH STACK, AI, CLOUD, SECURITY & ANALYTICS =================
  {
    slug: 'nextjs-development-company-india',
    kw: 'Next.js Development Company in India',
    secondaryKw: 'React SSR agency India, fast Next.js web apps, Next.js SEO development',
    cat: 'Tech Stack',
    region: 'India',
    local: false,
    hero: '/images/hero_boy_dev.webp',
    parentHub: '/services/web-dev/',
    related: ['/react-development-company-india/', '/headless-cms-development-india/', '/core-web-vitals-optimization-india/', '/custom-web-application-bhubaneswar/'],
    lead: 'Production-grade Next.js applications engineered for 95+ Core Web Vitals, server-side SEO rendering, and scalable full-stack performance across India.',
    problems: [
      ['Client-Side React Apps Struggling to Rank', 'Fix blank-HTML indexing issues with Next.js SSR, SSG, and Incremental Static Regeneration (ISR).'],
      ['Bloated JS Bundles Hurting Mobile LCP', 'Use React Server Components, route-level code splitting, and `next/image` WebP optimization.'],
      ['Fragile Coupling Between UI and Backend', 'Build clean API routes, typed TypeScript contracts, and edge-cached responses.']
    ],
    deliverables: [
      ['SSR / ISR SEO Architecture', 'Pre-rendered pages, dynamic OpenGraph tags, XML sitemaps, and clean canonical routing.'],
      ['Core Web Vitals Engineering', 'Sub-2.5s LCP, zero CLS layout reservation, and minimal Total Blocking Time.'],
      ['Headless CMS & API Integration', 'Connect Strapi, Sanity, WordPress REST/GraphQL, or custom Node/PostgreSQL backends.'],
      ['CI/CD & Edge Deployment', 'Deploy cleanly on Vercel, Cloudflare Pages, or AWS with automated staging previews.']
    ],
    stack: ['Next.js (App Router)', 'TypeScript', 'React', 'Tailwind / Bootstrap', 'PostgreSQL', 'Vercel / AWS'],
    faqs: [
      ['Why choose Next.js over standard React SPA for a business website?', 'Next.js renders full HTML on the server/edge, giving instant first paint and reliable Google/AI crawler indexing.'],
      ['Can you migrate our existing WordPress or React site to Next.js without losing SEO?', 'Yes—we preserve URL structures, map 301s if needed, and carry over all metadata and JSON-LD schema.'],
      ['Do we receive the complete Git repository and deployment access?', 'Yes, 100% source code ownership is transferred to your GitHub/GitLab organization.']
    ]
  },
  {
    slug: 'react-development-company-india',
    kw: 'React.js Development Company in India',
    secondaryKw: 'hire React developers India, SPA dashboard development, React frontend agency',
    cat: 'Tech Stack',
    region: 'India',
    local: false,
    hero: '/images/tech_capabilities.webp',
    parentHub: '/services/web-dev/',
    related: ['/nextjs-development-company-india/', '/saas-ui-ux-design-india/', '/services/saas/', '/nodejs-development-company-india/'],
    lead: 'Modular, accessible React.js interfaces, SaaS admin dashboards, and real-time enterprise portals engineered with TypeScript and clean component architecture.',
    problems: [
      ['Spaghetti Frontend Codebases', 'Refactor messy state and prop-drilling into typed, testable component libraries.'],
      ['Sluggish Data Tables & Charts', 'Optimize virtualization, memoization, and pagination for dashboards with thousands of rows.'],
      ['Inconsistent UI Across Product Modules', 'Build reusable design-system tokens and accessible UI primitives.']
    ],
    deliverables: [
      ['SaaS & Admin Dashboards', 'Role-based views, interactive filters, CSV/PDF exports, and dark/light theme support.'],
      ['Reusable Component Libraries', 'Documented, accessible components following WCAG AA contrast and keyboard navigation.'],
      ['REST & GraphQL State Management', 'Clean caching, optimistic updates, and error-boundary handling with TanStack Query.'],
      ['Performance Profiling', 'Eliminate unnecessary re-renders and trim third-party bundle bloat.']
    ],
    stack: ['React 18+', 'TypeScript', 'TanStack Query', 'Vite / Next.js', 'REST / GraphQL', 'Jest / Playwright'],
    faqs: [
      ['Can you join an existing backend team to build or upgrade our React frontend?', 'Yes. We integrate smoothly via OpenAPI/Swagger specs and Git pull-request workflows.'],
      ['Do you write TypeScript by default?', 'Yes, strict TypeScript is our default for React dashboards and SaaS products to prevent runtime bugs.'],
      ['Can you optimize an existing slow React dashboard?', 'Yes—we audit bundle size, waterfall API calls, and unnecessary re-renders before refactoring.']
    ]
  },
  {
    slug: 'flutter-app-development-company-india',
    kw: 'Flutter App Development Company in India',
    secondaryKw: 'cross platform app India, Flutter agency Bhubaneswar, Android iOS Flutter app',
    cat: 'Tech Stack',
    region: 'India',
    local: false,
    hero: '/images/innovate_future.webp',
    parentHub: '/services/app-dev/',
    related: ['/best-mobile-app-development-india/', '/mobile-app-development-bhubaneswar/', '/nodejs-development-company-india/', '/payment-gateway-integration-india/'],
    lead: 'Build smooth 60fps Android and iOS mobile applications from a single Flutter codebase—cutting development cost and release cycles without sacrificing native polish.',
    problems: [
      ['Maintaining Two Separate Android & iOS Teams', 'Ship unified features simultaneously on Google Play and Apple App Store from one codebase.'],
      ['App Lag & Janky Scrolling', 'Use clean state management, cached imagery, and optimized list rendering for smooth UX.'],
      ['Store Rejection Delays', 'Handle privacy policies, permission declarations, and Play Console / App Store compliance cleanly.']
    ],
    deliverables: [
      ['Android + iOS Single Codebase', 'Adaptive Material/Cupertino UI, push notifications (FCM), and deep linking.'],
      ['Offline Sync & Local Storage', 'Keep field-force, delivery, and catalog apps usable even in low-connectivity zones.'],
      ['Payments, Maps & OTP Auth', 'Integrate Razorpay, Google Maps, Firebase Auth/SMS OTP, and biometric login.'],
      ['Store Publishing & Crashlytics', 'End-to-end release management, crash monitoring, and OTA update workflows.']
    ],
    stack: ['Flutter / Dart', 'Firebase / FCM', 'REST / Node.js', 'SQLite / Hive', 'Razorpay SDK', 'Google Maps'],
    faqs: [
      ['Is Flutter suitable for e-commerce, booking, and field-CRM apps?', 'Yes. Flutter excels for consumer apps, B2B ordering, booking portals, and real-time dashboards.'],
      ['Do you publish the app under our company’s Google Play and Apple Developer accounts?', 'Yes, we always publish under your organization’s own developer accounts so you retain full control.'],
      ['Can Flutter connect to our existing Laravel or Node.js backend?', 'Yes, any standard REST or GraphQL API integrates cleanly with Flutter.']
    ]
  },
  {
    slug: 'laravel-development-company-india',
    kw: 'Laravel Development Company in India',
    secondaryKw: 'PHP Laravel agency India, custom Laravel backend, Laravel SaaS ERP India',
    cat: 'Tech Stack',
    region: 'India',
    local: false,
    hero: '/images/tech_capabilities.webp',
    parentHub: '/services/custom-software/',
    related: ['/erp-software-development-bhubaneswar/', '/custom-web-application-bhubaneswar/', '/api-development-company-bhubaneswar/', '/aws-cloud-migration-services-india/'],
    lead: 'Robust, maintainable Laravel web applications, multi-tenant SaaS backends, and custom business ERPs engineered with clean MVC architecture and automated queues.',
    problems: [
      ['Unmaintainable Legacy PHP Scripts', 'Upgrade fragile procedural PHP into structured, secure Laravel services with Eloquent ORM.'],
      ['Slow Report Generation Blocking Requests', 'Offload heavy PDFs, emails, and imports to Redis queues and background workers.'],
      ['Security Vulnerabilities in Older Portals', 'Enforce CSRF, SQL-injection protection, rate limiting, and role-permission policies.']
    ],
    deliverables: [
      ['Custom Admin & ERP Backends', 'Clean Blade/Inertia/React dashboards with granular RBAC and audit trails.'],
      ['Versioned REST APIs', 'Sanctum/Passport token auth for mobile apps, partner webhooks, and third-party syncs.'],
      ['Queue Workers & Scheduled Jobs', 'Automated daily backups, invoice generation, and WhatsApp/email notifications.'],
      ['Legacy PHP Migration', 'Zero-data-loss database refactoring and PHP 8.x performance upgrades.']
    ],
    stack: ['Laravel 10/11', 'PHP 8.2+', 'MySQL / PostgreSQL', 'Redis Queues', 'Inertia / React', 'AWS / Nginx'],
    faqs: [
      ['Why choose Laravel for custom Indian SME software or SaaS?', 'Laravel offers rapid, battle-tested development, low hosting overhead, and clean long-term maintainability.'],
      ['Can you upgrade or fix an existing Laravel application?', 'Yes—we audit security, slow queries, and broken packages before adding new modules.'],
      ['Can Laravel power a React or Flutter frontend?', 'Yes, we pair Laravel Sanctum APIs with React, Next.js, or Flutter mobile apps.']
    ]
  },
  {
    slug: 'nodejs-development-company-india',
    kw: 'Node.js Development Company in India',
    secondaryKw: 'Express NestJS backend India, scalable API agency, TypeScript Node.js development',
    cat: 'Tech Stack',
    region: 'India',
    local: false,
    hero: '/images/hero_boy_dev.webp',
    parentHub: '/services/api-cms/',
    related: ['/api-development-company-bhubaneswar/', '/react-development-company-india/', '/nextjs-development-company-india/', '/aws-cloud-migration-services-india/'],
    lead: 'High-concurrency Node.js, Express, and NestJS backends engineered with TypeScript, PostgreSQL/MongoDB, and real-time WebSockets for web and mobile products.',
    problems: [
      ['API Bottlenecks Under Traffic Spikes', 'Optimize non-blocking I/O, Redis caching, and database connection pooling.'],
      ['Unreliable Third-Party Webhooks', 'Build idempotent webhook handlers with retry queues for payments and WhatsApp events.'],
      ['Lack of API Documentation for Mobile Teams', 'Deliver clean OpenAPI/Swagger docs and Postman collections alongside every endpoint.']
    ],
    deliverables: [
      ['TypeScript REST & GraphQL APIs', 'Strict schema validation (Zod/Joi), JWT/OAuth2 auth, and rate limiting.'],
      ['Real-Time WebSockets & Notifications', 'Live order tracking, chat, and instant admin dashboard updates.'],
      ['Payment & Messaging Pipelines', 'Fault-tolerant Razorpay, Cashfree, WhatsApp, and email worker queues.'],
      ['Dockerized Cloud Deployment', 'Containerized builds ready for AWS ECS/EC2, DigitalOcean, or Kubernetes.']
    ],
    stack: ['Node.js', 'TypeScript', 'Express / NestJS', 'PostgreSQL / MongoDB', 'Redis', 'Docker'],
    faqs: [
      ['Do you use TypeScript with Node.js?', 'Yes. TypeScript prevents type-mismatch bugs across API payloads and database models.'],
      ['Can Node.js handle real-time tracking or live chat?', 'Yes, Socket.IO/WebSockets with Redis pub-sub scales smoothly for real-time features.'],
      ['Do you provide Postman collections and API documentation?', 'Yes, every API delivery includes Swagger/OpenAPI or Postman documentation.']
    ]
  },
  {
    slug: 'shopify-development-company-india',
    kw: 'Shopify Development Company in India',
    secondaryKw: 'custom Shopify store India, Shopify speed optimization, Shopify D2C agency India',
    cat: 'Tech Stack',
    region: 'India',
    local: false,
    hero: '/images/360.webp',
    parentHub: '/services/ecommerce/',
    related: ['/ecommerce-website-development-india/', '/jewelry-ecommerce-website-india/', '/ecommerce-seo-services-india/', '/conversion-rate-optimization-india/'],
    lead: 'Conversion-focused Shopify D2C storefronts with custom Liquid sections, Razorpay/Shiprocket integration, and bloat-free mobile speed optimization.',
    problems: [
      ['Too Many Apps Slowing Down Storefront Speed', 'Replace heavy third-party app scripts with lean custom Liquid sections and native metafields.'],
      ['Low Mobile Add-to-Cart Rates', 'Design sticky mobile buy bars, COD/UPI trust badges, and clean variant swatches.'],
      ['Disconnected Indian Logistics & GST', 'Configure Shiprocket/Delhivery, GST invoice apps, and WhatsApp order confirmation flows cleanly.']
    ],
    deliverables: [
      ['Custom Liquid Theme Tailoring', 'Brand-matched homepage, collection filters, and high-converting product page layouts.'],
      ['Indian Payment & Shipping Setup', 'Razorpay/PayU/UPI, partial COD verification, and automated courier tracking.'],
      ['Shopify App Bloat Cleanup', 'Audit and remove unused script tags to improve Core Web Vitals and checkout speed.'],
      ['E-Commerce SEO & Analytics', 'Clean canonicals, Product JSON-LD, GA4 enhanced e-commerce, and Meta CAPI.']
    ],
    stack: ['Shopify Liquid', 'Metafields', 'Razorpay / UPI', 'Shiprocket', 'GA4 + Meta CAPI', 'WebP Media'],
    faqs: [
      ['Can you speed up our existing slow Shopify store?', 'Yes. We audit installed apps, defer non-critical scripts, and optimize hero/collection imagery.'],
      ['Can you migrate our WooCommerce store to Shopify without losing Google rankings?', 'Yes—we migrate products, customers, and set up exact 301 URL redirects inside Shopify.'],
      ['Do you integrate WhatsApp abandoned-cart recovery?', 'Yes, automated WhatsApp cart reminders and COD-to-UPI confirmation links are supported.']
    ]
  },
  {
    slug: 'woocommerce-development-company-india',
    kw: 'WooCommerce Development Company in India',
    secondaryKw: 'WordPress ecommerce India, WooCommerce speed fix, custom WooCommerce plugins India',
    cat: 'Tech Stack',
    region: 'India',
    local: false,
    hero: '/images/web.webp',
    parentHub: '/services/ecommerce/',
    related: ['/wordpress-development-company-india/', '/ecommerce-website-development-bhubaneswar/', '/cloudflare-security-setup-india/', '/core-web-vitals-optimization-india/'],
    lead: 'Fast, secure WooCommerce stores with zero recurring platform commissions, custom GST invoicing, high-SKU caching, and seamless Indian UPI checkout.',
    problems: [
      ['WooCommerce Admin & Checkout Feeling Sluggish', 'Fix heavy plugins, unindexed database tables, and enable object caching + Cloudflare CDN.'],
      ['Plugin Conflicts Breaking Checkout', 'Build clean child-theme hooks and lightweight custom plugins instead of fragile add-ons.'],
      ['Security & Malware Risks', 'Harden WordPress login, configure WAF rules, and automate daily off-site backups.']
    ],
    deliverables: [
      ['Custom High-Speed Storefront', 'Lean theme architecture optimized for mobile product browsing and fast cart drawers.'],
      ['UPI, COD & GST Invoice Automation', 'Razorpay/Cashfree checkout, OTP-verified COD, and branded GST PDF invoices.'],
      ['Speed & Database Optimization', 'Redis/page caching, WebP image conversion, and WP-Cron cleanup.'],
      ['Security & Backup Hardening', 'Cloudflare WAF, 2FA admin protection, and automated off-site disaster recovery.']
    ],
    stack: ['WordPress / WooCommerce', 'PHP 8.2+', 'Redis Cache', 'Cloudflare WAF', 'Razorpay', 'Schema Product'],
    faqs: [
      ['Why choose WooCommerce over SaaS e-commerce platforms?', 'You own 100% of your store and data with zero monthly platform revenue-share fees.'],
      ['Can WooCommerce handle 5,000+ SKUs smoothly?', 'Yes, when backed by proper VPS resources, indexed tables, and Redis/object caching.'],
      ['Can you fix our existing slow or hacked WooCommerce site?', 'Yes—we perform malware cleanup, plugin auditing, and speed recovery.']
    ]
  },
  {
    slug: 'python-django-development-india',
    kw: 'Python & Django Development Company in India',
    secondaryKw: 'FastAPI backend India, Python web development, Django SaaS portal India',
    cat: 'Tech Stack',
    region: 'India',
    local: false,
    hero: '/images/tech_capabilities.webp',
    parentHub: '/services/custom-software/',
    related: ['/ai-chatbot-development-india/', '/services/machine-learning/', '/services/data-analytics/', '/api-development-company-bhubaneswar/'],
    lead: 'Secure Django and FastAPI backends engineered for data-intensive portals, analytics dashboards, automation pipelines, and AI-enabled web applications.',
    problems: [
      ['Heavy Data Processing Slowing Down Web Requests', 'Offload ETL, PDF parsing, and ML inference to Celery workers and async FastAPI endpoints.'],
      ['Security & Admin Overhead on Custom Portals', 'Leverage Django’s battle-tested ORM, auth, and admin controls for rapid internal tooling.'],
      ['Bridging AI Models with Production Web Apps', 'Expose LLM/RAG pipelines and predictive models behind fast, authenticated APIs.']
    ],
    deliverables: [
      ['Django & DRF Enterprise Portals', 'Clean data models, role permissions, automated admin consoles, and audit logging.'],
      ['FastAPI High-Speed Microservices', 'Async Python APIs with automatic OpenAPI docs and Pydantic validation.'],
      ['Celery Background Pipelines', 'Scheduled data syncs, bulk reporting, and AI/document processing queues.'],
      ['AI & Analytics Integration', 'Connect OpenAI/Gemini/open-weight models and vector databases safely into your app.']
    ],
    stack: ['Python 3.12', 'Django / DRF', 'FastAPI', 'Celery / Redis', 'PostgreSQL', 'Docker / AWS'],
    faqs: [
      ['When is Python/Django or FastAPI better than Node.js?', 'Python shines for data-heavy portals, financial/scientific workflows, automation scripts, and AI/LLM integrations.'],
      ['Can FastAPI serve as the backend for a React or Next.js frontend?', 'Yes, that is one of our most reliable architectures for AI-powered SaaS products.'],
      ['Do you deploy with Docker and automated CI/CD?', 'Yes, containerized deployments with staging environments are standard.']
    ]
  },
  {
    slug: 'ai-chatbot-development-india',
    kw: 'AI Chatbot & WhatsApp Bot Development in India',
    secondaryKw: 'RAG chatbot India, customer support AI bot, website AI assistant India',
    cat: 'AI & Automation',
    region: 'India',
    local: false,
    hero: '/images/ai_agents_workflow.webp',
    parentHub: '/services/automation/',
    related: ['/whatsapp-business-api-integration-india/', '/business-process-automation-india/', '/ai-seo-services-india/', '/services/crm/'],
    lead: 'Custom AI assistants and WhatsApp bots grounded in your own product catalog, FAQs, and PDFs—qualifying leads and answering customer questions 24/7 with CRM handoff.',
    problems: [
      ['Visitors Leaving When Support Is Offline', 'Answer pricing, service, and policy questions instantly at 11 PM without hallucinating fake promises.'],
      ['Rigid Rule-Based Chatbots Frustrating Users', 'Use retrieval-augmented generation (RAG) over your verified docs for natural, accurate replies.'],
      ['No Human Escalation When Needed', 'Detect high-intent buyers or complex issues and hand off the full transcript to your sales/support team.']
    ],
    deliverables: [
      ['Website & WhatsApp AI Assistant', 'Trained strictly on your approved website pages, brochures, and catalog data.'],
      ['Guardrails & Citation Controls', 'Strict prompt boundaries so the bot never invents discounts, policies, or unsupported claims.'],
      ['Lead Capture & CRM Sync', 'Collect name, phone, and requirement naturally, then push straight into your CRM or Google Sheet.'],
      ['Human Handoff & Transcript Logs', 'Instant alert on WhatsApp/Slack when a qualified lead asks to speak with a specialist.']
    ],
    stack: ['Python / Node.js', 'RAG / Vector Search', 'WhatsApp Cloud API', 'LLM APIs', 'CRM Webhooks'],
    faqs: [
      ['How do you prevent the AI chatbot from making up wrong prices or policies?', 'We use strict RAG grounding over your approved documents plus fallback rules that escalate unknown queries to your team.'],
      ['Can the same AI knowledge base work on both our website and WhatsApp?', 'Yes. A single centralized knowledge base can power your web widget and WhatsApp Business number.'],
      ['Do we control API usage and monthly token costs?', 'Yes, we set rate limits, caching for common questions, and deploy under your own API keys.']
    ]
  },
  {
    slug: 'whatsapp-business-api-integration-india',
    kw: 'WhatsApp Business API Integration in India',
    secondaryKw: 'WhatsApp automation CRM India, transactional WhatsApp API, WhatsApp lead bot',
    cat: 'AI & Automation',
    region: 'India',
    local: false,
    hero: '/images/ai_agents_workflow.webp',
    parentHub: '/services/automation/',
    related: ['/ai-chatbot-development-india/', '/business-process-automation-india/', '/services/crm/', '/travel-crm-software-india/'],
    lead: 'Official WhatsApp Cloud API integrations for automated order alerts, OTPs, lead follow-ups, brochure delivery, and two-way CRM inbox syncing.',
    problems: [
      ['Unofficial Bulk Tools Getting Numbers Banned', 'Use Meta’s official WhatsApp Cloud API with approved utility/marketing templates.'],
      ['Slow Manual Copy-Paste Replies to Website Leads', 'Send an instant personalized welcome + brochure within 5 seconds of any form submission.'],
      ['Conversations Trapped on One Staff Phone', 'Route incoming customer replies into a shared multi-agent CRM dashboard.']
    ],
    deliverables: [
      ['Official Meta Cloud API Setup', 'Business verification guidance, webhook setup, and compliant template approval.'],
      ['Automated Lead & Order Triggers', 'Send booking confirmations, payment links, invoice PDFs, and appointment reminders.'],
      ['Interactive Buttons & Quick Replies', 'Let customers pick a service, city, or callback slot with 1 tap inside WhatsApp.'],
      ['CRM & Sheet Synchronization', 'Log every sent and received message against the customer record automatically.']
    ],
    stack: ['Meta WhatsApp Cloud API', 'Node.js / Webhooks', 'CRM / Google Sheets', 'Razorpay Links', 'AWS'],
    faqs: [
      ['Do we pay per-message markup to a third-party SaaS forever?', 'No. Integrating directly with Meta’s official WhatsApp Cloud API avoids heavy middleman markups—you pay Meta’s direct conversation rates.'],
      ['Can it send PDF invoices and brochures automatically?', 'Yes, dynamic PDF documents and payment links can be dispatched via webhook triggers.'],
      ['Can it connect to our WordPress, Shopify, or custom website forms?', 'Yes, any web form or ad lead source can trigger instant WhatsApp workflows.']
    ]
  },
  {
    slug: 'business-process-automation-india',
    kw: 'Business Process Automation Services in India',
    secondaryKw: 'workflow automation n8n Make India, Zapier alternative, CRM sheet automation',
    cat: 'AI & Automation',
    region: 'India',
    local: false,
    hero: '/images/ai_agents_workflow.webp',
    parentHub: '/services/automation/',
    related: ['/ai-chatbot-development-india/', '/whatsapp-business-api-integration-india/', '/api-development-company-bhubaneswar/', '/services/crm/'],
    lead: 'Eliminate repetitive copy-paste work across leads, invoicing, reporting, and customer onboarding using custom APIs, n8n/Make workflows, and automated alerts.',
    problems: [
      ['Teams Wasting Hours Moving Data Between Tools', 'Connect website forms, Meta/Google Ads, CRMs, Google Sheets, and accounting automatically.'],
      ['Human Errors in Manual Follow-Ups & Reports', 'Deliver scheduled daily/weekly MIS summaries to WhatsApp, Slack, or email without manual prep.'],
      ['Expensive Per-Task Automation Bills', 'Self-host n8n or custom Node/Python workers to cut recurring SaaS automation costs.']
    ],
    deliverables: [
      ['Lead-to-CRM-to-WhatsApp Pipelines', 'Zero-delay lead routing, duplicate checks, and instant counselor assignment.'],
      ['Automated Invoicing & Payment Sync', 'Generate PDF invoices and update payment ledgers automatically on Razorpay/UPI webhooks.'],
      ['Scheduled MIS & Executive Digests', 'Daily sales, ad spend, and support summaries delivered cleanly to leadership.'],
      ['Error Alerting & Retry Logs', 'Never silently drop a lead—receive instant alerts if any third-party API fails.']
    ],
    stack: ['n8n (Self-Hosted)', 'Node.js / Python', 'Webhooks / REST', 'Google Workspace API', 'WhatsApp API'],
    faqs: [
      ['Can you replace expensive Zapier subscriptions with self-hosted automation?', 'Yes. Self-hosted n8n or lightweight custom webhooks often reduce automation bills dramatically.'],
      ['What tools can you connect?', 'CRMs, Google Sheets, Razorpay, Shopify, WooCommerce, Meta/Google Ads, WhatsApp, Slack, and custom SQL databases.'],
      ['How do we know if an automation fails?', 'We build dead-letter logging and instant Slack/email/WhatsApp failure alerts.']
    ]
  },
  {
    slug: 'core-web-vitals-optimization-india',
    kw: 'Core Web Vitals & PageSpeed Optimization in India',
    secondaryKw: 'fix LCP CLS INP India, 95+ Lighthouse speed service, website speed optimization India',
    cat: 'Performance & SEO',
    region: 'India',
    local: false,
    hero: '/images/trafic.webp',
    parentHub: '/services/seo/',
    related: ['/technical-seo-audit-services-india/', '/website-redesign-company-india/', '/cloudflare-security-setup-india/', '/woocommerce-development-company-india/'],
    lead: 'Get 95+ Mobile Lighthouse Performance, LCP under 2.5s, and zero CLS layout shifts—proven on our own 60+ page architecture and client sites across India.',
    problems: [
      ['Slow Mobile LCP Killing Ad & SEO Conversions', 'Heavy hero images, render-blocking CSS, and Google Fonts round-trips delay first paint on 4G.'],
      ['Annoying Layout Jumps (High CLS)', 'Reserve explicit image dimensions, font-display metrics, and dynamic ad/banner containers.'],
      ['Third-Party Scripts Freezing Interaction (INP)', 'Defer chat widgets, analytics, and heavy JS bundles until after user-visible paint.']
    ],
    deliverables: [
      ['LCP Under 2.5s Mobile Overhaul', 'Responsive `<picture>` mobile WebPs, `fetchpriority="high"`, and preload hints.'],
      ['Font & CSS Critical Path Cleanup', 'Self-hosted variable `.woff2` fonts (`font-display: swap`) and minified critical CSS.'],
      ['Zero CLS Stabilization', 'Explicit `width`/`height` or `aspect-ratio` reservations across hero, cards, and embeds.'],
      ['Before/After Lighthouse Verification', 'Real mobile PageSpeed & WebPageTest audits verifying score and Core Web Vitals gains.']
    ],
    stack: ['Lighthouse / CrUX', 'WebP / AVIF', 'Self-Hosted WOFF2', 'Cloudflare CDN', 'Critical CSS', 'Defer JS'],
    faqs: [
      ['Can you optimize WordPress, Shopify, React, and static HTML sites?', 'Yes. Our optimization methodology applies to WordPress/WooCommerce, Shopify, Next.js, and custom HTML sites.'],
      ['Does fixing Core Web Vitals help Google Ads Quality Score and SEO?', 'Yes—faster landing pages reduce bounce rates, improve ad conversion rates, and satisfy Google’s page-experience signals.'],
      ['Will you break our design or tracking pixels while speeding up the site?', 'No. We preserve visual fidelity and keep GA4/Meta Pixel tracking accurate while deferring non-blocking execution.']
    ]
  },
  {
    slug: 'technical-seo-audit-services-india',
    kw: 'Technical SEO Audit Services in India',
    secondaryKw: 'crawl budget fix India, schema markup audit, canonical duplicate content fix India',
    cat: 'Performance & SEO',
    region: 'India',
    local: false,
    hero: '/images/trafic.webp',
    parentHub: '/services/seo/',
    related: ['/core-web-vitals-optimization-india/', '/ai-seo-services-india/', '/ecommerce-seo-services-india/', '/seo-company-bhubaneswar/'],
    lead: 'Deep crawl, indexation, canonicalization, JSON-LD schema, and internal-link architecture audits—with direct engineering implementation, not just a generic PDF.',
    problems: [
      ['Google Indexing Duplicate or Parameter URLs', 'Fix missing canonicals, trailing-slash mismatches, and faceted-filter crawl traps.'],
      ['Orphan Pages & Weak Internal Link Equity', 'Rebuild hub-and-spoke internal linking and clean XML sitemaps so priority pages rank.'],
      ['Missing or Broken Structured Data', 'Deploy valid Organization, Service, Product, LocalBusiness, and FAQPage JSON-LD schema.']
    ],
    deliverables: [
      ['Full Crawl & Indexation Diagnostics', 'Identify 4xx/5xx errors, redirect chains, soft-404s, and Search Console coverage exclusions.'],
      ['Canonical & Duplicate Cleanup', 'Consolidate cannibalizing URLs with 301s, canonicals, and clean parameter rules.'],
      ['JSON-LD Schema Implementation', 'Rich-result ready schema validated against Google’s Rich Results Test.'],
      ['Developer-Ready Fix Implementation', 'Unlike non-technical agencies, our engineers can directly patch your code, headers, and sitemaps.']
    ],
    stack: ['Google Search Console', 'Screaming Frog', 'JSON-LD Schema', 'XML Sitemaps', 'Robots / Headers', 'Lighthouse'],
    faqs: [
      ['Do you only send an audit spreadsheet, or do you also fix the issues?', 'We do both—providing a clear prioritized audit and implementing the technical fixes directly if you grant repo/CMS access.'],
      ['How do you handle duplicate keyword pages that compete with each other?', 'We map search intent clusters, merge/301 thin overlaps, and differentiate kept pages with unique content.'],
      ['How long does a technical SEO audit take?', 'A comprehensive audit and implementation roadmap is typically delivered within 5–7 business days.']
    ]
  },
  {
    slug: 'ui-ux-design-agency-bhubaneswar',
    kw: 'UI/UX Design Agency in Bhubaneswar',
    secondaryKw: 'Figma product design Odisha, app UI design Bhubaneswar, website UI UX Bhubaneswar',
    cat: 'Design & Branding',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/hero1.webp',
    parentHub: '/services/graphics-uiux/',
    related: ['/saas-ui-ux-design-india/', '/website-redesign-company-india/', '/custom-web-application-bhubaneswar/', '/mobile-app-development-bhubaneswar/'],
    lead: 'User-centered Figma wireframes, interactive prototypes, and accessible dark/light design systems crafted in Bhubaneswar for high-converting websites and mobile apps.',
    problems: [
      ['Developers Building Screens Without Clear UX Flows', 'Validate user journeys and edge cases in Figma prototypes before writing expensive production code.'],
      ['Low Contrast & Cluttered Mobile Layouts', 'Design clean typography scales, WCAG AA contrast, and thumb-friendly mobile tap targets.'],
      ['Visual Disconnect Between Brand and Product', 'Create cohesive color tokens, custom SVG illustrations, and component guidelines.']
    ],
    deliverables: [
      ['User Flows & Wireframes', 'Map onboarding, checkout, and dashboard task flows for zero user confusion.'],
      ['High-Fidelity Figma Systems', 'Interactive prototypes with reusable buttons, cards, forms, and dark/light theme tokens.'],
      ['Mobile App & Web Responsive Specs', 'Pixel-clear mobile and desktop breakpoints ready for React, Next.js, or Flutter devs.'],
      ['UX Heuristic Audit', 'Identify friction points in existing apps or websites to lift signup and checkout completion.']
    ],
    stack: ['Figma', 'Design Tokens', 'SVG Graphics', 'WCAG AA Contrast', 'Interactive Prototypes'],
    faqs: [
      ['Do we get editable Figma source files?', 'Yes, full ownership of the Figma project, components, and exported SVG/WebP assets is handed over.'],
      ['Can your own engineering team build the Figma design afterward?', 'Yes—our UI/UX designers work side-by-side with our frontend and Flutter engineers in Bhubaneswar.'],
      ['Can you redesign just our checkout or onboarding flow?', 'Yes, focused UX sprints for specific high-drop-off flows are available.']
    ]
  },
  {
    slug: 'saas-ui-ux-design-india',
    kw: 'SaaS UI/UX Design Services in India',
    secondaryKw: 'B2B dashboard design India, product UX redesign, SaaS onboarding design',
    cat: 'Design & Branding',
    region: 'India',
    local: false,
    hero: '/images/tech_capabilities.webp',
    parentHub: '/services/saas/',
    related: ['/ui-ux-design-agency-bhubaneswar/', '/react-development-company-india/', '/mvp-development-for-startups-india/', '/services/saas/'],
    lead: 'Complex B2B SaaS dashboards, multi-step onboarding flows, and scalable Figma design systems engineered to reduce trial churn and speed up frontend delivery.',
    problems: [
      ['Users Dropping Off During First-Time Setup', 'Design guided onboarding checklists, empty states, and sample data that deliver fast time-to-value.'],
      ['Overwhelming Data Tables & Settings Screens', 'Organize dense enterprise workflows with progressive disclosure, clear filters, and keyboard shortcuts.'],
      ['Slow Frontend Handoff', 'Ship tokenized Figma component kits that map 1:1 to React/Tailwind/Bootstrap code.']
    ],
    deliverables: [
      ['Onboarding & Activation UX', 'Reduce friction from signup to first key action inside your web app.'],
      ['Data-Dense Dashboard Patterns', 'Tables, charts, multi-tenant switchers, billing pages, and role-permission matrices.'],
      ['Dark & Light Tokenized Design System', 'Consistent spacing, typography, states (hover/loading/error/empty), and WCAG contrast.'],
      ['Clickable Investor & User Testing Prototypes', 'Validate new product modules with customers before engineering commits a sprint.']
    ],
    stack: ['Figma Variables', 'Design Systems', 'SaaS Analytics UX', 'WCAG AA', 'React Handoff Specs'],
    faqs: [
      ['Can you work with our existing product manager and React developers?', 'Yes. We join sprint reviews, ship clean Figma dev-mode specs, and review UI implementation.'],
      ['Do you design both the SaaS marketing site and the in-app dashboard?', 'Yes, keeping visual continuity between your landing pages and logged-in product experience.'],
      ['How long does a SaaS UI/UX overhaul take?', 'Core dashboard + onboarding flows typically take 2–4 weeks depending on module count.']
    ]
  },
  {
    slug: 'aws-cloud-migration-services-india',
    kw: 'AWS Cloud Migration & Management in India',
    secondaryKw: 'EC2 RDS S3 setup India, cloud cost optimization, VPS to AWS migration India',
    cat: 'Cloud & Security',
    region: 'India',
    local: false,
    hero: '/images/security.webp',
    parentHub: '/services/cloud/',
    related: ['/cloudflare-security-setup-india/', '/services/devops/', '/laravel-development-company-india/', '/nodejs-development-company-india/'],
    lead: 'Zero-downtime migrations from shared hosting or legacy VPS to AWS Mumbai (EC2, RDS, S3, CloudFront) with automated backups, IAM hardening, and cost control.',
    problems: [
      ['Shared Hosting Crashes During Campaigns', 'Eliminate noisy-neighbor slowdowns and memory limits with dedicated AWS compute and managed RDS.'],
      ['No Off-Site Backups or Staging Environments', 'Set up automated RDS snapshots, S3 versioning, and isolated staging servers.'],
      ['Runaway Cloud Bills', 'Right-size instances, clean up orphaned EBS volumes, and cache static assets via CloudFront/Cloudflare.']
    ],
    deliverables: [
      ['Zero-Downtime Migration Plan', 'DNS TTL lowering, staged data sync, cutover verification, and rollback safety.'],
      ['AWS Mumbai Architecture', 'VPC isolation, security groups, managed RDS PostgreSQL/MySQL, and S3 media storage.'],
      ['CI/CD & SSL Automation', 'Automated deployments from GitHub/GitLab with Let’s Encrypt / ACM SSL renewal.'],
      ['Uptime & Cost Monitoring', 'CloudWatch alerts for CPU/disk spikes and monthly cost-optimization reviews.']
    ],
    stack: ['AWS EC2 / RDS / S3', 'CloudFront', 'Nginx / Docker', 'GitHub Actions', 'Cloudflare', 'Linux'],
    faqs: [
      ['Does our company own the AWS account directly?', 'Yes. We always configure infrastructure inside your own AWS account with least-privilege IAM access.'],
      ['Can you migrate our site to AWS Mumbai for faster Indian user latency?', 'Yes—ap-south-1 (Mumbai) or ap-south-2 (Hyderabad) keeps data in India with low ping times.'],
      ['Will there be downtime during migration?', 'We stage and test on a temporary URL first, then switch DNS with near-zero downtime.']
    ]
  },
  {
    slug: 'cloudflare-security-setup-india',
    kw: 'Cloudflare WAF & Website Security Setup in India',
    secondaryKw: 'DDoS protection India, malware cleanup Cloudflare, website security hardening India',
    cat: 'Cloud & Security',
    region: 'India',
    local: false,
    hero: '/images/security.webp',
    parentHub: '/services/security/',
    related: ['/aws-cloud-migration-services-india/', '/website-maintenance-amc-bhubaneswar/', '/it-support-bhubaneswar/', '/core-web-vitals-optimization-india/'],
    lead: 'Protect business websites and web apps with Cloudflare WAF rules, bot mitigation, SSL/DNS hardening, SPF/DKIM/DMARC email security, and rapid malware recovery.',
    problems: [
      ['Repeated WordPress Brute-Force & Bot Attacks', 'Block malicious crawlers, XML-RPC abuse, and wp-login attacks at the Cloudflare edge.'],
      ['Emails Landing in Spam Folders', 'Configure clean SPF, DKIM, and DMARC DNS records so invoices and quotes reach inboxes.'],
      ['Site Hacked or Redirecting to Spam Links', 'Perform deep file/database malware cleanup, patch entry points, and lock down admin access.']
    ],
    deliverables: [
      ['Cloudflare WAF & DDoS Hardening', 'Custom firewall rules, country/bot rate limiting, and strict Full (Strict) SSL mode.'],
      ['Edge Caching & Speed Rules', 'Cache HTML/assets safely at Indian edge PoPs to slash origin server load.'],
      ['DNS & Email Deliverability Fix', 'Clean SPF, DKIM, DMARC, and CAA records without breaking existing mail servers.'],
      ['Malware Cleanup & Recovery', 'Remove injected backdoors, reset salts/credentials, and restore Google Safe Browsing status.']
    ],
    stack: ['Cloudflare WAF', 'DNSSEC / SSL', 'SPF / DKIM / DMARC', 'Linux / Nginx', 'Uptime Monitors'],
    faqs: [
      ['Do we need to move our domain registrar to use Cloudflare?', 'No. You keep your domain at GoDaddy, BigRock, or Namecheap and simply point nameservers to Cloudflare.'],
      ['Can you recover a WordPress site already infected with pharma/casino redirect malware?', 'Yes—we clean core/theme/DB infections, update vulnerable plugins, and lock the site behind Cloudflare WAF.'],
      ['Will Cloudflare also speed up our site?', 'Yes, HTTP/3, Brotli compression, and edge caching reduce TTFB across India.']
    ]
  },
  {
    slug: 'website-maintenance-amc-bhubaneswar',
    kw: 'Website Maintenance & AMC Services in Bhubaneswar',
    secondaryKw: 'website support AMC Odisha, monthly site care, WordPress maintenance Bhubaneswar',
    cat: 'Support & AMC',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/security.webp',
    parentHub: '/it-support-bhubaneswar/',
    related: ['/it-support-bhubaneswar/', '/cloudflare-security-setup-india/', '/core-web-vitals-optimization-india/', '/wordpress-development-company-india/'],
    lead: 'Reliable monthly and annual website AMC plans from Bhubaneswar—covering daily off-site backups, 24/7 uptime monitoring, safe updates, and priority content/bug fixes.',
    problems: [
      ['Broken Layouts After Unchecked Plugin Updates', 'Test every WordPress/package update on staging before touching your live business site.'],
      ['No Backup When Hosting Fails', 'Keep automated daily off-site backups so your site can be restored cleanly within minutes.'],
      ['Waiting Days for Small Text or Banner Changes', 'Get responsive Bhubaneswar engineering support for monthly content, offer, and form updates.']
    ],
    deliverables: [
      ['Daily Off-Site Cloud Backups', 'Encrypted file + database snapshots stored outside your primary hosting server.'],
      ['Uptime & SSL Expiry Monitoring', 'Instant alerts if your site goes down, slows down, or an SSL certificate nears expiry.'],
      ['Safe Core & Plugin Patching', 'Monthly security updates, broken-link checks, and spam-form filtering.'],
      ['Priority Content & Speed Care', 'Dedicated monthly hours for new banners, team/product updates, and Core Web Vitals checks.']
    ],
    stack: ['Uptime Alerts', 'Off-Site Backups', 'Cloudflare WAF', 'Staging Testing', 'GA4 / Search Console'],
    faqs: [
      ['Can you take over maintenance for a website built by another agency?', 'Yes. We start with a quick health & security audit, secure access, and onboard your site onto our AMC.'],
      ['What if our contact form stops sending leads?', 'We test forms regularly and configure reliable SMTP/webhook delivery so inquiries never silently fail.'],
      ['Are both monthly retainers and Annual Maintenance Contracts (AMC) available?', 'Yes, flexible monthly or annual billing with GST invoices is available.']
    ]
  },
  {
    slug: 'software-maintenance-support-india',
    kw: 'Software Maintenance & Dedicated Support in India',
    secondaryKw: 'legacy app support India, bug fixing retainer, application L2 L3 support India',
    cat: 'Support & AMC',
    region: 'India',
    local: false,
    hero: '/images/tech_capabilities.webp',
    parentHub: '/services/custom-software/',
    related: ['/laravel-development-company-india/', '/nodejs-development-company-india/', '/aws-cloud-migration-services-india/', '/dedicated-development-team-india/'],
    lead: 'Keep mission-critical web portals, ERPs, and SaaS applications stable and evolving—covering bug fixes, dependency upgrades, query tuning, and SLA support.',
    problems: [
      ['Original Freelancer or Agency Disappeared', 'We audit undocumented codebases, stabilize production deployments, and restore clean Git history.'],
      ['Slow Queries as Database Grows', 'Profile SQL bottlenecks, add missing indexes, and optimize heavy report endpoints.'],
      ['Security Warnings on Outdated Dependencies', 'Plan safe PHP/Node/Python/React version upgrades without breaking live users.']
    ],
    deliverables: [
      ['Codebase Onboarding & Audit', 'Document architecture, environment variables, cron jobs, and critical failure points.'],
      ['Bug Triage & SLA Response', 'Structured ticket tracking with clear turnaround times for critical vs. minor fixes.'],
      ['Database & Server Tuning', 'Query optimization, log rotation, memory leak fixes, and automated error monitoring.'],
      ['Incremental Feature Enhancements', 'Add new reports, GST changes, or API integrations smoothly over time.']
    ],
    stack: ['Git / CI-CD', 'Node / Laravel / Python', 'PostgreSQL / MySQL', 'Sentry / Logs', 'Docker / AWS'],
    faqs: [
      ['Will you sign an NDA before auditing our existing software source code?', 'Yes, we sign standard mutual NDAs before reviewing repositories or production environments.'],
      ['Can we hire you for a fixed bucket of support hours per month?', 'Yes. Retainer buckets cover monitoring, bug fixes, and small feature enhancements predictably.'],
      ['What stacks do you support?', 'JavaScript/TypeScript (React, Next.js, Node.js), PHP/Laravel, Python/Django, Flutter, and SQL/NoSQL databases.']
    ]
  },
  {
    slug: 'headless-cms-development-india',
    kw: 'Headless CMS Development (Strapi / Sanity) in India',
    secondaryKw: 'Strapi Next.js agency India, Sanity CMS setup, headless WordPress India',
    cat: 'Tech Stack',
    region: 'India',
    local: false,
    hero: '/images/hero_boy_dev.webp',
    parentHub: '/services/api-cms/',
    related: ['/nextjs-development-company-india/', '/react-development-company-india/', '/nodejs-development-company-india/', '/core-web-vitals-optimization-india/'],
    lead: 'Decouple content editing from frontend speed—pair Strapi, Sanity, or headless WordPress with Next.js for instant static/ISR pages and omnichannel publishing.',
    problems: [
      ['Monolithic CMS Slowing Down Marketing Pages', 'Serve pre-built Next.js pages from CDN edge while editors still enjoy a friendly dashboard.'],
      ['Same Content Needed on Web, App & Portals', 'Publish once in Strapi/Sanity and consume clean JSON APIs across web and Flutter apps.'],
      ['Security Exposure of Traditional Admin Panels', 'Keep the CMS behind private/protected access while the public site serves static/edge HTML.']
    ],
    deliverables: [
      ['Structured Content Modeling', 'Custom schemas for blogs, case studies, landing pages, FAQs, and team directories.'],
      ['Next.js ISR & Preview Builds', 'Editors preview drafts safely and trigger instant incremental rebuilds on publish.'],
      ['Role & Approval Workflows', 'Draft, review, and publish permissions for content writers and SEO managers.'],
      ['Media CDN Pipeline', 'Auto-optimize uploaded images into WebP across breakpoints.']
    ],
    stack: ['Strapi / Sanity', 'Next.js', 'GraphQL / REST', 'PostgreSQL', 'Cloudflare / Vercel'],
    faqs: [
      ['Should we choose Strapi (self-hosted) or Sanity (managed)?', 'Strapi is great for full self-hosted data control; Sanity excels for real-time collaborative editing and zero server maintenance.'],
      ['Can we use our existing WordPress as a headless CMS for Next.js?', 'Yes, headless WordPress via WPGraphQL or REST API works well when editors already know WordPress.'],
      ['Does headless CMS improve Lighthouse scores?', 'Yes, because the public site no longer executes heavy CMS theme PHP on every page visit.']
    ]
  },
  {
    slug: 'payment-gateway-integration-india',
    kw: 'Payment Gateway Integration Services in India',
    secondaryKw: 'Razorpay Cashfree Stripe integration India, UPI autopay subscription, webhook payment setup',
    cat: 'FinTech & APIs',
    region: 'India',
    local: false,
    hero: '/images/tech_capabilities.webp',
    parentHub: '/services/api-cms/',
    related: ['/api-development-company-bhubaneswar/', '/ecommerce-website-development-india/', '/b2b-wholesale-portal-india/', '/ngo-website-development-india/'],
    lead: 'Reliable Razorpay, Cashfree, PhonePe, and Stripe integrations—including UPI Autopay subscriptions, split vendor payouts, signature-verified webhooks, and GST receipts.',
    problems: [
      ['Paid Orders Showing as "Pending" in Admin', 'Implement idempotent server-side webhooks so network drops after UPI payment never lose orders.'],
      ['Subscription Churn on Manual Renewals', 'Set up UPI Autopay / e-mandates for SaaS, AMC, gym, and coaching recurring plans.'],
      ['Security Gaps in Client-Only Verification', 'Enforce HMAC-SHA256 signature verification on your backend before unlocking access or shipping.']
    ],
    deliverables: [
      ['UPI, Cards, Netbanking & Wallets', 'Seamless checkout modal or custom payment links tailored for Indian mobile users.'],
      ['Verified Webhook & Order Sync', 'Bulletproof `payment.captured` and `refund.processed` handlers with retry safety.'],
      ['Recurring Subscriptions & Autopay', 'Automated plan upgrades, prorations, and failed-payment retry notifications.'],
      ['Marketplace Split Settlements', 'Route vendor payouts and platform commissions cleanly via Razorpay Route / Cashfree Easy Split.']
    ],
    stack: ['Razorpay / Cashfree', 'PhonePe / Stripe', 'Node.js / Laravel / Python', 'HMAC Webhooks', 'PDF Invoices'],
    faqs: [
      ['Why do orders sometimes fail even when money is deducted from UPI?', 'Usually because the site relies only on browser redirect instead of server-to-server webhooks. We always implement verified webhooks.'],
      ['Can you integrate international cards (Stripe/PayPal) alongside Indian UPI?', 'Yes, currency-based gateway routing (INR via Razorpay/Cashfree, USD/EUR via Stripe) is supported.'],
      ['How long does payment gateway integration take?', 'Standard checkout + webhook integration takes 2–4 days; split payouts or subscriptions take 5–8 days.']
    ]
  },
  {
    slug: 'google-analytics-ga4-gtm-setup-india',
    kw: 'GA4 & Google Tag Manager Setup Services in India',
    secondaryKw: 'server side tracking India, conversion tracking setup, Meta CAPI GTM India',
    cat: 'Analytics & Ads',
    region: 'India',
    local: false,
    hero: '/images/trafic.webp',
    parentHub: '/services/data-analytics/',
    related: ['/google-ads-management-india/', '/facebook-ads-agency-bhubaneswar/', '/conversion-rate-optimization-india/', '/core-web-vitals-optimization-india/'],
    lead: 'Clean Google Analytics 4, Google Tag Manager, Google Ads enhanced conversions, and Meta Conversions API (CAPI) tracking—so every ad rupee is tied to real leads and revenue.',
    problems: [
      ['Ad Platforms Reporting Wrong or Duplicate Conversions', 'Deduplicate browser Pixel + server CAPI events using shared event IDs.'],
      ['No Visibility Into WhatsApp & Phone Clicks', 'Track `tel:` clicks, WhatsApp button clicks, form submissions, and scroll depth cleanly.'],
      ['Slow Tracking Scripts Hurting PageSpeed', 'Consolidate messy hardcoded scripts into one clean GTM container or server-side tag setup.']
    ],
    deliverables: [
      ['GA4 Clean Event Architecture', 'Track key events (`generate_lead`, `begin_checkout`, `purchase`, `whatsapp_click`) accurately.'],
      ['Google Ads Enhanced Conversions', 'Improve Smart Bidding accuracy by securely hashing first-party form email/phone signals.'],
      ['Meta Pixel + CAPI Deduplication', 'Recover iOS/ad-blocker attribution gaps for better Facebook/Instagram ROAS.'],
      ['Looker Studio Executive Dashboard', 'One live link showing traffic, CPL, ROAS, and top converting landing pages.']
    ],
    stack: ['GA4', 'Google Tag Manager', 'Meta CAPI', 'Google Ads Tags', 'Looker Studio', 'DataLayer JS'],
    faqs: [
      ['Can you track how many visitors clicked our WhatsApp or Call buttons?', 'Yes. We configure GTM click triggers with page-path parameters so you know which landing page drove each inquiry.'],
      ['Will adding GTM and GA4 slow down our website?', 'We configure clean async/delayed triggers so tracking stays accurate without blocking initial hero rendering.'],
      ['Can you fix broken e-commerce `purchase` value tracking in WooCommerce or Shopify?', 'Yes—we audit the `dataLayer` and verify exact order values and currency in GA4 DebugView.']
    ]
  },
  {
    slug: 'conversion-rate-optimization-india',
    kw: 'Conversion Rate Optimization (CRO) Services in India',
    secondaryKw: 'landing page optimization India, A/B testing agency, lead form conversion optimization',
    cat: 'Analytics & Ads',
    region: 'India',
    local: false,
    hero: '/images/360.webp',
    parentHub: '/services/digital-marketing-360/',
    related: ['/google-ads-management-india/', '/facebook-ads-agency-bhubaneswar/', '/google-analytics-ga4-gtm-setup-india/', '/website-redesign-company-india/'],
    lead: 'Turn more of your existing Google Ads, Meta Ads, and SEO traffic into qualified inquiries and checkouts through funnel audits, above-the-fold clarity, and form UX fixes.',
    problems: [
      ['High Ad Clicks But Very Few Form Submissions', 'Fix unclear hero headlines, buried CTAs, and slow mobile load times above the fold.'],
      ['Long 12-Field Forms Scaring Mobile Users', 'Test 2-step progressive forms, WhatsApp quick-quote options, and instant trust proof near CTAs.'],
      ['Guessing What Visitors Do on Your Page', 'Use scroll-depth, click heatmaps, and session recordings to pinpoint exact drop-off sections.']
    ],
    deliverables: [
      ['Landing Page & Funnel Audit', 'Section-by-section teardown of headline clarity, trust signals, mobile tap targets, and speed.'],
      ['High-Converting Section Rewrites', 'Sharp benefit-led copy, comparison tables, and objection-handling FAQs.'],
      ['Form & Checkout Friction Removal', 'Inline validation, fewer mandatory fields, and sticky mobile CTA bars.'],
      ['A/B Testing & Measurement', 'Clean before/after conversion-rate tracking in GA4 and Looker Studio.']
    ],
    stack: ['GA4 Funnels', 'Clarity / Heatmaps', 'GTM', 'A/B Testing', 'Core Web Vitals'],
    faqs: [
      ['Should we do CRO before increasing our Google/Meta Ads budget?', 'Yes. Doubling landing page conversion rate from 1.5% to 3% cuts your cost-per-lead in half without spending extra on ads.'],
      ['Do you implement the landing page HTML/CSS changes yourselves?', 'Yes—our designers and developers directly ship the updated landing page sections.'],
      ['How quickly can we see results from CRO fixes?', 'Landing page speed, CTA placement, and form fixes typically deploy in 5–7 days and show immediate engagement shifts.']
    ]
  },
  {
    slug: 'mvp-development-for-startups-india',
    kw: 'MVP Development for Startups in India',
    secondaryKw: 'startup product development India, 6-week MVP build, SaaS prototype agency India',
    cat: 'Startups & SaaS',
    region: 'India',
    local: false,
    hero: '/images/innovate_future.webp',
    parentHub: '/solutions/startups/',
    related: ['/saas-ui-ux-design-india/', '/nextjs-development-company-india/', '/flutter-app-development-company-india/', '/services/saas/'],
    lead: 'Go from idea and Figma wireframe to a live, investor-ready MVP in 4–8 weeks—built on clean, scalable code you own 100% with zero bloated agency retainers.',
    problems: [
      ['Over-Engineering Features Before Market Validation', 'Prioritize the core "must-have" workflow so you launch fast and learn from real users.'],
      ['No-Code Prototypes Hitting Scaling Walls', 'Build on real Next.js/React/Flutter + PostgreSQL so you never have to throw away v1.'],
      ['Unpredictable Freelancer Timelines', 'Work in transparent 2-week milestones with live staging URLs every Friday.']
    ],
    deliverables: [
      ['Scope & Architecture Blueprint', 'Trim non-essential scope into a sharp v1 launch roadmap with fixed milestone pricing.'],
      ['Clickable Figma + Production Build', 'Design and build auth, core user flows, payments, and admin controls cleanly.'],
      ['Analytics & Feedback Loops', 'Built-in GA4/PostHog events so you measure real activation and retention from day one.'],
      ['Clean IP & Repo Handover', '100% GitHub repository, cloud account, and technical documentation ownership.']
    ],
    stack: ['Next.js / Flutter', 'Node.js / Laravel', 'PostgreSQL', 'Razorpay / Stripe', 'AWS / Vercel'],
    faqs: [
      ['How long does an MVP usually take to launch?', 'Focused web SaaS or marketplace MVPs typically launch in 4–8 weeks depending on scope.'],
      ['Do founders retain 100% intellectual property and source code?', 'Yes, always. Your startup owns all code, designs, domains, and cloud accounts.'],
      ['Can you continue scaling the product after we raise or get early revenue?', 'Yes—we transition smoothly into dedicated sprint pods or help onboard your in-house hires.']
    ]
  },
  {
    slug: 'dedicated-development-team-india',
    kw: 'Dedicated Software Development Team in India',
    secondaryKw: 'hire dedicated developers Bhubaneswar, staff augmentation India, dedicated engineering pod',
    cat: 'Enterprise & Teams',
    region: 'India (Bhubaneswar Delivery Hub)',
    local: false,
    hero: '/images/hero_boy_dev.webp',
    parentHub: '/software-company-india/',
    related: ['/software-company-india/', '/software-maintenance-support-india/', '/nextjs-development-company-india/', '/laravel-development-company-india/'],
    lead: 'Scale your engineering capacity with dedicated frontend, backend, mobile, and QA specialists from our Bhubaneswar delivery hub—working in your Slack, Jira, and Git repos.',
    problems: [
      ['Months Spent Recruiting & Onboarding Full-Time Staff', 'Spin up vetted React, Next.js, Node, Laravel, or Flutter engineers in days, not quarters.'],
      ['Agencies Guarding Code Behind Black-Box Retainers', 'Our dedicated engineers commit directly to your repositories with daily standups and transparent hours.'],
      ['High Metro-City Burn Rates', 'Access disciplined engineering from Bhubaneswar with predictable monthly pod pricing.']
    ],
    deliverables: [
      ['Direct Repo & Sprint Integration', 'Engineers join your GitHub/GitLab, Jira/Linear, and Slack/Teams channels directly.'],
      ['Full-Stack Pod Flexibility', 'Combine UI/UX, frontend, backend, and QA testing without separate vendor contracts.'],
      ['Weekly Demos & Velocity Reports', 'Clear sprint deliverables, PR code reviews, and documented handovers.'],
      ['Flexible Scaling Up or Down', 'Adjust capacity cleanly as product launches or roadmap priorities shift.']
    ],
    stack: ['React / Next.js', 'Node.js / Laravel / Python', 'Flutter', 'PostgreSQL / AWS', 'GitHub / Jira'],
    faqs: [
      ['Do dedicated developers work directly inside our Slack and GitHub?', 'Yes. They follow your coding standards, PR review process, and sprint ceremonies.'],
      ['What time zones do you overlap with?', 'Standard IST hours with flexible overlap for UK, Europe, Middle East, and US morning standups.'],
      ['Is there an NDA and IP assignment agreement?', 'Yes—all work produced is covered under strict NDA and 100% client IP ownership.']
    ]
  },
  // ================= C. 8 BHUBANESWAR HIGH-INTENT SEARCH KEYWORD PAGES =================
  {
    slug: 'mobile-app-development-company-in-bhubaneswar',
    kw: 'Mobile App Development Company in Bhubaneswar',
    secondaryKw: 'mobile app developers Bhubaneswar, Android iOS app company Bhubaneswar, Flutter app development Odisha, React Native Bhubaneswar',
    cat: 'Mobile Engineering',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/app.webp',
    parentHub: '/services/app-dev/',
    related: ['/services/app-dev/', '/android-app-development-bhubaneswar/', '/website-development-company-in-bhubaneswar/', '/software-development-company-in-bhubaneswar/'],
    lead: 'High-performance Android, iOS, and cross-platform Flutter & React Native mobile applications engineered in Bhubaneswar with Razorpay/UPI, offline sync, and Play Store / App Store launch.',
    problems: [
      ['Slow Hybrid Wrappers That Lag on Budget Android Phones', 'We build native-grade Flutter and Kotlin/Swift apps tested on real mid-range Indian Android devices.'],
      ['Apps Failing Play Store or App Store Review', 'We handle store policy compliance, privacy disclosures, crash-free release builds, and production signing keys.'],
      ['Disconnected Mobile & Web Dashboards', 'Your mobile app shares real-time APIs and role-based admin controls with your web portal and CRM.']
    ],
    deliverables: [
      ['Android & iOS App Engineering', 'Clean Flutter, React Native, or native builds with 60fps navigation and push notifications.'],
      ['UPI, Razorpay & WhatsApp Integration', 'Seamless checkout flows, OTP login, order tracking, and automated WhatsApp alerts.'],
      ['Real-Time Admin & Analytics Panel', 'Web control center to manage users, bookings, inventory, and push campaigns.'],
      ['Play Store & App Store Publishing', 'Complete store listing optimization, release management, and post-launch SLA support.']
    ],
    stack: ['Flutter', 'React Native', 'Kotlin / Swift', 'Node.js / Laravel', 'PostgreSQL / Firebase', 'Razorpay / UPI'],
    faqs: [
      ['Have you shipped live web and mobile platforms from Bhubaneswar?', 'Yes—our team has engineered custom booking apps, service platforms like Pabitra Fixer, and mobile-first business portals for regional and national clients.'],
      ['How long does a mobile app MVP take to build?', 'A focused Android/iOS MVP typically ships in 5 to 8 weeks with weekly staging APK builds for your review.'],
      ['Do we get full source code and Play Store console ownership?', 'Yes. All source repositories, signing keystores, and store developer accounts belong 100% to your company.']
    ]
  },
  {
    slug: 'website-development-company-in-bhubaneswar',
    kw: 'Website Development Company in Bhubaneswar',
    secondaryKw: 'web development company in Bhubaneswar, website makers Bhubaneswar, custom website development Odisha, responsive web development',
    cat: 'Web Engineering',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/web.webp',
    parentHub: '/services/web-dev/',
    related: ['/services/web-dev/', '/best-web-design-company-in-bhubaneswar/', '/seo-company-in-bhubaneswar/', '/ecommerce-website-development-bhubaneswar/'],
    lead: 'Fast, SEO-ready, and conversion-focused business websites, portals, and web applications built in Bhubaneswar for startups, MSMEs, and regional enterprises.',
    problems: [
      ['Slow Template Websites That Lose Mobile Visitors', 'Bloated page builders hurt Google rankings and bounce mobile traffic; we engineer lightweight, fast-loading code.'],
      ['Websites Without Lead Tracking or WhatsApp Conversion', 'Every build includes clear CTAs, schema markup, GA4 event tracking, and instant inquiry routing.'],
      ['Zero Ongoing Maintenance After Launch', 'We provide clean documentation, automated backups, SSL security, and responsive Bhubaneswar support.']
    ],
    deliverables: [
      ['Custom Responsive Web Architecture', 'Mobile-first UI tested across desktop, tablet, and smartphone viewports.'],
      ['Core Web Vitals & Technical SEO Setup', 'Clean semantic HTML, WebP media, canonical tags, XML sitemaps, and JSON-LD schema.'],
      ['CMS, E-Commerce & Booking Modules', 'WordPress, headless Next.js, or custom admin panels tailored to your content workflow.'],
      ['Security Hardening & Speed Optimization', 'Cloudflare CDN, HTTPS/HSTS, form spam protection, and automated backups.']
    ],
    stack: ['HTML5 / CSS3', 'Next.js / React', 'WordPress', 'Node.js / PHP', 'Cloudflare CDN', 'Schema JSON-LD'],
    faqs: [
      ['How much does website development cost in Bhubaneswar?', 'Business starter websites start from ₹15,000, while custom CMS, booking, and e-commerce builds are scoped clearly by module.'],
      ['Will my website be SEO-friendly from day one?', 'Yes—clean URL structure, meta tags, Schema markup, fast Core Web Vitals, and Google Search Console setup are built in.'],
      ['Can you redesign an existing slow website without losing Google rankings?', 'Yes. We preserve URL slugs or map 301 redirects carefully so existing organic rankings are protected.']
    ]
  },
  {
    slug: 'software-development-company-in-bhubaneswar',
    kw: 'Software Development Company in Bhubaneswar',
    secondaryKw: 'custom software development Bhubaneswar, ERP CRM software company Bhubaneswar, SaaS development Odisha',
    cat: 'Software Engineering',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/software_lifecycle.webp',
    parentHub: '/services/custom-software/',
    related: ['/services/custom-software/', '/services/crm/', '/it-company-in-bhubaneswar/', '/mobile-app-development-company-in-bhubaneswar/'],
    lead: 'End-to-end custom software, multi-branch ERP, Travel & Hotel CRM, billing automation, and scalable SaaS platforms engineered by our Bhubaneswar software team.',
    problems: [
      ['Teams Stuck Running Operations on Scattered Spreadsheets', 'Manual Excel files cause duplicate entries, missed follow-ups, and zero real-time visibility for management.'],
      ['Off-the-Shelf Software With Expensive Per-User Fees', 'Generic SaaS tools force awkward workarounds and charge per seat as your staff grows.'],
      ['Unreliable Legacy Desktop Tools', 'We modernize outdated local software into secure, role-based cloud web applications accessible anywhere.']
    ],
    deliverables: [
      ['Custom ERP, CRM & Operations Portals', 'Role-based dashboards for sales, inventory, GST billing, HR, and branch approvals.'],
      ['API, Payment & WhatsApp Automation', 'Razorpay, UPI, Tally/Excel exports, and automated WhatsApp Business notifications.'],
      ['Multi-Tenant SaaS Architecture', 'Clean database isolation, subscription billing, and automated CI/CD deployments.'],
      ['Data Migration & Staff Training', 'Safe import of historical records plus hands-on onboarding for your Bhubaneswar and Odisha teams.']
    ],
    stack: ['TypeScript', 'React / Next.js', 'Node.js / Python', 'Laravel / PHP', 'PostgreSQL / MySQL', 'AWS / Docker'],
    faqs: [
      ['What types of custom software have you built?', 'We have built our proprietary Travel Agency & Hotel CRM suite, service platforms like Pabitra Fixer, custom ERPs, and B2B billing portals.'],
      ['Can we start with a focused Phase 1 module and expand later?', 'Yes. Most clients launch core lead/billing workflows in 4–6 weeks and add reporting or mobile modules in Phase 2.'],
      ['Do you provide SLA support after software deployment?', 'Yes, we offer flexible monthly maintenance retainers covering cloud monitoring, backups, and feature updates.']
    ]
  },
  {
    slug: 'best-web-design-company-in-bhubaneswar',
    kw: 'Best Web Design Company in Bhubaneswar',
    secondaryKw: 'web design agency Bhubaneswar, UI UX web designers Bhubaneswar, creative website design Odisha',
    cat: 'UI/UX & Web Design',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/uiux.webp',
    parentHub: '/services/graphics-uiux/',
    related: ['/services/graphics-uiux/', '/website-development-company-in-bhubaneswar/', '/unique-web-design-bhubaneswar/', '/digital-marketing-company-in-bhubaneswar/'],
    lead: 'Modern, brand-aligned UI/UX and responsive web design in Bhubaneswar crafted to build instant credibility, guide user attention, and convert visitors into qualified leads.',
    problems: [
      ['Generic Cookie-Cutter Layouts That Look Like Competitors', 'Template websites make strong brands look ordinary and fail to communicate real service quality.'],
      ['Cluttered Pages With Confusing Mobile Navigation', 'Visitors leave within seconds if typography, contrast, and CTAs are hard to read on phones.'],
      ['Pretty Mockups That Break During Frontend Implementation', 'Our designers and frontend engineers work together so every pixel translates cleanly to live code.']
    ],
    deliverables: [
      ['Custom Brand UI & Design System', 'Consistent typography, color contrast, reusable components, and accessible dark/light layouts.'],
      ['Conversion-Focused Landing Pages', 'Clear visual hierarchy, trust badges, interactive calculators, and friction-free inquiry forms.'],
      ['Mobile-First Interactive Prototypes', 'Responsive layouts tested across 360px mobile to 1440px+ desktop screens.'],
      ['Production HTML/CSS/React Handoff', 'Clean, fast-loading frontend code without heavy bloated libraries.']
    ],
    stack: ['Figma', 'Bootstrap 5 / Tailwind', 'CSS3 Grid & Flex', 'GSAP Motion', 'Next.js / React', 'WCAG Accessibility'],
    faqs: [
      ['What makes a web design convert better for local businesses?', 'Fast load speed, clear above-the-fold value proposition, authentic local trust proof, and one-tap WhatsApp or call CTAs.'],
      ['Can you refresh our existing website design without rebuilding everything?', 'Yes—we can modernize the UI, fix mobile responsiveness, and improve Core Web Vitals on your current domain.'],
      ['Do you design custom graphics and brand visuals too?', 'Yes, our UI/UX team creates custom hero visuals, icons, product cards, and social/ad creatives.']
    ]
  },
  {
    slug: 'digital-marketing-company-in-bhubaneswar',
    kw: 'Digital Marketing Company in Bhubaneswar',
    secondaryKw: 'digital marketing agency Bhubaneswar, performance marketing Bhubaneswar, social media marketing Odisha, Google Ads Bhubaneswar',
    cat: 'Digital Growth',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/360.webp',
    parentHub: '/services/digital-marketing-360/',
    related: ['/services/digital-marketing-360/', '/seo-company-in-bhubaneswar/', '/best-web-design-company-in-bhubaneswar/', '/digital-marketing-agency-bhubaneswar/'],
    lead: 'ROI-driven digital marketing in Bhubaneswar combining technical SEO, Google Ads & PMax, Meta lead funnels, and conversion optimization for measurable revenue growth.',
    problems: [
      ['Ad Budgets Burned on Unqualified Clicks', 'Broad targeting without negative keywords or conversion tracking wastes monthly ad spend.'],
      ['Vanity Likes Without Real Sales Inquiries', 'Social posts that lack landing-page funnels and WhatsApp follow-up fail to generate pipeline.'],
      ['Opaque Monthly Agency Reports', 'You get live GA4, call/WhatsApp, and cost-per-lead attribution instead of vanity impressions.']
    ],
    deliverables: [
      ['Google Search, Local & PMax Campaigns', 'High-intent search campaigns structured around real buyer keywords and landing pages.'],
      ['Meta (Facebook & Instagram) Lead Funnels', 'Creative testing, instant lead forms, and retargeting synced with CRM or WhatsApp.'],
      ['Full-Funnel SEO & Content Growth', 'Local Google Business Profile dominance plus authority service pages and blog content.'],
      ['GA4, GTM & Conversion Attribution', 'Server-clean tracking for form submissions, WhatsApp clicks, and phone calls.']
    ],
    stack: ['Google Ads', 'Meta Ads Manager', 'GA4 & GTM', 'Google Search Console', 'Looker Studio', 'WhatsApp Funnels'],
    faqs: [
      ['Do we pay ad spend directly to Google and Meta?', 'Yes. Your ad accounts stay under your ownership and billing, while we manage strategy, creatives, and optimization.'],
      ['How fast can digital marketing generate leads in Bhubaneswar?', 'Google and Meta search/lead campaigns typically start generating inquiries within the first 7–14 days, while SEO compounds over 3–6 months.'],
      ['Do you build dedicated landing pages for ad campaigns?', 'Yes—conversion-optimized landing pages are critical to lowering cost-per-lead and improving Quality Score.']
    ]
  },
  {
    slug: 'companies-in-bhubaneswar',
    kw: 'IT & Software Companies in Bhubaneswar',
    secondaryKw: 'companies in Bhubaneswar, top IT companies in Bhubaneswar, software companies in Odisha, Bhubaneswar technology partner',
    cat: 'Bhubaneswar Tech Ecosystem',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/innovate_future.webp',
    parentHub: '/it-company-bhubaneswar/',
    related: ['/it-company-in-bhubaneswar/', '/software-development-company-in-bhubaneswar/', '/website-development-company-in-bhubaneswar/', '/digital-marketing-company-in-bhubaneswar/'],
    lead: 'Among trusted technology companies in Bhubaneswar, Pabitra Technology delivers full-stack web engineering, custom CRM/ERP software, mobile apps, cloud security, and growth marketing.',
    problems: [
      ['Choosing Between Large Outsourcing Giants and Unreliable Freelancers', 'Enterprises ignore small-to-mid-size timelines, while solo freelancers disappear mid-project.'],
      ['Split Vendors for Website, Software, and Marketing', 'Coordinating separate agencies for code, hosting, and SEO creates finger-pointing and delays.'],
      ['Lack of Transparent Pricing & Local Accountability', 'Businesses in Bhubaneswar need a dedicated local engineering team with clear milestones and SLAs.']
    ],
    deliverables: [
      ['Full-Stack Web & App Engineering', 'Responsive websites, e-commerce stores, and Android/iOS mobile applications built in-house.'],
      ['Proprietary CRM & Custom Business Software', 'Travel Agency & Hotel CRM, custom ERPs, and automated billing/WhatsApp portals.'],
      ['Cloud Hosting, DevOps & Cyber Security', 'AWS/VPS optimization, Cloudflare WAF hardening, and 99.9% uptime monitoring.'],
      ['SEO & Performance Marketing Under One Roof', 'Technical SEO, local search rankings, and Google/Meta lead generation for Odisha and pan-India brands.']
    ],
    stack: ['React / Next.js', 'Node.js / Laravel', 'Flutter', 'AWS / Cloudflare', 'PostgreSQL', 'Technical SEO'],
    faqs: [
      ['Where is Pabitra Technology located in Bhubaneswar?', 'Our office is located at Ekamra Marg, near Airport, Bhimpur, Forest Park, Bhubaneswar, Odisha 751020.'],
      ['Why work with a Bhubaneswar-based IT company?', 'You get metro-grade engineering quality, face-to-face project reviews in Bhubaneswar, and cost-effective milestone pricing.'],
      ['Do you serve clients outside Bhubaneswar as well?', 'Yes—while headquartered in Bhubaneswar, we serve clients across Odisha, India, and international markets.']
    ]
  },
  {
    slug: 'seo-company-in-bhubaneswar',
    kw: 'SEO Company in Bhubaneswar',
    secondaryKw: 'SEO services in Bhubaneswar, local SEO agency Bhubaneswar, Google ranking company Odisha, technical SEO Bhubaneswar',
    cat: 'Search & SEO',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/seo.webp',
    parentHub: '/services/seo/',
    related: ['/services/seo/', '/local-seo-company-bhubaneswar/', '/digital-marketing-company-in-bhubaneswar/', '/website-development-company-in-bhubaneswar/'],
    lead: 'Data-backed local SEO, technical Core Web Vitals optimization, Schema JSON-LD architecture, and AI/GEO search visibility from our Bhubaneswar SEO team.',
    problems: [
      ['Websites Invisible on Page 1 for High-Intent Local Searches', 'Missing service pages, weak internal links, and duplicate titles keep potential buyers from finding you.'],
      ['Technical Errors & Slow Pages Blocking Google Indexing', 'Broken canonicals, 404 assets, and render-blocking scripts waste crawl budget and hurt rankings.'],
      ['Outdated Keyword-Stuffing Tactics', 'Modern Google and AI search engines reward clear topical authority, structured Schema, and real user experience.']
    ],
    deliverables: [
      ['Technical SEO & Core Web Vitals Audit', 'Fix crawl errors, sitemaps, canonicals, mobile speed, and structured data across every page.'],
      ['Local Bhubaneswar & Google Maps SEO', 'Google Business Profile optimization, local citations, and city/service landing page architecture.'],
      ['High-Intent Content & Schema JSON-LD', 'Service, FAQ, and Organization schema plus authoritative articles built for Google & AI Overviews.'],
      ['Transparent Monthly Ranking & Lead Reports', 'Track real keyword movements, organic clicks, and inquiries in Google Search Console and GA4.']
    ],
    stack: ['Google Search Console', 'GA4', 'Schema JSON-LD', 'Screaming Frog / Lighthouse', 'Core Web Vitals', 'Local GBP'],
    faqs: [
      ['How long does SEO take to show results in Bhubaneswar?', 'Technical fixes and local Google Business Profile gains often appear within 3–6 weeks, while competitive organic keywords compound over 3–6 months.'],
      ['Do you fix website code directly for technical SEO?', 'Yes—unlike non-technical SEO agencies, our developers directly optimize HTML, speed, sitemaps, and JSON-LD schema.'],
      ['Can you optimize for AI search (Google AI Overviews & ChatGPT)?', 'Yes, we structure entities, FAQs, and clear factual copy for both traditional search and Generative Engine Optimization (GEO).']
    ]
  },
  {
    slug: 'it-company-in-bhubaneswar',
    kw: 'IT Company in Bhubaneswar',
    secondaryKw: 'best IT company in Bhubaneswar, IT services Bhubaneswar, managed IT support Odisha, software & web company Bhubaneswar',
    cat: 'IT & Digital Engineering',
    region: 'Bhubaneswar, Odisha',
    local: true,
    hero: '/images/industry_matrix.webp',
    parentHub: '/it-company-bhubaneswar/',
    related: ['/it-company-bhubaneswar/', '/companies-in-bhubaneswar/', '/software-development-company-in-bhubaneswar/', '/website-development-company-in-bhubaneswar/'],
    lead: 'ISO-aligned IT company in Bhubaneswar providing end-to-end software development, web & mobile engineering, cloud infrastructure, cybersecurity, and digital growth.',
    problems: [
      ['Fragmented IT Vendors Slowing Down Business Launches', 'Managing separate contractors for hosting, website, CRM, and digital marketing wastes leadership time.'],
      ['Security Vulnerabilities & Unplanned Downtime', 'Unpatched sites, expired SSLs, and missing backups put customer trust and revenue at risk.'],
      ['Systems That Cannot Scale With New Branches', 'Businesses growing across Odisha need reliable cloud software and unified data pipelines.']
    ],
    deliverables: [
      ['Custom Web, Mobile & Software Delivery', 'Full-lifecycle architecture, UI/UX, backend APIs, Android apps, and QA testing.'],
      ['Cloud Migration & 24/7 Uptime Care', 'AWS/VPS tuning, Cloudflare edge security, SSL automation, and daily encrypted backups.'],
      ['Travel, Hotel & Custom B2B CRM Solutions', 'Dedicated CRM platforms with WhatsApp, GST invoicing, and automated lead capture.'],
      ['Integrated SEO & Digital Growth', 'Search visibility, Google Ads, and conversion optimization built into your digital stack.']
    ],
    stack: ['React / Next.js', 'Node.js / Python', 'Flutter', 'AWS / Linux', 'Cloudflare WAF', 'GA4 & Technical SEO'],
    faqs: [
      ['What services does Pabitra Technology offer as an IT company in Bhubaneswar?', 'We provide custom software, website & mobile app development, Travel/Hotel & custom CRM, cloud DevOps, cybersecurity, and 360° digital marketing.'],
      ['Can we meet your team in person in Bhubaneswar?', 'Yes—visit us at Forest Park, Bhubaneswar or schedule a discovery call via +91 8926256472.'],
      ['Do you provide ongoing AMC and technical support?', 'Yes, we offer structured monthly AMC retainers covering security patching, backups, performance tuning, and priority support.']
    ]
  }
];
