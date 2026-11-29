import type { ImageMetadata } from 'astro';
import imgDenimShirt from '../assets/products/ladies-denim-overshirt-front.jpg';
import imgFlannel from '../assets/products/mens-flannel-shirt-red.jpg';
import imgChino from '../assets/products/mens-chino-trousers-slate.jpg';
import imgCargo from '../assets/products/kids-cargo-olive.jpg';
import imgPuffer from '../assets/products/kids-puffer-jacket.jpg';
import imgJeans from '../assets/products/mens-tapered-jeans-front.jpg';

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  image: ImageMetadata;
  summary: string;
  overview: string;
  capabilities: string[];
  advantages: { title: string; detail: string }[];
  workflow: string[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'garment-manufacturing',
    number: '01',
    title: 'Garment Manufacturing & Merchandising',
    shortTitle: 'Garment Manufacturing',
    tagline: 'End-to-end woven, denim, and knit production with strict T&A discipline',
    image: imgDenimShirt,
    summary:
      'Full-package CMT and FOB garment manufacturing across denim, cargo trousers, shirts, knitwear, and outerwear through audited Bangladesh factories.',
    overview:
      'NF International manages complete garment manufacturing programs from tech pack breakdown to container loading. Our Dhaka merchandising desk coordinates capacity allocation across specialized woven, denim, knit, and outerwear lines—ensuring consistent stitch density, wash accuracy, and on-time vessel departure.',
    capabilities: [
      'Woven denim shirts, jackets, cargo pants, and chinos',
      'Circular knit T-shirts, polo shirts, fleece hoodies & joggers',
      'Kids’ sets, quilted puffers, and embroidered denim bottoms',
      'Flexible MOQ starting from 300 pcs per colorway for emerging brands',
    ],
    advantages: [
      {
        title: 'Direct Factory Allocation',
        detail: 'Access 18+ audited Bangladeshi production units matched precisely to your garment category and target FOB.',
      },
      {
        title: 'Dedicated Merchandiser',
        detail: 'Single point of contact providing weekly WIP photos, lab-dip approvals, and T&A milestone tracking.',
      },
      {
        title: 'Competitive FOB Costing',
        detail: 'Transparent open-costing breakdowns covering fabric, trims, wash, CM, and export packing.',
      },
    ],
    workflow: [
      'Tech pack & BOM review with 48-hour preliminary FOB quote',
      'Proto & fit sample development in 7–10 working days',
      'PP (Pre-Production) meeting & size-set approval before bulk cut',
      'Inline sewing/wash audits and final AQL 2.5 pre-shipment sign-off',
    ],
    faqs: [
      {
        q: 'What is your minimum order quantity (MOQ) for garment manufacturing?',
        a: 'Our flexible MOQ starts at 300 pieces per style/colorway for woven and knit programs, scaling seamlessly to 50,000+ pieces for seasonal retail orders.',
      },
      {
        q: 'What is your typical bulk production lead time?',
        a: 'Standard bulk lead time is 35–45 days after PP sample and fabric approval for woven/denim items, and 30–40 days for knitwear.',
      },
      {
        q: 'Do you support private-label branding and custom trims?',
        a: 'Yes. We source custom woven neck labels, care tags, hangtags, branded metal shanks, zippers, and polybag/carton markings.',
      },
    ],
  },
  {
    slug: 'fabric-trim-sourcing',
    number: '02',
    title: 'Fabric & Trim Sourcing',
    shortTitle: 'Fabric & Trim Sourcing',
    tagline: 'Direct mill procurement for denim, twill, flannel, fleece & certified trims',
    image: imgFlannel,
    summary:
      'Strategic sourcing of OEKO-TEX certified woven, denim, and knit fabrics alongside YKK-grade zippers, buttons, and eco-packaging.',
    overview:
      'Great garments begin with the right fabric hand-feel and shrinkage stability. NF International maintains direct relationships with premier Bangladeshi spinning, weaving, and dyeing mills—securing competitive yardage rates, faster lab-dip turnarounds, and verified GSM consistency.',
    capabilities: [
      '6 oz – 14.5 oz rigid & stretch cotton denim',
      'Brushed cotton flannel, yarn-dyed checks, and poplin shirting',
      'Heavyweight cotton-poly twill & ripstop for cargo trousers',
      '260–340 GSM French terry, fleece, and combed jersey knits',
    ],
    advantages: [
      {
        title: 'Verified Mill Testing',
        detail: 'Every fabric lot is checked for GSM, colorfastness, pilling, and shrinkage before bulk cutting.',
      },
      {
        title: 'Fast Lab-Dip Turnaround',
        detail: 'Pantone-matched lab dips and strike-offs delivered within 5–7 days for buyer sign-off.',
      },
      {
        title: 'Compliant Trim Library',
        detail: 'Nickel-free snaps, YKK/SBS zippers, recycled hangtags, and OEKO-TEX certified sewing threads.',
      },
    ],
    workflow: [
      'Buyer fabric brief (composition, GSM, weave, target price)',
      'Mill swatch & hanger dispatch with MOQ and lead-time options',
      'Pantone lab-dip & print strike-off approval',
      'Bulk fabric 4-point inspection upon warehouse arrival',
    ],
    faqs: [
      {
        q: 'Can you match a physical fabric swatch we courier to Dhaka?',
        a: 'Yes. Send us your reference swatch and our textile engineers will analyze yarn count, weave, and finish to source an exact or improved match.',
      },
      {
        q: 'Are your fabrics OEKO-TEX or organic certified?',
        a: 'We source from OEKO-TEX Standard 100, GOTS, and BCI-certified partner mills on request, with full transaction certificates.',
      },
    ],
  },
  {
    slug: 'design-development',
    number: '03',
    title: 'Product Design & Tech Pack Development',
    shortTitle: 'Design & Tech Packs',
    tagline: 'Turning moodboards and sketches into factory-ready technical specifications',
    image: imgChino,
    summary:
      'Pattern grading, CAD marker optimization, spec sheets, and wash-recipe engineering for international apparel brands.',
    overview:
      'Whether you arrive with a complete CAD tech pack or only reference photos, our pattern masters and technical designers translate your vision into production-ready specifications—minimizing fit revisions and fabric wastage.',
    capabilities: [
      '2D/3D CAD pattern making and multi-size grading (XS–5XL / Kids 2Y–14Y)',
      'Complete Bill of Materials (BOM) & construction callouts',
      'Denim enzyme, stone, acid, and laser wash recipe development',
      'Screen print, puff print, and embroidery artwork separation',
    ],
    advantages: [
      {
        title: 'Zero-Guesswork Patterns',
        detail: 'Accurate POM (Point of Measurement) tolerances keep every size curve consistent across batches.',
      },
      {
        title: 'Marker Efficiency',
        detail: 'CAD nesting reduces fabric consumption by 3–6%, directly lowering your unit FOB cost.',
      },
      {
        title: 'Trend-Aligned Wash Lab',
        detail: 'Access modern sustainable washing techniques including ozone and e-flow finishes.',
      },
    ],
    workflow: [
      'Concept / reference garment intake & measurement chart creation',
      'CAD pattern drafting and sample consumption calculation',
      'First proto review with fit & construction feedback',
      'Final graded spec sheet locked for bulk production',
    ],
    faqs: [
      {
        q: 'Do I need a complete tech pack before contacting NF International?',
        a: 'No. Reference photos, sketches, or physical samples are enough—our technical team can build the full spec sheet and BOM for you.',
      },
      {
        q: 'Can you grade patterns for both EU and US sizing standards?',
        a: 'Yes, we regularly grade for US, UK/EU, Australian, and Middle Eastern retail size charts.',
      },
    ],
  },
  {
    slug: 'quality-inspection',
    number: '04',
    title: 'Quality Assurance & AQL Inspection',
    shortTitle: 'Quality & AQL Inspection',
    tagline: 'Independent 4-stage quality control protecting your brand reputation',
    image: imgCargo,
    summary:
      'Rigorous fabric 4-point checks, inline sewing audits, wash-house inspections, and final AQL 2.5 / 1.5 pre-shipment certification.',
    overview:
      'Quality cannot be inspected in at the end—it is built at every stage. NF International deploys dedicated QA engineers to partner factory floors from fabric receiving to carton sealing, issuing photo-documented inspection reports to buyers.',
    capabilities: [
      'Fabric 4-Point System inspection & shade-band grouping',
      'Cut-panel check & inline sewing defect tracking (10% / 50% / 80% stages)',
      'Metal detection & needle-policy compliance (essential for kids’ wear)',
      'Final random AQL 2.5 (Major) / 4.0 (Minor) pre-shipment audit',
    ],
    advantages: [
      {
        title: 'Photo-Verified Reports',
        detail: 'Receive detailed measurement logs and defect summaries via email and WhatsApp before shipment release.',
      },
      {
        title: 'Kids’ Wear Safety Focus',
        detail: 'Pull-test verification on snaps/buttons, drawstring safety checks, and broken-needle logs.',
      },
      {
        title: 'Zero Surprise Deliveries',
        detail: 'Shipments are only cleared for container loading once your QA tolerances are 100% met.',
      },
    ],
    workflow: [
      'Incoming fabric & trim lab-test and 4-point check',
      'First-output sewing line audit to catch construction issues early',
      'Mid-production inline measurement & wash-shrinkage verification',
      'Final AQL 2.5 inspection & carton drop-test sign-off',
    ],
    faqs: [
      {
        q: 'Can we also appoint a third-party agency like SGS or Intertek?',
        a: 'Absolutely. We welcome buyer-nominated third-party inspections alongside our own internal QA team.',
      },
      {
        q: 'What AQL level do you follow by default?',
        a: 'We follow AQL 2.5 for Major defects and AQL 4.0 for Minor defects (or tighter AQL 1.5 if specified by the buyer).',
      },
    ],
  },
  {
    slug: 'sampling-prototyping',
    number: '05',
    title: 'Sampling & Prototyping',
    shortTitle: 'Sampling & Prototyping',
    tagline: 'Rapid 7–10 day proto, fit, wash, and salesman sample execution',
    image: imgPuffer,
    summary:
      'Fast-track sample room dedicated to proto, fit, pre-production (PP), and photoshoot salesman samples couriered worldwide.',
    overview:
      'Speed to market wins retail seasons. Our dedicated sample room in Dhaka prioritizes buyer development—producing accurate proto and salesman samples with real trims and washes so your merchandising team can sign off with confidence.',
    capabilities: [
      'Proto samples for silhouette & construction validation',
      'Fit & size-set samples across full grading curves',
      'Salesman samples (SMS) for buyer trade shows & e-commerce shoots',
      'Pre-production (PP) & TOP (Top of Production) sealed samples',
    ],
    advantages: [
      {
        title: '7–10 Day Turnaround',
        detail: 'Rapid sample room execution keeps your seasonal development calendar ahead of schedule.',
      },
      {
        title: 'DHL / FedEx Courier Dispatch',
        detail: 'Door-to-door express tracking from Dhaka directly to your design studio.',
      },
      {
        title: 'Exact Wash & Print Matching',
        detail: 'Samples undergo actual bulk-equivalent wash and print curing for true-to-production preview.',
      },
    ],
    workflow: [
      'Sample request & spec confirmation',
      'Pattern cutting & sample sewing in 4–6 days',
      'Washing, finishing & internal measurement check',
      'Express international courier dispatch with tracking',
    ],
    faqs: [
      {
        q: 'How much do samples cost and are sample fees refundable?',
        a: 'Proto/SMS sample charges are typically 2x–3x FOB plus courier cost, and are 100% credited back upon bulk order confirmation.',
      },
    ],
  },
  {
    slug: 'logistics-export',
    number: '06',
    title: 'Global Logistics & Export Documentation',
    shortTitle: 'Global Export & Logistics',
    tagline: 'Seamless FOB Chattogram & Air Freight DAC shipping with compliant paperwork',
    image: imgJeans,
    summary:
      'Complete export documentation, L/C & TT coordination, customs clearance, and sea/air freight consolidation worldwide.',
    overview:
      'International apparel sourcing requires airtight documentation. NF International’s export desk handles commercial invoices, packing lists, Certificates of Origin (GSP/REX/SAFTA), and freight booking—ensuring smooth customs clearance in the EU, UK, USA, Canada, and Middle East.',
    capabilities: [
      'FOB Chattogram Sea Port & Air Freight via Dhaka (DAC)',
      'L/C at sight, TT, and flexible payment terms for verified buyers',
      'GSP / REX / Certificate of Origin for duty-free or preferential tariffs',
      'Retail-ready barcode stickering, hanger-pack, or flat-pack cartons',
    ],
    advantages: [
      {
        title: 'Duty-Optimization Paperwork',
        detail: 'Accurate HS codes and Bangladesh origin certificates help EU, UK, and Canadian buyers maximize tariff benefits.',
      },
      {
        title: 'Container Consolidation',
        detail: 'Combine multiple product categories (e.g. ladies’ denim + kids’ sets) into one LCL or FCL shipment.',
      },
      {
        title: 'Real-Time Vessel Tracking',
        detail: 'Proactive updates from factory ex-date through port gate-in and Bill of Lading release.',
      },
    ],
    workflow: [
      'Booking confirmation & buyer packing instruction check',
      'Carton assortment, barcode labeling & gross/net weight log',
      'Customs clearance & Bill of Lading / Air Waybill issuance',
      'Courier/digital dispatch of original export documents',
    ],
    faqs: [
      {
        q: 'What Incoterms do you ship under?',
        a: 'We primarily quote FOB Chattogram (sea) or FOB Dhaka Airport (air), and can also arrange CIF/CNF to your destination port.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept Irrevocable L/C at Sight and Telegraphic Transfer (TT) bank wire.',
      },
    ],
  },
];
