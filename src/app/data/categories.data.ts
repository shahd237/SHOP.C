import { Category } from '../core/models/product.model';

export const CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Audio',
    slug: 'audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    productCount: 6
  },
  {
    id: 'cat-2',
    name: 'Footwear',
    slug: 'footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    productCount: 6
  },
  {
    id: 'cat-3',
    name: 'Bags',
    slug: 'bags',
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2645?w=600&q=80',
    productCount: 5
  },
  {
    id: 'cat-4',
    name: 'Watches',
    slug: 'watches',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80',
    productCount: 5
  },
  {
    id: 'cat-5',
    name: 'Gaming',
    slug: 'gaming',
    image: 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=600&q=80',
    productCount: 4
  },
  {
    id: 'cat-6',
    name: 'Apparel',
    slug: 'apparel',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    productCount: 6
  }
];
