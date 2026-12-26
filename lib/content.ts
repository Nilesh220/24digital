/**
 * All website copy and data lives here — edit this file to change the site.
 * Images live in /public/images. Brand files live in /public/brand.
 */

/* --------------------------------------------------------------------------
   Company + contact
   Both phone numbers are equal: every Call / WhatsApp button opens a chooser
   that shows them side by side, styled the same. Change the order here.
   -------------------------------------------------------------------------- */

export const site = {
  name: '24digital',
  legalName: '24digital Agency',
  url: 'https://www.24digital.store',
  email: 'support@24digital.store',
  city: 'Mumbai',
  country: 'India',
  tagline: 'We build it, host it, and get people talking.',
  description:
    'Android and iOS apps, websites, hosting, bulk SMS and email — plus the ads, campus tours and creator campaigns that get it all noticed. One team in Mumbai does the whole job.',
};

export type Phone = { display: string; tel: string; wa: string };

export const phones: Phone[] = [
  { display: '+91 82358 49776', tel: '+918235849776', wa: '918235849776' },
  { display: '+91 86992 60386', tel: '+918699260386', wa: '918699260386' },
];

export const waLink = (phone: Phone, text = 'Hi 24digital, I’d like to talk about a project.') =>
  `https://wa.me/${phone.wa}?text=${encodeURIComponent(text)}`;

/* --------------------------------------------------------------------------
   Navigation
   -------------------------------------------------------------------------- */

export const nav = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Services', href: '/#services' },
  { label: 'How we work', href: '/#process' },
  { label: 'Hosting', href: '/#hosting' },
  { label: 'FAQ', href: '/#faq' },
];

/* --------------------------------------------------------------------------
   Home
   -------------------------------------------------------------------------- */

export const hero = {
  pill: { tag: 'New', text: 'Now launching: Tooranto ride app', href: '#projects' },
  title: ['We build it,', 'host it, and get', 'people'],
  highlight: 'talking.',
  sub: 'Android and iOS apps, websites, hosting, bulk SMS and email — plus the ads, campus tours and creator campaigns that get it all noticed. One team does the whole job, so you only brief once.',
  /** Small labels that sit beside the phones in the hero. */
  tags: ['Flutter apps', 'Admin panels', 'Payments', 'Live maps'],
};

export const marquee = [
  'Flutter apps', 'Websites', 'Admin panels', 'Ride-hailing apps', 'Payment apps', 'Game apps',
  'Dashboards', 'Hosting & domains', 'Bulk SMS', 'Email marketing', 'Meta & Google ads',
  'College activations', 'Creators & UGC',
];

/** Words wrapped in *asterisks* are highlighted in brand blue. */
export const manifesto =
  'Most launches need an app studio, a web agency, a hosting company, an SMS vendor and an events crew — and half the budget goes into getting them to talk to each other. *We *are *all *five. One brief. One team. *Nothing *lost *in *between.';

/* --------------------------------------------------------------------------
   Projects
   -------------------------------------------------------------------------- */

export type ProjectCat = 'apps' | 'web' | 'tools';

export const projectFilters: { id: 'all' | ProjectCat; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'apps', label: 'Apps' },
  { id: 'web', label: 'Websites' },
  { id: 'tools', label: 'Dashboards & tools' },
];

export const flagship = {
  id: 'tooranto',
  name: 'Tooranto',
  eyebrow: 'Flagship · Ride-hailing',
  status: 'Launching from Patna',
  cats: ['apps', 'web', 'tools'] as ProjectCat[],
  desc: 'A ride-hailing platform for bikes, autos and cabs, built from scratch — a rider app, a captain app and a live admin portal, with Tooranto Pay and Tooranto Trip under the same brand.',
  parts: [
    'Rider app · Bike, Auto, Cab',
    'Captain app · earnings & goals',
    'Live admin portal',
    'Tooranto Pay wallet',
    'Tooranto Trip travel',
    'Website · tooranto.com',
  ],
  tech: ['Flutter', 'Firebase', 'Google Maps', 'Razorpay', 'Supabase', 'Vercel'],
  img: { src: '/images/project-tooranto.webp', w: 1600, h: 1200, alt: 'Tooranto rider app in front of the captain app’s online map and weekly earnings screens' },
  href: 'https://tooranto.com',
};

