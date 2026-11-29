import type { ImageMetadata } from 'astro';

import ladiesDenimFront from '../assets/products/ladies-denim-overshirt-front.jpg';
import ladiesDenimBack from '../assets/products/ladies-denim-overshirt-back.jpg';
import ladiesIndigoShirt from '../assets/products/ladies-indigo-denim-shirt.jpg';
import ladiesIndigoShirt2 from '../assets/products/ladies-indigo-denim-shirt-2.jpg';
import ladiesDenimJacket from '../assets/products/ladies-denim-jacket.jpg';
import ladiesCamoDress from '../assets/products/ladies-camo-dress.jpg';
import ladiesPeachBlouse from '../assets/products/ladies-peach-blouse.jpg';
import ladiesCamoShirt from '../assets/products/ladies-camo-shirt.jpg';

import mensFlannelRed from '../assets/products/mens-flannel-shirt-red.jpg';
import mensFlannelOlive from '../assets/products/mens-flannel-shirt-olive.jpg';
import mensJeansFront from '../assets/products/mens-tapered-jeans-front.jpg';
import mensJeansDetail from '../assets/products/mens-tapered-jeans-detail.jpg';
import mensChinoSlate from '../assets/products/mens-chino-trousers-slate.jpg';
import mensChinoLineup from '../assets/products/mens-chino-trousers-lineup.jpg';

import kidsCargoOlive from '../assets/products/kids-cargo-olive.jpg';
import kidsPufferJacket from '../assets/products/kids-puffer-jacket.jpg';
import kidsFleeceTracksuit from '../assets/products/kids-fleece-tracksuit.jpg';
import kidsDaisyCoord from '../assets/products/kids-daisy-coord.jpg';
import kidsKnitPantsRed from '../assets/products/kids-knit-pants-red.jpg';
import kidsGraphicTees from '../assets/products/kids-graphic-tees.jpg';
import kidsRibbedDenim from '../assets/products/kids-ribbed-denim.jpg';

export type ProductCategory = "Ladies' Wear" | "Men's Wear" | "Kids' Wear";

export interface PriceTier {
  qty: string;
  price: string;
}

