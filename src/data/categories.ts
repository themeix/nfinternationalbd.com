export interface ProductCategoryMeta {
  slug: string;
  name:
    | 'Denim & Jeans'
    | 'Cargo & Trousers'
    | 'Shirts & Flannels'
    | 'T-Shirts & Knitwear'
    | 'Dresses & Blouses'
    | 'Jackets & Outerwear';
  description: string;
}

export const PRODUCT_CATEGORIES: ProductCategoryMeta[] = [
  {
    slug: 'denim-and-jeans',
    name: 'Denim & Jeans',
    description:
      'Export-grade rigid and stretch denim jeans, joggers, and washed denim bottoms manufactured in Bangladesh with enzyme, stone, and laser finishes.',
  },
  {
    slug: 'cargo-and-trousers',
    name: 'Cargo & Trousers',
    description:
      'Utility ripstop cargo pants, kids’ twill cargo trousers, and men’s performance stretch chinos with reinforced bar-tacking.',
  },
  {
    slug: 'shirts-and-flannels',
    name: 'Shirts & Flannels',
    description:
      'Yarn-dyed brushed cotton flannel plaid shirts, denim overshirts, and utility woven shirts with precision pocket matching.',
  },
  {
    slug: 't-shirts-and-knitwear',
    name: 'T-Shirts & Knitwear',
    description:
      'Combed cotton graphic long-sleeve tees, brushed fleece tracksuit sets, and knit jogger trousers manufactured in Dhaka.',
  },
  {
    slug: 'dresses-and-blouses',
    name: 'Dresses & Blouses',
    description:
      'Breathable cotton poplin ruffle blouses, smocked-waist casual dresses, and drawcord midi skirts for global retail.',
  },
  {
    slug: 'jackets-and-outerwear',
    name: 'Jackets & Outerwear',
    description:
      'Acid-wash & indigo denim trucker jackets, varsity bomber jackets, and sherpa-lined quilted winter puffers.',
  },
];

export function getCategorySlug(name: string): string {
  return (
    PRODUCT_CATEGORIES.find((c) => c.name === name)?.slug ||
    name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  );
}