export type Project = {
  id: string;
  name: string;
  cat: string;
  status: string;
  live: boolean;
  cats: ProjectCat[];
  desc: string;
  chips: string[];
  img: { src: string; w: number; h: number; alt: string };
  cta: { label: string; href: string; message?: string };
};

export const projects: Project[] = [
  {
    id: 'pay', name: 'Tooranto Pay', cat: 'Fintech app', status: 'In development', live: false, cats: ['apps'],
    desc: 'A wallet inside the Tooranto platform — scan & pay, send money, recharges and bills, plus coins and scratch cards that pay back into rides. Fronted by Toori, the mascot.',
    chips: ['Flutter', 'Scan & pay', 'Rewards & coins'],
    img: { src: '/images/project-tooranto-pay.webp', w: 1200, h: 900, alt: 'Tooranto Pay screens: scan and pay, the wallet home with Toori the mascot, and rewards' },
    cta: { label: 'Build a payments app', href: '#contact', message: 'Hi 24digital, I’d like to build a payments app.' },
  },
  {
    id: 'goti', name: 'Goti', cat: 'Gaming app', status: 'In development', live: false, cats: ['apps', 'tools'],
    desc: 'A game app with Ludo, Points Race, Saanp Seedhi and Carrom — play the computer, pass-and-play with friends or go online — with a role-based admin panel behind it.',
    chips: ['Flutter', 'Online multiplayer', 'Admin panel'],
    img: { src: '/images/project-goti.webp', w: 1200, h: 900, alt: 'Goti app home screen and a Ludo match against computer players' },
    cta: { label: 'Build a game app', href: '#contact', message: 'Hi 24digital, I’d like to build a game app.' },
  },
  {
    id: 'mail', name: 'Mail Studio', cat: 'Internal tool', status: 'In use', live: true, cats: ['tools'],
    desc: 'A dashboard for VigorLaunchpad’s business-development team: send pitch emails from each person’s own Gmail and track everyone’s progress. No commands — just the dashboard.',
    chips: ['Web app', 'Gmail sending', 'Team tracking'],
    img: { src: '/images/project-mail-studio.webp', w: 1200, h: 900, alt: 'Mail Studio dashboard with a pitch composer, a weekly chart and each team member’s progress' },
    cta: { label: 'Build a tool for your team', href: '#contact', message: 'Hi 24digital, I’d like a dashboard or tool built for my team.' },
  },
  {
    id: 'brand24', name: '24digital', cat: 'Brand & website', status: 'Live', live: true, cats: ['web'],
    desc: 'Our own brand: a custom-drawn logo, a full brand system and this website, with a page for every service.',
    chips: ['Logo design', 'Brand system', 'Next.js website'],
    img: { src: '/images/project-24digital.webp', w: 1200, h: 900, alt: '24digital logo on blue, a business card and the app icon' },
    cta: { label: 'You’re looking at it', href: '#top' },
  },
];

export const techStack = ['Flutter', 'Next.js', 'React', 'Firebase', 'Supabase', 'Razorpay', 'Google Maps', 'Vercel', 'Shopify'];

/* --------------------------------------------------------------------------
   Services — each one also gets its own page at /services/<slug>
   -------------------------------------------------------------------------- */

export type ServiceGroup = 'Build' | 'Host' | 'Reach' | 'Brand & activate';

