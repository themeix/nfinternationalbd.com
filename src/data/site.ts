/**
 * ──────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — the one file to edit for most day-to-day content changes.
 *
 *  • Company details (address, phones, stats, testimonials, team) → ./company.ts
 *  • Products → ./products.ts       • Services → ./services.ts
 *  • Everything below: navigation, homepage copy, buttons, animations, SEO.
 *
 *  Tip: `<em>` isn't supported in plain strings; to highlight a word in the
 *  hero headline use the `highlight` field.
 * ──────────────────────────────────────────────────────────────────────────
 */

export const SITE = {
  seo: {
    homeTitle: 'NF International | Bangladesh Textile Buying House & Garment Manufacturer',
    homeDescription:
      'NF International is a trusted Bangladesh garment manufacturer and textile buying house exporting denim, cargo pants, shirts, knitwear, and outerwear worldwide. Quality, On-Time Delivery, Competitive Price.',
  },

  /** Main navigation (used by header + mobile menu). Paths are auto-prefixed with the site base. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'Services', href: '/services/' },
    { label: 'Products', href: '/products/' },
    { label: 'Team', href: '/team/' },
    { label: 'Contact', href: '/contact/' },
  ],

  /** Global buttons / strings reused across the site. */
  header: {
    topStripTagline: 'Quality • On-Time Delivery • Competitive Price',
    quoteButton: 'Request Quote',
    mobileQuoteButton: 'Request Buyer Quote',
  },
  whatsapp: {
    floatingLabel: 'WhatsApp Buyer Desk',
    prefilledMessage:
      'Hello NF International, I would like to inquire about garment manufacturing / sourcing.',
  },

  home: {
    hero: {
      badge: 'Dhaka, Bangladesh • Global Apparel Buying House',
      titleBefore: 'Your Trusted Garment',
      highlight: 'Manufacturing',
      titleAfter: '& Sourcing Partner',
      /** Plain text; wrap nothing in HTML. The bold phrase is `emphasis`. */
      description:
        'NF International connects global fashion brands, wholesalers, and retailers with audited Bangladeshi production lines—delivering export-grade denim, cargo trousers, woven shirts, knitwear, and outerwear with',
      emphasis: 'Quality, On-Time Delivery & Competitive Pricing',
      primaryCta: { label: 'Explore Our Products', href: '/products/' },
      secondaryCta: { label: 'Send Buyer Inquiry', href: '/contact/#rfq-form' },
      /** Icon names: ShieldCheck | Clock | Layers | Globe */
      trustBadges: [
        { icon: 'ShieldCheck', label: 'AQL 2.5 Inspected' },
        { icon: 'Clock', label: 'On-Time Shipment' },
        { icon: 'Layers', label: 'MOQ from 300 pcs' },
        { icon: 'Globe', label: 'FOB Chattogram / Air' },
      ],
      mainImageTag: { title: 'Denim & Woven', detail: 'FOB $5.40 – $9.80' },
    },
    about: {
      badgeValue: '12+ Years',
      badgeLabel: 'Bangladesh RMG & Buying House Excellence',
      kicker: 'About NF International',
      title: 'The Best Sourcing Solution for Global Apparel Buyers',
      linkLabel: 'Learn More About Our Company',
    },
    services: {
      kicker: 'What We Do',
      title: 'Find the Perfect Solution with Our Services',
      linkLabel: 'View All Services',
      cardLinkLabel: 'Service Details',
    },
    products: {
      kicker: 'Export Product Catalog',
      title: 'Explore Our Diverse Apparel & Denim Programs',
      linkLabel: 'Browse All Products',
      cardLinkLabel: 'View Specs & Inquire',
      /** How many products to feature on the homepage (first N from products.ts). */
      featuredCount: 6,
    },
    process: {
      kicker: 'How We Work',
      title: 'Textiles Process for Exceptional Results',
    },
    testimonials: {
      kicker: 'Global Buyer Trust',
      title: 'Why International Buyers Choose NF International',
    },
    leadership: {
      kicker: 'Our Leadership',
      title: 'Meet Our Merchandising & QA Leaders',
      linkLabel: 'View Full Team',
      /** How many team members to show (first N from company.ts). */
      previewCount: 3,
    },
    cta: {
      kicker: 'Ready to Source from Bangladesh?',
      title: 'Get a Competitive FOB Quote Within 48 Hours',
      text: 'Send your tech pack, reference photos, or target quantity. Our Dhaka merchandising desk responds same-day.',
      primaryLabel: 'Request Buyer Quote',
      whatsappLabel: 'WhatsApp:',
    },
  },

  /**
   * GSAP animation settings. Flip `enabled` to false to switch ALL motion off.
   * Visitors with “reduce motion” enabled in their OS never see animations.
   */
  animations: {
    enabled: true,
    scrollProgressBar: true, // thin amber bar at top showing read progress
    smartHeader: true, // header hides on scroll down, returns on scroll up
    parallaxImages: true, // `data-parallax` images drift on scroll
    magneticButtons: true, // `data-magnetic` buttons follow the cursor slightly
    countUpStats: true, // `data-count` numbers count up when visible
    duration: 0.9, // seconds, base reveal speed
    stagger: 0.12, // seconds between siblings in `data-stagger` groups
    distance: 40, // px travelled by fade-up/left/right reveals
    ease: 'power3.out',
    /** Scroll position where reveals fire. 88% = when element is 12% into the viewport. */
    triggerStart: 'top 88%',
  },
};

export type SiteConfig = typeof SITE;
