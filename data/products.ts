export type Category = 'electronics' | 'clothing' | 'home';

export interface Review {
  customer: string;
  rating: number;
  comment: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: Category;
  brand: string;
  rating: number;
  images: string[];
  reviews: Review[];
}

export const products: Product[] = [
  {
    id: 1,
    title: 'running shoes',
    description:
      'The Puma Future Rider Trainers offer a blend of retro style and modern comfort. Perfect for casual wear, these trainers provide a fashionable and comfortable option for everyday use.',
    price: 2000,
    category: 'clothing',
    brand: 'puma',
    rating: 4.9,
    images: [
      'https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp',
      'https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/2.webp',
      'https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/3.webp',
    ],
    reviews: [
      {
        customer: 'Priya',
        rating: 4,
        comment: 'Good value for the price. Would buy again.',
      },
      {
        customer: 'Sneha',
        rating: 4,
        comment: 'Looks premium and works well. Packaging could be better.',
      },
    ],
  },
];
