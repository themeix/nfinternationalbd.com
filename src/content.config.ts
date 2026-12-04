import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      sku: z.string(),
      name: z.string(),
      category: z.enum([
        'Denim & Jeans',
        'Cargo & Trousers',
        'Shirts & Flannels',
        'T-Shirts & Knitwear',
        'Dresses & Blouses',
        'Jackets & Outerwear',
      ]),
      segment: z.enum(["Ladies' Wear", "Men's Wear", "Kids' Wear", 'Unisex']),
      order: z.number().default(10),
      featured: z.boolean().default(true),
      images: z.array(
        z.object({
          src: image(),
          alt: z.string(),
        })
      ),
      fobRange: z.string(),
      minFobPrice: z.number(),
      moq: z.string(),
      moqCount: z.number().default(300),
      priceTiers: z.array(
        z.object({
          qty: z.string(),
          price: z.string(),
        })
      ),
      colors: z.array(z.string()).default(['Indigo', 'Charcoal']),
      sampleLeadTime: z.string(),
      bulkLeadTime: z.string(),
      fabricSpec: z.string(),
      gsm: z.string(),
      sizeRange: z.string(),
      washOptions: z.string(),
      summary: z.string(),
      challenges: z.string(),
      solution: z.string(),
      highlights: z.array(z.string()),
    }),
});

export const collections = { products };