export interface ProductItem {
  slug: string;
  sku: string;
  name: string;
  category: ProductCategory;
  subCategory: string;
  images: { src: ImageMetadata; alt: string }[];
  fobRange: string;
  priceTiers: PriceTier[];
  moq: string;
  sampleLeadTime: string;
  bulkLeadTime: string;
  fabricSpec: string;
  gsm: string;
  sizeRange: string;
  washOptions: string;
  summary: string;
  description: string;
  challenges: string;
  solution: string;
  highlights: string[];
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'ladies-lightwash-denim-overshirt',
    sku: 'NFI-LD-101',
    name: 'Ladies’ Light-Wash Denim Overshirt',
    category: "Ladies' Wear",
    subCategory: 'Shirts & Tops',
    images: [
      { src: ladiesDenimFront, alt: 'Ladies light-wash denim overshirt front view with twin chest pockets' },
      { src: ladiesDenimBack, alt: 'Ladies light-wash denim overshirt back yoke and box pleat view' },
      { src: ladiesIndigoShirt, alt: 'Ladies medium-indigo denim button-down shirt variant' },
    ],
    fobRange: '$5.80 – $7.90 / pc',
    priceTiers: [
      { qty: '300 – 999 pcs', price: '$7.90 FOB' },
      { qty: '1,000 – 4,999 pcs', price: '$6.60 FOB' },
      { qty: '5,000+ pcs', price: '$5.80 FOB' },
    ],
    moq: '300 pcs / colorway',
    sampleLeadTime: '7 – 10 Days',
    bulkLeadTime: '35 – 42 Days',
    fabricSpec: '100% Combed Cotton Chambray / 8.5 oz Denim',
    gsm: '240 – 285 GSM',
    sizeRange: 'XS – XXL (EU / US Grading)',
    washOptions: 'Enzyme Stone Wash, Ice Acid Wash, Vintage Tint',
    summary:
      'Relaxed-fit curved-hem denim overshirt featuring twin utility chest pockets, box-pleat back yoke, and contrast double-needle topstitching.',
    description:
      'Designed for contemporary European and North American retail lines, this ladies’ denim overshirt balances structured workwear durability with a soft, drape-ready enzyme wash. Produced in our Dhaka woven partner units with custom metal snap or horn buttons.',
    challenges:
      'Light-wash denim shirts often suffer from inconsistent shade bands across batches and seam puckering around curved hems.',
    solution:
      'We implement strict shade-band grouping prior to cutting and use controlled enzyme-silicone washing with tension-calibrated double-needle folder machines.',
    highlights: [
      'Double-needle felled seams & reinforced bar-tacks',
      'Custom private-label neck & care labels included',
      'Available in Light Ice, Mid Indigo, and Acid Wash',
      'AQL 2.5 final pre-shipment inspection',
    ],
  },
  {
    slug: 'ladies-indigo-denim-workshirt',
    sku: 'NFI-LD-104',
    name: 'Ladies’ Classic Indigo Denim Shirt',
    category: "Ladies' Wear",
    subCategory: 'Jeans & Denim Wear',
    images: [
      { src: ladiesIndigoShirt, alt: 'Ladies deep indigo denim shirt with buttoned flap pockets' },
      { src: ladiesIndigoShirt2, alt: 'Ladies indigo denim shirt close-up wash and stitching detail' },
      { src: ladiesDenimFront, alt: 'Light-wash denim overshirt colorway comparison' },
    ],
    fobRange: '$5.40 – $7.40 / pc',
    priceTiers: [
      { qty: '300 – 999 pcs', price: '$7.40 FOB' },
      { qty: '1,000 – 4,999 pcs', price: '$6.20 FOB' },
      { qty: '5,000+ pcs', price: '$5.40 FOB' },
    ],
    moq: '300 pcs / colorway',
    sampleLeadTime: '7 – 10 Days',
    bulkLeadTime: '35 – 40 Days',
    fabricSpec: '100% Cotton 7.5 oz Ring-Spun Denim',
    gsm: '215 – 250 GSM',
    sizeRange: 'S – XXL',
    washOptions: 'Deep Indigo Rinse, Whisker & Sandblast Look',
    summary:
      'Tailored button-down indigo denim shirt with roll-tab sleeves, twin buttoned flap pockets, and contrast tobacco topstitching.',
    description:
      'A year-round core staple for fashion retailers. Constructed from 7.5 oz ring-spun denim that softens after enzyme rinsing while retaining crisp collar and placket structure.',
    challenges:
      'Maintaining rich indigo saturation without crocking (color rub-off) on light undergarments.',
    solution:
      'Our partner wash-houses apply a certified anti-crocking fixing agent and test every lot to ISO 105-X12 dry/wet rubbing standards.',
    highlights: [
      'Roll-up sleeve button tabs for multi-season styling',
      'Colorfastness tested to export retail standards',
      'Flexible MOQ with full size-ratio customization',
    ],
  },
  {
    slug: 'ladies-graphic-denim-trucker-jacket',
    sku: 'NFI-LD-109',
    name: 'Ladies’ Indigo Denim Trucker Jacket',
    category: "Ladies' Wear",
    subCategory: 'Jackets & Outerwear',
    images: [
      { src: ladiesDenimJacket, alt: 'Indigo denim trucker jacket with metal shank buttons and chest pockets' },
      { src: ladiesIndigoShirt, alt: 'Matching indigo denim shirting fabric reference' },
    ],
    fobRange: '$8.50 – $11.80 / pc',
    priceTiers: [
      { qty: '300 – 999 pcs', price: '$11.80 FOB' },
      { qty: '1,000 – 4,999 pcs', price: '$9.90 FOB' },
      { qty: '5,000+ pcs', price: '$8.50 FOB' },
    ],
    moq: '300 pcs / style',
    sampleLeadTime: '10 – 12 Days',
    bulkLeadTime: '40 – 45 Days',
    fabricSpec: '98% Cotton / 2% Elastane 11.5 oz Stretch Denim',
    gsm: '340 – 380 GSM',
    sizeRange: 'XS – XL',
    washOptions: 'Dark Indigo Enzyme, Vintage Whiskering, Custom Graphic Print',
    summary:
      'Heavyweight stretch denim trucker jacket with custom metal shank buttons, angled chest pockets, and optional pigment/plastisol graphic prints.',
    description:
      'Built for youth-streetwear and contemporary casual collections, this 11.5 oz denim jacket combines durable outerwear construction with custom print or embroidery placement.',
    challenges:
      'Achieving crisp graphic print adhesion over heavy denim twill seams without cracking after stone washing.',
    solution:
      'We print semi-finished panels prior to final enzyme rinse using high-elasticity plastisol cured at 160°C.',
    highlights: [
      '11.5 oz comfort-stretch or 100% rigid cotton options',
      'Nickel-free branded metal shank hardware',
      'Custom graphic screen-print or embroidery available',
    ],
  },
  {
    slug: 'ladies-casual-blouses-dresses',
    sku: 'NFI-LD-115',
    name: 'Ladies’ Casual Blouses & Woven Dresses',
    category: "Ladies' Wear",
    subCategory: 'Dresses & Shorts',
    images: [
      { src: ladiesPeachBlouse, alt: 'Ladies peach woven ruffle-sleeve button-front blouse' },
      { src: ladiesCamoDress, alt: 'Ladies smocked-waist camo woven dress' },
      { src: ladiesCamoShirt, alt: 'Ladies woven camouflage button-up shirt' },
    ],
    fobRange: '$4.20 – $6.80 / pc',
    priceTiers: [
      { qty: '300 – 999 pcs', price: '$6.80 FOB' },
      { qty: '1,000 – 4,999 pcs', price: '$5.20 FOB' },
      { qty: '5,000+ pcs', price: '$4.20 FOB' },
    ],
    moq: '300 pcs / colorway',
    sampleLeadTime: '7 – 10 Days',
    bulkLeadTime: '30 – 38 Days',
    fabricSpec: '100% Cotton Poplin / Viscose / Cotton Twill',
    gsm: '125 – 180 GSM',
    sizeRange: 'XS – XXL',
    washOptions: 'Garment Silicone Softener Wash, Reactive Print',
    summary:
      'Lightweight spring/summer woven blouses, smocked-waist dresses, and utility shirts engineered for breathable comfort and clean shirring.',
    description:
      'Covering everything from ruffle-sleeve poplin tops to smocked-waist casual dresses, our ladies’ woven division delivers high-margin seasonal styles with fast Pantone dye turnaround.',
    challenges:
      'Maintaining uniform elastic smocking tension and delicate ruffle gather ratios across large production runs.',
    solution:
      'Dedicated multi-needle smocking machines calibrated daily with pre-shrunk poplin and viscose fabrics.',
    highlights: [
      'Lightweight breathable 125–180 GSM woven fabrics',
      'Custom Pantone dyeing & all-over rotary printing',
      'Pearl, resin, or horn button trim options',
    ],
  },
  {
    slug: 'mens-brushed-flannel-plaid-shirt',
    sku: 'NFI-MN-201',
    name: 'Men’s Brushed Flannel Plaid Shirt',
    category: "Men's Wear",
    subCategory: 'Shirts & Tops',
    images: [
      { src: mensFlannelRed, alt: 'Men’s red and navy yarn-dyed brushed flannel plaid shirt' },
      { src: mensFlannelOlive, alt: 'Men’s olive, cream and crimson yarn-dyed flannel shirt' },
    ],
    fobRange: '$5.50 – $7.60 / pc',
    priceTiers: [
      { qty: '300 – 999 pcs', price: '$7.60 FOB' },
      { qty: '1,000 – 4,999 pcs', price: '$6.40 FOB' },
      { qty: '5,000+ pcs', price: '$5.50 FOB' },
    ],
    moq: '300 pcs / plaid colorway',
    sampleLeadTime: '7 – 10 Days',
    bulkLeadTime: '35 – 45 Days',
    fabricSpec: '100% Cotton Yarn-Dyed Double-Brushed Flannel',
    gsm: '185 – 220 GSM',
    sizeRange: 'S – 3XL (US / EU Fit)',
    washOptions: 'Softener Rinse + Anti-Pilling Finish',
    summary:
      'Autumn/Winter yarn-dyed brushed cotton flannel shirt with matched-plaid twin flap pockets, interlined collar, and locker loop.',
    description:
      'A high-volume export favorite for North American and European menswear brands. Woven from yarn-dyed combed cotton and brushed on both sides for a warm, lofty hand-feel.',
    challenges:
      'Misaligned plaid lines across front plackets and chest pockets degrade perceived retail value.',
    solution:
      'Our cutting rooms use pin-table plaid matching on plackets, pockets, and yokes with 100% panel inspection.',
    highlights: [
      'Precision plaid-matched pockets & front placket',
      'Double-brushed 185–220 GSM soft hand-feel',
      'Custom yarn-dyed check patterns developed from CAD',
    ],
  },
  {
    slug: 'mens-tapered-stretch-denim-jeans',
    sku: 'NFI-MN-205',
    name: 'Men’s Tapered Stretch Denim Jeans',
    category: "Men's Wear",
    subCategory: 'Jeans & Denim Wear',
    images: [
      { src: mensJeansFront, alt: 'Men’s tapered stonewash denim jeans front view' },
      { src: mensJeansDetail, alt: 'Men’s tapered denim jeans hardware and wash detail' },
    ],
    fobRange: '$7.20 – $9.80 / pc',
    priceTiers: [
      { qty: '300 – 999 pcs', price: '$9.80 FOB' },
      { qty: '1,000 – 4,999 pcs', price: '$8.30 FOB' },
      { qty: '5,000+ pcs', price: '$7.20 FOB' },
    ],
    moq: '300 pcs / wash',
    sampleLeadTime: '10 Days',
    bulkLeadTime: '40 – 45 Days',
    fabricSpec: '98% Cotton / 2% Elastane 12 oz Stretch Denim',
    gsm: '360 – 400 GSM',
    sizeRange: 'Waist 28 – 40 (Inseam 30 / 32 / 34)',
    washOptions: 'Enzyme Stone Wash, Laser Whiskers, Vintage Mid-Blue',
    summary:
      'Modern tapered-fit 5-pocket men’s denim jeans featuring reinforced copper rivets, YKK brass zip fly, and authentic enzyme stone wash.',
    description:
      'Engineered in Bangladesh’s premier denim belt, these 5-pocket tapered jeans deliver high recovery stretch, durable chain-stitched hems, and customizable leather/jacron back patches.',
    challenges:
      'Controlling post-wash shrinkage and torque (leg twisting) on stretch denim.',
    solution:
      'We source sanforized, skew-controlled mill denim and validate shrinkage tolerances on every wash batch.',
    highlights: [
      'YKK brass zipper & custom embossed metal rivets',
      'Chain-stitched waistband & heavy-duty pocket bags',
      'Available in Tapered, Slim, Straight, and Relaxed fits',
    ],
  },
  {
    slug: 'mens-performance-chino-trousers',
    sku: 'NFI-MN-210',
    name: 'Men’s Performance Chino & Golf Trousers',
    category: "Men's Wear",
    subCategory: 'Cargo Pants & Trousers',
    images: [
      { src: mensChinoSlate, alt: 'Men’s slate grey performance stretch chino trousers' },
      { src: mensChinoLineup, alt: 'Assorted colorways of men’s tailored trousers and shirts' },
    ],
    fobRange: '$6.40 – $8.90 / pc',
    priceTiers: [
      { qty: '300 – 999 pcs', price: '$8.90 FOB' },
      { qty: '1,000 – 4,999 pcs', price: '$7.50 FOB' },
      { qty: '5,000+ pcs', price: '$6.40 FOB' },
    ],
    moq: '300 pcs / color',
    sampleLeadTime: '7 – 10 Days',
    bulkLeadTime: '35 – 42 Days',
    fabricSpec: '97% Cotton / 3% Spandex Twill or Poly-Spandex 4-Way Stretch',
    gsm: '220 – 260 GSM',
    sizeRange: 'Waist 28 – 42',
    washOptions: 'Clean Silicone Rinse, Wrinkle-Free Finish',
    summary:
      'Tailored flat-front chino & golf trousers with moisture-wicking 4-way stretch fabric, branded inner gripper waistband, and clean welt pockets.',
    description:
      'Ideal for smart-casual, corporate, and active-lifestyle brands. Features a clean-finished interior waistband with optional silicone shirt-gripper tape and bar-tacked stress points.',
    challenges:
      'Ensuring crisp crease retention and zero bagging at the knees after extended wear.',
    solution:
      'High-recovery spandex twill blended with heat-set finishing delivers lasting shape retention.',
    highlights: [
      'Custom jacquard / gripper inner waistband',
      'Clean-finished French fly & hidden coin pocket',
      'Multiple neutral & seasonal Pantone shades',
    ],
  },
  {
    slug: 'kids-olive-twill-cargo-trousers',
    sku: 'NFI-KD-301',
    name: 'Kids’ Utility Twill Cargo Trousers',
    category: "Kids' Wear",
    subCategory: 'Cargo Pants & Trousers',
    images: [
      { src: kidsCargoOlive, alt: 'Kids olive twill cargo pants with bellowed pockets and drawcord waist' },
      { src: kidsRibbedDenim, alt: 'Kids ribbed-waist stretch denim joggers' },
    ],
    fobRange: '$4.10 – $5.60 / pc',
    priceTiers: [
      { qty: '500 – 1,499 pcs', price: '$5.60 FOB' },
      { qty: '1,500 – 4,999 pcs', price: '$4.80 FOB' },
      { qty: '5,000+ pcs', price: '$4.10 FOB' },
    ],
    moq: '500 pcs / color',
    sampleLeadTime: '7 – 10 Days',
    bulkLeadTime: '30 – 40 Days',
    fabricSpec: '98% Cotton / 2% Elastane Peached Twill',
    gsm: '240 – 265 GSM',
    sizeRange: '2Y – 14Y',
    washOptions: 'Enzyme Bio-Wash for Soft Hand-Feel',
    summary:
      'Durable kids’ cargo trousers with elasticated drawcord waist, bellowed snap-flap cargo pockets, and double-stitched knee reinforcement.',
    description:
      'Built to withstand active kids’ wear while meeting strict EU/US children’s garment safety standards (nickel-free snaps, metal-detected, safe cord lengths).',
    challenges:
      'Kids’ cargo pants require high tear strength at pocket corners and strict compliance on metal snaps and drawstrings.',
    solution:
      'Every unit passes pull-testing, needle/metal detection, and reinforced bar-tacking at all pocket corners.',
    highlights: [
      'CPSIA & EN-14682 child-safety compliant trims',
      'Soft peached enzyme-washed cotton twill',
      'Available in Olive, Khaki, Charcoal & Navy',
    ],
  },
  {
    slug: 'kids-quilted-sherpa-puffer-jacket',
    sku: 'NFI-KD-304',
    name: 'Kids’ Quilted Sherpa-Lined Puffer Jacket',
    category: "Kids' Wear",
    subCategory: 'Jackets & Outerwear',
    images: [
      { src: kidsPufferJacket, alt: 'Kids grey quilted hooded puffer jacket with white sherpa fleece lining' },
    ],
    fobRange: '$7.80 – $10.50 / pc',
    priceTiers: [
      { qty: '300 – 999 pcs', price: '$10.50 FOB' },
      { qty: '1,000 – 4,999 pcs', price: '$8.90 FOB' },
      { qty: '5,000+ pcs', price: '$7.80 FOB' },
    ],
    moq: '300 pcs / color',
    sampleLeadTime: '10 – 12 Days',
    bulkLeadTime: '40 – 50 Days',
    fabricSpec: '100% Nylon/Polyester Water-Repellent Shell + Sherpa Fleece Lining',
    gsm: '220 GSM Polyfill Insulation',
    sizeRange: '2Y – 12Y',
    washOptions: 'DWR Water-Repellent Shell Coating',
    summary:
      'Lightweight winter puffer jacket with horizontal baffle quilting, cozy sherpa-fleece hood & body lining, and full-zip storm placket.',
    description:
      'A high-demand winter outerwear program for European and North American kids’ retailers. Combines wind-resistant matte shell fabric with plush sherpa warmth.',
    challenges:
      'Preventing polyfill migration through baffle seams and ensuring smooth zipper operation for young children.',
    solution:
      'High-density down-proof shell weaving paired with anti-snag coil zippers and chin-guard tabs.',
    highlights: [
      'Water-repellent shell & warm sherpa fleece interior',
      'Elasticated storm cuffs & fleece-lined hand pockets',
      'Custom Pantone shell & lining color combinations',
    ],
  },
  {
    slug: 'kids-fleece-tracksuit-and-tees',
    sku: 'NFI-KD-308',
    name: 'Kids’ Fleece Tracksuit Sets & Graphic Tees',
    category: "Kids' Wear",
    subCategory: 'T-Shirts & Knitwear',
    images: [
      { src: kidsFleeceTracksuit, alt: 'Kids burgundy embroidered bear fleece sweatshirt and jogger set' },
      { src: kidsDaisyCoord, alt: 'Kids sky-blue floral graphic fleece co-ord set' },
      { src: kidsGraphicTees, alt: 'Kids long-sleeve graphic cotton jersey tops' },
      { src: kidsKnitPantsRed, alt: 'Kids bow-detail knit jogger trousers' },
    ],
    fobRange: '$4.50 – $6.90 / set',
    priceTiers: [
      { qty: '500 – 1,499 sets', price: '$6.90 FOB' },
      { qty: '1,500 – 4,999 sets', price: '$5.50 FOB' },
      { qty: '5,000+ sets', price: '$4.50 FOB' },
    ],
    moq: '500 sets / style',
    sampleLeadTime: '7 – 10 Days',
    bulkLeadTime: '30 – 38 Days',
    fabricSpec: '80% Cotton / 20% Polyester Brushed Fleece (280–300 GSM) & 180 GSM Jersey',
    gsm: '180 – 300 GSM',
    sizeRange: '1Y – 12Y',
    washOptions: 'Bio-Polished Anti-Pilling Soft Wash',
    summary:
      'Coordinated kids’ sweatshirt-and-jogger fleece sets and combed-cotton graphic tees featuring puff prints, chenille patches, and ribbed cuffs.',
    description:
      'Showcasing Bangladesh’s world-class knitwear capability, these kids’ sets combine vibrant phthalate-free screen prints, 3D embroidery/appliqué, and ultra-soft brushed fleece.',
    challenges:
      'Keeping knitwear prints crack-free and bright across repeated home laundering.',
    solution:
      'OEKO-TEX certified water-based and phthalate-free plastisol inks tested to 20+ wash cycles.',
    highlights: [
      '2-piece sweatshirt & jogger sets or single jersey tops',
      'Chenille, appliqué, puff print & embroidery capabilities',
      '100% needle-detected for children’s safety',
    ],
  },
];