export type Service = {
  id: string;
  slug: string;
  group: ServiceGroup;
  name: string;
  short: string;
  desc: string;
  items: string[];
  intro: string;
  includes: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const services: Service[] = [
  {
    id: 'app', slug: 'app-development', group: 'Build', name: 'App Development', short: 'your app',
    desc: 'Android and iOS apps in Flutter — ride-hailing, payments, games and more — with the partner apps and admin panels that run the business behind them.',
    items: ['Android & iOS in Flutter', 'Ride-hailing & on-demand', 'Payment & wallet apps', 'Multiplayer games', 'Admin panels', 'Maps & live tracking'],
    intro: 'We build in Flutter, so one codebase runs on Android and iOS. When a product needs more than one app — a customer app, a partner or captain app and an admin panel — we build them together on the same back end, so they work as one platform from day one.',
    includes: [
      { t: 'Android & iOS in Flutter', d: 'One codebase, released on both platforms together.' },
      { t: 'Ride-hailing & on-demand', d: 'Rider and captain apps, fares, live trips and payouts — like Tooranto.' },
      { t: 'Payment & wallet apps', d: 'Scan & pay, wallets, recharges, coins and rewards.' },
      { t: 'Multiplayer games', d: 'Board and casual games with computer, pass-and-play and online modes.' },
      { t: 'Admin panels', d: 'Web dashboards to run users, orders, payouts and content, with roles.' },
      { t: 'Maps & live tracking', d: 'Google Maps, live location and routes for mobility and delivery.' },
    ],
    faqs: [
      { q: 'Do you build for both Android and iOS?', a: 'Yes. We build in Flutter, so one codebase runs on both, and we build the partner, captain or admin apps a platform needs alongside the customer app.' },
      { q: 'Can you build the admin panel too?', a: 'Yes. Every app we ship has a web admin panel behind it — users, orders, payouts, content and team roles, depending on what your business needs.' },
    ],
    related: ['tooranto', 'pay', 'goti'],
  },
  {
    id: 'web', slug: 'website-development', group: 'Build', name: 'Websites & E-commerce', short: 'your website',
    desc: 'Sites that load fast, rank well and are easy for your team to update — from a one-page launch to a full online store.',
    items: ['Business websites', 'E-commerce stores', 'Landing pages', 'Next.js & Shopify', 'SEO', 'Interactive campaigns'],
    intro: 'From a one-page launch to a full online store, we design and build sites that load fast, explain what you do in seconds and turn visits into enquiries. Then we host them and keep them running.',
    includes: [
      { t: 'Business websites', d: 'A clear, fast site that says what you do and gets you enquiries.' },
      { t: 'E-commerce stores', d: 'Products, payments and shipping on Shopify or a custom build.' },
      { t: 'Landing pages', d: 'One page for one campaign, built to turn ad clicks into leads.' },
      { t: 'Next.js & Shopify', d: 'Next.js for speed and flexibility, Shopify when you want a store your team runs.' },
      { t: 'SEO', d: 'Page speed, structure and on-page SEO from the first build, not bolted on later.' },
      { t: 'Interactive campaigns', d: 'Microsites, quizzes and AR filters for launches and events.' },
    ],
    faqs: [
      { q: 'Can you host the site as well?', a: 'Yes. We register your domain, host the site and set up email on your own domain, so everything sits with one team.' },
      { q: 'Can we update the site ourselves?', a: 'Yes. Tell us who will edit what, and we’ll set the site up so your team can change text, images and products without calling us.' },
    ],
    related: ['brand24', 'tooranto'],
  },
  {
    id: 'tools', slug: 'software-dashboards', group: 'Build', name: 'Software & Dashboards', short: 'your dashboard',
    desc: 'Admin portals, CRMs and internal tools built around how your team actually works — like a pitch-email studio that tracks every employee’s sends.',
    items: ['Admin portals', 'CRMs', 'Team dashboards', 'Bulk email tools', 'Role-based access', 'Cloud hosting'],
    intro: 'Spreadsheets and copy-paste only go so far. We build the internal tools your team opens every morning — admin portals, CRMs and dashboards shaped around how the work actually happens.',
    includes: [
      { t: 'Admin portals', d: 'Run your app or business from one web dashboard.' },
      { t: 'CRMs', d: 'Leads, follow-ups and pipelines in a tool built for your process.' },
      { t: 'Team dashboards', d: 'Everyone’s progress on one screen, updated as work happens.' },
      { t: 'Bulk email tools', d: 'Send from your team’s own inboxes and track every reply — like Mail Studio.' },
      { t: 'Role-based access', d: 'Each person sees and does only what their role allows.' },
      { t: 'Cloud hosting', d: 'Deployed, backed up and looked after by us.' },
    ],
    faqs: [
      { q: 'Can it connect to tools we already use?', a: 'Usually, yes — Gmail, Google Sheets, payment gateways and most services with an API. Tell us what you use and we’ll check before we quote.' },
      { q: 'Who can use it?', a: 'Whoever you decide. We set up roles so managers, staff and admins each see the right screens.' },
    ],
    related: ['mail', 'tooranto', 'goti'],
  },
  {
    id: 'host', slug: 'web-hosting-domains', group: 'Host', name: 'Hosting & Domains', short: 'hosting',
    desc: 'Hosting, domains and VPS that stay up, plus email on your own domain — set up and maintained by the people who built your site.',
    items: ['Web hosting', 'Domain registration', 'VPS servers', 'Business email'],
    intro: 'Fast hosting, your own domain and professional email, set up properly and looked after by the same team that built your site. Message either number for current plan prices.',
    includes: [
      { t: 'Web hosting', d: 'For business sites, portfolios and online stores.' },
      { t: 'Domain registration', d: 'New domains and transfers, renewed on time.' },
      { t: 'VPS servers', d: 'Dedicated resources for apps and high-traffic sites.' },
      { t: 'Business email', d: 'you@yourbrand.in for the whole team.' },
      { t: 'SSL & security', d: 'HTTPS on every site, set up from day one.' },
      { t: 'Migrations', d: 'We move your existing site and email across for you.' },
    ],
    faqs: [
      { q: 'How much do the plans cost?', a: 'We share current prices on WhatsApp or a call — message either number and tell us what you’re hosting.' },
      { q: 'Can you move our existing site?', a: 'Yes. We move the site, the domain and the email across, and check everything works before we switch over.' },
    ],
    related: [],
  },
  {
    id: 'msg', slug: 'bulk-sms-email-marketing', group: 'Reach', name: 'SMS & Email Marketing', short: 'SMS & email',
    desc: 'Bulk SMS and email that get delivered and get read: launch blasts, order alerts, OTPs and newsletters that bring people back.',
    items: ['Promotional SMS', 'Transactional & OTP SMS', 'Email campaigns', 'Newsletters'],
    intro: 'Messages people actually open: launch blasts, order alerts, OTPs and newsletters. We handle the setup and registration before your first send, then write, schedule and report on every campaign.',
    includes: [
      { t: 'Promotional SMS', d: 'Offers and launches sent to your customer list.' },
      { t: 'Transactional & OTP SMS', d: 'Order updates, alerts and login codes from your app or site.' },
      { t: 'Email campaigns', d: 'Designed, written and sent — with opens and clicks tracked.' },
      { t: 'Newsletters', d: 'A regular reason for customers to come back.' },
      { t: 'Sender-ID & templates', d: 'Help with registration before your first send.' },
      { t: 'Automation', d: 'Welcome, reminder and win-back messages that send themselves.' },
    ],
    faqs: [
      { q: 'What kind of SMS do you send?', a: 'Promotional campaigns, transactional alerts and OTPs. We help with sender-ID and template registration before your first send.' },
      { q: 'Can you connect SMS to our app?', a: 'Yes. We connect OTPs and order alerts to your app or website, so they send automatically.' },
    ],
    related: [],
  },
  {
    id: 'ads', slug: 'performance-marketing', group: 'Reach', name: 'Performance Marketing', short: 'ads',
    desc: 'Meta and Google ads that reach the right people — locally or across India — with landing pages and tracking set up properly.',
    items: ['Meta Ads', 'Google Ads', 'Local radius campaigns', 'SEO', 'Landing pages', 'Pixel & analytics'],
    intro: 'Ads that reach the right people and show you what they’re worth. We set up the tracking first, build the landing page, then run and adjust Meta and Google campaigns — for one neighbourhood or all of India.',
    includes: [
      { t: 'Meta Ads', d: 'Instagram and Facebook campaigns for awareness, leads and sales.' },
      { t: 'Google Ads', d: 'Search and Maps ads for people already looking for you.' },
      { t: 'Local radius campaigns', d: 'Reach people within a few kilometres of your store or launch city.' },
      { t: 'SEO', d: 'Show up in search without paying for every click.' },
      { t: 'Landing pages', d: 'Pages built for the ad, so clicks turn into leads.' },
      { t: 'Pixel & analytics', d: 'Tracking set up properly, so you see what each rupee did.' },
    ],
    faqs: [
      { q: 'Do you set up the tracking?', a: 'Yes, before any ad goes live: Meta Pixel, Google tags and analytics, so every campaign is measured from the first day.' },
      { q: 'Can you run ads for one city or area?', a: 'Yes. We can target a radius around a store or a launch city, or run campaigns across India.' },
    ],
    related: [],
  },
  {
    id: 'social', slug: 'social-media-marketing', group: 'Reach', name: 'Social & Content', short: 'social',
    desc: 'Content that sounds like you and moves with the moment — planned, shot, written and replied to, every single week.',
    items: ['Content calendars', 'Reels & shorts', 'Topical content', 'Community management', 'Copywriting'],
    intro: 'An always-on content engine: we plan the month, shoot and edit the reels, write the captions and reply to your community — so your brand shows up every week and sounds the same everywhere.',
    includes: [
      { t: 'Content calendars', d: 'A month of posts planned around your launches and the moment.' },
      { t: 'Reels & shorts', d: 'Shot, edited and captioned for Instagram and YouTube.' },
      { t: 'Topical content', d: 'Quick posts that ride what people are already talking about.' },
      { t: 'Community management', d: 'Comments and DMs answered in your brand’s voice.' },
      { t: 'Copywriting', d: 'Captions, scripts, website and ad copy.' },
      { t: 'Monthly reports', d: 'What worked, what didn’t and what we’ll change.' },
    ],
    faqs: [
      { q: 'Do you shoot the content too?', a: 'Yes. We plan, shoot and edit reels and posts, and can work with creators when you want a face for the brand.' },
      { q: 'Which platforms do you manage?', a: 'Mostly Instagram, YouTube, LinkedIn and Facebook — we’ll recommend where your audience actually is.' },
    ],
    related: [],
  },
  {
    id: 'brand', slug: 'branding-agency', group: 'Brand & activate', name: 'Brand Strategy & Identity', short: 'your brand',
    desc: 'A clear position and a look people remember, written down so everyone who touches the brand gets it right.',
    items: ['Positioning', 'Naming', 'Logo & visual identity', 'Tone of voice', 'Brand guidelines', 'Packaging'],
    intro: 'A clear position and a look people remember. We work out what you stand for, draw a logo and identity that fit it, and write it all down so every post, page and package looks like the same brand.',
    includes: [
      { t: 'Positioning', d: 'What you stand for and why people should pick you.' },
      { t: 'Naming', d: 'Names for companies, products and sub-brands.' },
      { t: 'Logo & visual identity', d: 'A custom-drawn logo, colours and type — like our own.' },
      { t: 'Tone of voice', d: 'How the brand sounds, with examples your team can copy.' },
      { t: 'Brand guidelines', d: 'One document so everyone gets the brand right.' },
      { t: 'Packaging', d: 'Labels, boxes and print that stand out on the shelf.' },
    ],
    faqs: [
      { q: 'What do we get at the end?', a: 'Logo files in every format, colours, fonts and a guidelines document — plus the templates you need to start using the brand.' },
      { q: 'Can you design our app and website in the new brand?', a: 'Yes. That’s the advantage of one team: the brand flows straight into the app, the site and the campaigns.' },
    ],
    related: ['brand24', 'pay'],
  },
  {
    id: 'campus', slug: 'college-activations', group: 'Brand & activate', name: 'College Activations', short: 'campus',
    desc: 'Youth marketing where students actually are: on campus, at fests and in their feeds. Ambassadors, stalls, stage moments and sampling.',
    items: ['Campus ambassadors', 'Fest partnerships', 'On-ground activations', 'Sampling drives', 'Student creator content'],
    intro: 'Youth marketing where students actually are: on campus, at fests and in their feeds. We’re based in Mumbai and run activations across Mumbai and other cities in India.',
    includes: [
      { t: 'Campus ambassadors', d: 'Students who represent your brand on their campus.' },
      { t: 'Fest partnerships', d: 'Stalls, stage moments and branding at college fests.' },
      { t: 'On-ground activations', d: 'Games, demos and experiences that get students involved.' },
      { t: 'Sampling drives', d: 'Put your product in students’ hands.' },
      { t: 'Student creator content', d: 'Reels and posts from students their friends actually follow.' },
      { t: 'App installs & sign-ups', d: 'On-ground drives tied to a number you can track.' },
    ],
    faqs: [
      { q: 'Where do you run college activations?', a: 'We’re based in Mumbai and run activations across Mumbai and other cities in India. Tell us which campuses you’re targeting and we’ll plan around them.' },
      { q: 'How do you measure an activation?', a: 'We agree on one number before we start — installs, sign-ups, samples or leads — and report against it.' },
    ],
    related: [],
  },
  {
    id: 'corp', slug: 'corporate-activations', group: 'Brand & activate', name: 'Corporate Activations', short: 'corporate',
    desc: 'Put your product in front of working professionals — in offices, tech parks and company events.',
    items: ['Office & tech-park activations', 'Corporate events', 'Employee engagement', 'Product sampling & demos', 'Lead capture & follow-up'],
    intro: 'Reach working professionals where they spend the day: office lobbies, tech parks and company events. We run the activation, capture the leads and follow up by SMS and email.',
    includes: [
      { t: 'Office & tech-park activations', d: 'Stalls and demos where professionals spend the day.' },
      { t: 'Corporate events', d: 'Planned and run end to end.' },
      { t: 'Employee engagement', d: 'Activities and drives for teams inside a company.' },
      { t: 'Product sampling & demos', d: 'Let people try the product on the spot.' },
      { t: 'Lead capture & follow-up', d: 'Collect details at the stall, follow up by SMS and email.' },
      { t: 'Event content', d: 'Photos and reels from the day for your social channels.' },
    ],
    faqs: [
      { q: 'Do you follow up the leads?', a: 'Yes. Leads captured on the day go straight into SMS and email follow-ups, so nobody goes cold.' },
      { q: 'Which cities do you cover?', a: 'We’re based in Mumbai. Tell us where your audience works and we’ll plan the locations with you.' },
    ],
    related: [],
  },
  {
    id: 'creators', slug: 'influencer-marketing', group: 'Brand & activate', name: 'Creators & Influence', short: 'creators',
    desc: 'The right creators for your audience, briefed well and measured properly — from one launch to a long-term programme.',
    items: ['Creator scouting', 'UGC programmes', 'Ambassador programmes', 'Creator-led launches', 'Usage rights'],
    intro: 'The right creators for your audience, briefed well and measured properly. We scout, brief and manage creators for single launches and long-term ambassador programmes.',
    includes: [
      { t: 'Creator scouting', d: 'Creators whose audience matches yours, not just big numbers.' },
      { t: 'UGC programmes', d: 'Real-looking content you can use in ads and on social.' },
      { t: 'Ambassador programmes', d: 'Creators who stay with the brand month after month.' },
      { t: 'Creator-led launches', d: 'A wave of posts timed to your launch day.' },
      { t: 'Usage rights', d: 'Clear terms for using creator content in your ads.' },
      { t: 'Reporting', d: 'Reach, clicks and results for every creator.' },
    ],
    faqs: [
      { q: 'How do you pick creators?', a: 'By audience first: who follows them, where they are and whether they engage — then by fit with your brand and budget.' },
      { q: 'Can we use the content in our ads?', a: 'Yes, when usage rights are agreed upfront. We put them into every creator brief.' },
    ],
    related: [],
  },
];

export const serviceGroups: ServiceGroup[] = ['Build', 'Host', 'Reach', 'Brand & activate'];

/** Steps shown on every service page. */
export const startSteps = [
  { t: 'Tell us what you need', d: 'WhatsApp or call either number, or send the form. A few lines is enough.' },
  { t: 'Get a plan and a quote', d: 'We come back with the scope, the timeline and the price.' },
  { t: 'We build and run it', d: 'One team does the work, with regular check-ins along the way.' },
  { t: 'Launch and look after it', d: 'We stay on for hosting, updates and the next campaign.' },
];

/* --------------------------------------------------------------------------
   Process, principles, hosting, FAQ, contact, footer
   -------------------------------------------------------------------------- */

export const launch = {
  eyebrow: 'How a launch runs with us',
  title: 'From a domain name to a packed auditorium.',
  intro: 'Five stages, one team. Join at any step — most clients start with one and stay for the rest.',
  steps: [
    { num: '01', label: 'The base', title: 'Set up the foundations', theme: 'paper',
      text: 'Domain, hosting and business email in one account that you own — configured properly from day one.',
      tags: ['Domains', 'Hosting', 'VPS', 'Email'] },
    { num: '02', label: 'The product', title: 'Build what people use', theme: 'blue',
      text: 'Android and iOS apps, websites and the admin panels behind them — designed around how your customers actually behave.',
      tags: ['Apps', 'Websites', 'Admin panels', 'SEO'] },
    { num: '03', label: 'The brand', title: 'Give it a voice', theme: 'dark',
      text: 'Positioning, identity and an always-on content engine, so every post, page and poster sounds like the same brand.',
      tags: ['Identity', 'Social', 'Content'] },
    { num: '04', label: 'The moment', title: 'Take it to people', theme: 'coral',
      text: 'Ads that find the right people, campus tours and fest partnerships, tech-park activations and creators who bring their audience with them.',
      tags: ['Ads', 'Campus', 'Corporate', 'Creators'] },
    { num: '05', label: 'The habit', title: 'Bring them back', theme: 'paper',
      text: 'SMS and email that turn a first visit into a second, third and fourth — offers, reminders and updates people open.',
      tags: ['Bulk SMS', 'Email', 'Automation'] },
  ],
} as const;

export const principles = [
  { num: '01', title: 'You brief once.',
    text: 'Strategy, tech, media and on-ground work are planned in the same room by the same people. No hand-offs, no “that’s the other agency”.' },
  { num: '02', title: 'We turn up in person.',
    text: 'Campus fests, tech-park lobbies, product demos. The work doesn’t stop at the screen, and neither do we.' },
  { num: '03', title: 'Numbers, not adjectives.',
    text: 'Sign-ups, installs, leads, sales. Every campaign is tied to one, and you always know where it stands.' },
];

export const plans = [
  { name: 'Starter hosting', desc: 'For a personal site, a portfolio or a single landing page.' },
  { name: 'Business hosting', desc: 'For growing business sites and online stores.', featured: true },
  { name: 'VPS server', desc: 'Dedicated resources for apps and high-traffic sites.' },
  { name: 'Business email', desc: 'Professional email on your own domain, for the whole team.' },
];

export const faqs = [
  { q: 'Do you build apps for both Android and iOS?',
    a: 'Yes. We build in Flutter, so one codebase runs on both — and we build the partner, captain or admin apps a platform needs alongside the customer app.' },
  { q: 'Can you handle the app or website and the marketing together?',
    a: 'Yes — that’s the point of us. The same team builds it, hosts it, and runs the ads and campaigns that send people to it, so nothing gets lost between vendors.' },
  { q: 'Do you register domains and set up business email?',
    a: 'Yes. We register or transfer your domain, set up hosting, and create email accounts on your own domain, like you@yourbrand.in.' },
  { q: 'What kind of SMS do you send?',
    a: 'Promotional campaigns, transactional alerts and OTPs. We help with sender-ID and template registration before your first send.' },
  { q: 'Where do you run college activations?',
    a: 'We’re based in Mumbai and run activations across Mumbai and other cities in India. Tell us which campuses you’re targeting and we’ll plan around them.' },
  { q: 'Which number should I contact?',
    a: 'Either one. +91 82358 49776 and +91 86992 60386 both reach the same team, on calls and on WhatsApp.' },
];

export const needs = [
  'App', 'Website', 'Software / dashboard', 'Hosting & domain', 'SMS / Email', 'Performance ads',
  'Branding', 'Social', 'College activation', 'Corporate activation', 'Creators',
];

export const footerCols = [
  { h: 'Build', links: ['app', 'web', 'tools', 'host'] },
  { h: 'Reach', links: ['msg', 'ads', 'social', 'creators'] },
  { h: 'Activate', links: ['brand', 'campus', 'corp'] },
];

export const serviceById = (id: string) => services.find((s) => s.id === id);
export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
