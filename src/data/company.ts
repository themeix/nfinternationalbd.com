export const COMPANY = {
  name: 'NF International',
  legalName: 'NF International',
  tagline: 'Your Trusted Garment Manufacturing & Buying Partner',
  slogan: 'Fashion for a Better Tomorrow',
  commitment: 'Your Success is Our Commitment',
  pillars: ['Quality', 'On-Time Delivery', 'Competitive Price'],
  aboutSummary:
    'NF International is a well-established garment manufacturer and textile buying house in Bangladesh, dedicated to providing high-quality apparel with excellent workmanship and competitive pricing. With years of hands-on experience in the RMG industry, we connect international fashion brands, wholesalers, and retailers with reliable, compliant production and end-to-end merchandising.',
  address: '226/1, Uttar Khan, Uttara, Dhaka – 1230, Bangladesh',
  shortAddress: 'Uttara, Dhaka – 1230, Bangladesh',
  email: 'nrfi72@gmail.com',
  phones: [
    { display: '+880 1978-553928', raw: '8801978553928' },
    { display: '+880 1799-553928', raw: '8801799553928' },
  ],
  whatsappPrimary: 'https://wa.me/8801978553928',
  whatsappSecondary: 'https://wa.me/8801799553928',
  workingHours: 'Sat – Thu: 9:00 AM – 6:30 PM (BST)',
  portOfLoading: 'Chattogram Sea Port / Hazrat Shahjalal Int’l Airport (DAC)',
  whyChooseUs: [
    {
      title: 'High Quality Products',
      description:
        'Strict inline and final AQL 2.5 inspections ensure export-grade stitching, wash consistency, and fabric durability.',
    },
    {
      title: 'Reliable Partner',
      description:
        'Transparent merchandising updates from lab-dip approval to vessel departure, backed by audited Bangladesh factories.',
    },
    {
      title: 'On-Time Delivery',
      description:
        'Disciplined T&A (Time & Action) calendar management keeps every seasonal drop on schedule.',
    },
    {
      title: 'Competitive Price',
      description:
        'Direct mill sourcing and vertical factory partnerships deliver sharp FOB pricing without compromising workmanship.',
    },
    {
      title: 'Flexible MOQ',
      description:
        'Accommodating both emerging boutique labels and high-volume international retail programs.',
    },
  ],
  stats: [
    { value: '12+', label: 'Years of RMG Experience' },
    { value: '250K+', label: 'Monthly Garment Capacity' },
    { value: '18+', label: 'Audited Partner Factories' },
    { value: '22+', label: 'Global Export Markets' },
  ],
  processSteps: [
    {
      step: '01',
      title: 'Tech Pack & Sampling',
      description:
        'We review your tech packs, artwork, and target FOB, then develop proto, fit, and salesman samples within 7–10 days.',
    },
    {
      step: '02',
      title: 'Fabric & Trim Sourcing',
      description:
        'Direct procurement from certified denim, twill, fleece, and knit mills in Bangladesh with lab-dip and shrinkage testing.',
    },
    {
      step: '03',
      title: 'Production & Inline QC',
      description:
        'Dedicated merchandisers and QA inspectors monitor cutting, sewing, washing, and finishing on the factory floor daily.',
    },
    {
      step: '04',
      title: 'Final AQL & Global Export',
      description:
        'Pre-shipment AQL 2.5 inspection, buyer-compliant packing, and seamless FOB/CIF documentation from Chattogram or Dhaka.',
    },
  ],
  certifications: [
    { code: 'AQL 2.5', name: 'Export Quality Standard' },
    { code: 'OEKO-TEX®', name: 'Standard 100 Mill Network' },
    { code: 'BSCI / SEDEX', name: 'Ethical Compliance Partners' },
    { code: 'WRAP / RSC', name: 'Factory Safety & Fire Compliance' },
  ],
  testimonials: [
    {
      quote:
        'NF International consistently hits our wash standards and delivery windows on denim overshirts and cargo programs. Their merchandising team communicates like an extension of our own office.',
      author: 'Marcus Lindqvist',
      role: 'Head of Apparel Sourcing, Nordik Retail Group (Sweden)',
    },
    {
      quote:
        'Their flexible MOQ allowed us to test three new kids’ fleece and outerwear styles without overcommitting inventory. Quality out of Dhaka was spotless.',
      author: 'Claire Beaumont',
      role: 'Buyer & Product Developer, Atelier Enfance (France)',
    },
    {
      quote:
        'From fabric lab-dips to final AQL reports, NF International gave us complete visibility and sharper FOB pricing than our previous agents.',
      author: 'Tariq Al-Mansoor',
      role: 'Procurement Director, Gulf Apparel Trading (UAE)',
    },
  ],
};

export interface TeamMember {
  name: string;
  role: string;
  department: string;
  bio: string;
  experience: string;
  initials: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Nurul Islam',
    role: 'Managing Director & Founder',
    department: 'Executive Leadership',
    bio: 'Leads international buyer partnerships, factory alliances, and strategic sourcing across Europe, North America, and the Middle East.',
    experience: '15+ Years in RMG',
    initials: 'NI',
  },
  {
    name: 'Farhana Yasmin',
    role: 'Head of Merchandising',
    department: 'Merchandising & Costing',
    bio: 'Oversees buyer costing, T&A calendar execution, and sample approvals for woven denim, shirts, and knitwear programs.',
    experience: '11+ Years in RMG',
    initials: 'FY',
  },
  {
    name: 'Kamrul Hasan',
    role: 'Quality Assurance Manager',
    department: 'QA & Compliance',
    bio: 'Heads inline and final AQL 2.5 inspections, wash-fastness audits, and social compliance verification across partner units.',
    experience: '12+ Years in QA',
    initials: 'KH',
  },
  {
    name: 'Tanvir Ahmed',
    role: 'Fabric & Trim Sourcing Lead',
    department: 'Mill & Trim Procurement',
    bio: 'Sources OEKO-TEX certified denim, brushed flannel, fleece, and custom hardware directly from leading Bangladeshi and regional mills.',
    experience: '9+ Years in Sourcing',
    initials: 'TA',
  },
  {
    name: 'Sadia Rahman',
    role: 'Senior Denim & Outerwear Merchandiser',
    department: 'Woven & Denim Division',
    bio: 'Specializes in enzyme/stone washes, ladies’ denim shirts, men’s tapered jeans, and kids’ quilted outerwear.',
    experience: '8+ Years in Denim',
    initials: 'SR',
  },
  {
    name: 'Rafiqul Chowdhury',
    role: 'Export & Logistics Coordinator',
    department: 'Shipping & Documentation',
    bio: 'Manages L/C, TT, GSP/CO certificates, customs clearance, and sea/air freight schedules via Chattogram and Dhaka.',
    experience: '10+ Years in Export',
    initials: 'RC',
  },
];
