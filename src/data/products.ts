export type Category = "Electronics" | "Clothing" | "Home";

export interface Review {
  author: string;
  rating: number;
  comment: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  category: Category;
  brand: string;
  rating: number;
  description: string;
  images: string[];
  reviews: Review[];
}

// Local product catalogue used across the listing, detail and cart pages.
export const products: Product[] = [
  {
    id: 1,
    title: "Running Shoes",
    price: 99,
    category: "Clothing",
    brand: "Puma",
    rating: 4.9,
    description: "The Puma Future Rider Trainers offer a blend of retro style and modern comfort. Perfect for casual wear, these trainers provide a fashionable and comfortable option for everyday use.",
    images: [
      "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/puma-future-rider-trainers/3.webp",
    ],
    reviews: [
      { author: "Priya S.", rating: 4, comment: "Good value for the price. Would buy again." },
      { author: "Sneha T.", rating: 4, comment: "Looks premium and works well. Packaging could be better." },
    ],
  },
  {
    id: 2,
    title: "Wireless Headphones",
    price: 149,
    category: "Electronics",
    brand: "Apple",
    rating: 3.5,
    description: "The Apple AirPods Max in Silver are premium over-ear headphones with high-fidelity audio, adaptive EQ, and active noise cancellation. Experience immersive sound in style.",
    images: [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/thumbnail.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods-max-silver/thumbnail.webp",
    ],
    reviews: [
      { author: "Rohan K.", rating: 5, comment: "Using it daily for a month now, zero complaints." },
      { author: "Vikram D.", rating: 5, comment: "Exceeded my expectations at this price point." },
    ],
  },
  {
    id: 3,
    title: "Backpack",
    price: 129,
    category: "Clothing",
    brand: "UrbanPack",
    rating: 3.4,
    description: "The White Faux Leather Backpack is a trendy and practical backpack for the modern woman. With a sleek white design and ample storage space, it's perfect for both casual and on-the-go styles.",
    images: [
      "https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/white-faux-leather-backpack/3.webp",
    ],
    reviews: [
      { author: "Sneha T.", rating: 4, comment: "Looks premium and works well. Packaging could be better." },
      { author: "Ananya R.", rating: 4, comment: "Comfortable and sturdy. Recommended." },
    ],
  },
  {
    id: 4,
    title: "Smartwatch",
    price: 249,
    category: "Electronics",
    brand: "Apple",
    rating: 2.7,
    description: "The Apple Watch Series 4 in Gold is a stylish and advanced smartwatch with features like heart rate monitoring, fitness tracking, and a beautiful Retina display.",
    images: [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/2.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-watch-series-4-gold/3.webp",
    ],
    reviews: [
      { author: "Vikram D.", rating: 5, comment: "Exceeded my expectations at this price point." },
      { author: "Aarav M.", rating: 5, comment: "Quality is exactly as shown. Delivery was quick too." },
    ],
  },
  {
    id: 5,
    title: "Sunglasses",
    price: 149,
    category: "Clothing",
    brand: "RayBan",
    rating: 4.4,
    description: "The Black Sun Glasses are a classic and stylish choice, featuring a sleek black frame and tinted lenses. They provide both UV protection and a fashionable look.",
    images: [
      "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/1.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/2.webp",
      "https://cdn.dummyjson.com/product-images/sunglasses/black-sun-glasses/3.webp",
    ],
    reviews: [
      { author: "Ananya R.", rating: 4, comment: "Comfortable and sturdy. Recommended." },
      { author: "Priya S.", rating: 4, comment: "Good value for the price. Would buy again." },
    ],
  },
  {
    id: 6,
    title: "Digital Camera",
    price: 499,
    category: "Electronics",
    brand: "Canon",
    rating: 2.8,
    description: "The TV Studio Camera Pedestal is a professional-grade camera support system for smooth and precise camera movements in a studio setting. Ideal for broadcast and production.",
    images: [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/tv-studio-camera-pedestal/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/tv-studio-camera-pedestal/thumbnail.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/tv-studio-camera-pedestal/thumbnail.webp",
    ],
    reviews: [
      { author: "Aarav M.", rating: 5, comment: "Quality is exactly as shown. Delivery was quick too." },
      { author: "Rohan K.", rating: 5, comment: "Using it daily for a month now, zero complaints." },
    ],
  },
  {
    id: 7,
    title: "T-shirt",
    price: 29,
    category: "Clothing",
    brand: "Gigabyte",
    rating: 3.2,
    description: "The Gigabyte Aorus Men Tshirt is a cool and casual shirt for gaming enthusiasts. With the Aorus logo and sleek design, it's perfect for expressing your gaming style.",
    images: [
      "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/3.webp",
    ],
    reviews: [
      { author: "Priya S.", rating: 4, comment: "Good value for the price. Would buy again." },
      { author: "Sneha T.", rating: 4, comment: "Looks premium and works well. Packaging could be better." },
    ],
  },
  {
    id: 8,
    title: "Smartphone",
    price: 699,
    category: "Electronics",
    brand: "Samsung",
    rating: 3.1,
    description: "The Samsung Galaxy S10 is a flagship device featuring a dynamic AMOLED display, versatile camera system, and powerful performance. It represents innovation and excellence in smartphone technology.",
    images: [
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/samsung-galaxy-s10/3.webp",
    ],
    reviews: [
      { author: "Rohan K.", rating: 5, comment: "Using it daily for a month now, zero complaints." },
      { author: "Vikram D.", rating: 5, comment: "Exceeded my expectations at this price point." },
    ],
  },
  {
    id: 9,
    title: "Wireless Earbuds",
    price: 129,
    category: "Electronics",
    brand: "Apple",
    rating: 4.2,
    description: "The Apple Airpods offer a seamless wireless audio experience. With easy pairing, high-quality sound, and Siri integration, they are perfect for on-the-go listening.",
    images: [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/2.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/apple-airpods/3.webp",
    ],
    reviews: [
      { author: "Sneha T.", rating: 4, comment: "Looks premium and works well. Packaging could be better." },
      { author: "Ananya R.", rating: 4, comment: "Comfortable and sturdy. Recommended." },
    ],
  },
  {
    id: 10,
    title: "Smart Speaker",
    price: 99,
    category: "Electronics",
    brand: "Amazon",
    rating: 5.0,
    description: "The Amazon Echo Plus is a smart speaker with built-in Alexa voice control. It features premium sound quality and serves as a hub for controlling smart home devices.",
    images: [
      "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/1.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/2.webp",
      "https://cdn.dummyjson.com/product-images/mobile-accessories/amazon-echo-plus/thumbnail.webp",
    ],
    reviews: [
      { author: "Vikram D.", rating: 5, comment: "Exceeded my expectations at this price point." },
      { author: "Aarav M.", rating: 5, comment: "Quality is exactly as shown. Delivery was quick too." },
    ],
  },
  {
    id: 11,
    title: "Tablet",
    price: 499,
    category: "Electronics",
    brand: "Apple",
    rating: 3.2,
    description: "The iPad Mini 2021 in Starlight is a compact and powerful tablet from Apple. Featuring a stunning Retina display, powerful A-series chip, and a sleek design, it offers a premium tablet experience.",
    images: [
      "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/1.webp",
      "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/2.webp",
      "https://cdn.dummyjson.com/product-images/tablets/ipad-mini-2021-starlight/3.webp",
    ],
    reviews: [
      { author: "Ananya R.", rating: 4, comment: "Comfortable and sturdy. Recommended." },
      { author: "Priya S.", rating: 4, comment: "Good value for the price. Would buy again." },
    ],
  },
  {
    id: 12,
    title: "Smartphone X",
    price: 899,
    category: "Electronics",
    brand: "Apple",
    rating: 2.5,
    description: "The iPhone X is a flagship smartphone featuring a bezel-less OLED display, facial recognition technology (Face ID), and impressive performance. It represents a milestone in iPhone design and innovation.",
    images: [
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/1.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/2.webp",
      "https://cdn.dummyjson.com/product-images/smartphones/iphone-x/3.webp",
    ],
    reviews: [
      { author: "Aarav M.", rating: 5, comment: "Quality is exactly as shown. Delivery was quick too." },
      { author: "Rohan K.", rating: 5, comment: "Using it daily for a month now, zero complaints." },
    ],
  },
  {
    id: 13,
    title: "Check Shirt",
    price: 29,
    category: "Clothing",
    brand: "Roadster",
    rating: 3.6,
    description: "The Blue & Black Check Shirt is a stylish and comfortable men's shirt featuring a classic check pattern. Made from high-quality fabric, it's suitable for both casual and semi-formal occasions.",
    images: [
      "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/blue-&-black-check-shirt/3.webp",
    ],
    reviews: [
      { author: "Priya S.", rating: 4, comment: "Good value for the price. Would buy again." },
      { author: "Sneha T.", rating: 4, comment: "Looks premium and works well. Packaging could be better." },
    ],
  },
  {
    id: 14,
    title: "Plaid Shirt",
    price: 34,
    category: "Clothing",
    brand: "Highlander",
    rating: 3.5,
    description: "The Man Plaid Shirt is a timeless and versatile men's shirt with a classic plaid pattern. Its comfortable fit and casual style make it a wardrobe essential for various occasions.",
    images: [
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shirts/man-plaid-shirt/3.webp",
    ],
    reviews: [
      { author: "Rohan K.", rating: 5, comment: "Using it daily for a month now, zero complaints." },
      { author: "Vikram D.", rating: 5, comment: "Exceeded my expectations at this price point." },
    ],
  },
  {
    id: 15,
    title: "Basketball Shoes",
    price: 149,
    category: "Clothing",
    brand: "Nike",
    rating: 4.8,
    description: "The Nike Air Jordan 1 in Red and Black is an iconic basketball sneaker known for its stylish design and high-performance features, making it a favorite among sneaker enthusiasts and athletes.",
    images: [
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/nike-air-jordan-1-red-and-black/3.webp",
    ],
    reviews: [
      { author: "Sneha T.", rating: 4, comment: "Looks premium and works well. Packaging could be better." },
      { author: "Ananya R.", rating: 4, comment: "Comfortable and sturdy. Recommended." },
    ],
  },
  {
    id: 16,
    title: "Sports Sneakers",
    price: 119,
    category: "Clothing",
    brand: "Sparx",
    rating: 4.8,
    description: "The Sports Sneakers in Off White and Red combine style and functionality, making them a fashionable choice for sports enthusiasts. The red and off-white color combination adds a bold and energetic touch.",
    images: [
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/1.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/2.webp",
      "https://cdn.dummyjson.com/product-images/mens-shoes/sports-sneakers-off-white-&-red/3.webp",
    ],
    reviews: [
      { author: "Vikram D.", rating: 5, comment: "Exceeded my expectations at this price point." },
      { author: "Aarav M.", rating: 5, comment: "Quality is exactly as shown. Delivery was quick too." },
    ],
  },
  {
    id: 17,
    title: "Leather Handbag",
    price: 129,
    category: "Clothing",
    brand: "Heshe",
    rating: 4.9,
    description: "The Heshe Women's Leather Bag is a luxurious and high-quality leather bag for the sophisticated woman. With a timeless design and durable craftsmanship, it's a versatile accessory.",
    images: [
      "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/1.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/2.webp",
      "https://cdn.dummyjson.com/product-images/womens-bags/heshe-women's-leather-bag/3.webp",
    ],
    reviews: [
      { author: "Ananya R.", rating: 4, comment: "Comfortable and sturdy. Recommended." },
      { author: "Priya S.", rating: 4, comment: "Good value for the price. Would buy again." },
    ],
  },
  {
    id: 18,
    title: "Gray Dress",
    price: 34,
    category: "Clothing",
    brand: "Zara",
    rating: 2.7,
    description: "The Gray Dress is a versatile and chic option for various occasions. With a neutral gray color, it can be dressed up or down, making it a wardrobe staple for any fashion-forward individual.",
    images: [
      "https://cdn.dummyjson.com/product-images/tops/gray-dress/1.webp",
      "https://cdn.dummyjson.com/product-images/tops/gray-dress/2.webp",
      "https://cdn.dummyjson.com/product-images/tops/gray-dress/3.webp",
    ],
    reviews: [
      { author: "Aarav M.", rating: 5, comment: "Quality is exactly as shown. Delivery was quick too." },
      { author: "Rohan K.", rating: 5, comment: "Using it daily for a month now, zero complaints." },
    ],
  },
  {
    id: 19,
    title: "Table Lamp",
    price: 49,
    category: "Home",
    brand: "Philips",
    rating: 3.5,
    description: "The Table Lamp is a functional and decorative lighting solution for your living space. With a modern design, it provides both ambient and task lighting, enhancing the atmosphere.",
    images: [
      "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/1.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/thumbnail.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/table-lamp/thumbnail.webp",
    ],
    reviews: [
      { author: "Priya S.", rating: 4, comment: "Good value for the price. Would buy again." },
      { author: "Sneha T.", rating: 4, comment: "Looks premium and works well. Packaging could be better." },
    ],
  },
  {
    id: 20,
    title: "Showpiece Plant",
    price: 39,
    category: "Home",
    brand: "HomeKart",
    rating: 4.7,
    description: "The House Showpiece Plant is an artificial plant that brings a touch of nature to your home without the need for maintenance. It adds greenery and style to any space.",
    images: [
      "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/1.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/2.webp",
      "https://cdn.dummyjson.com/product-images/home-decoration/house-showpiece-plant/3.webp",
    ],
    reviews: [
      { author: "Rohan K.", rating: 5, comment: "Using it daily for a month now, zero complaints." },
      { author: "Vikram D.", rating: 5, comment: "Exceeded my expectations at this price point." },
    ],
  },
  {
    id: 21,
    title: "Boxed Blender",
    price: 39,
    category: "Home",
    brand: "Philips",
    rating: 4.6,
    description: "The Boxed Blender is a powerful and compact blender perfect for smoothies, shakes, and more. Its convenient design and multiple functions make it a versatile kitchen appliance.",
    images: [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/1.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/2.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/boxed-blender/3.webp",
    ],
    reviews: [
      { author: "Sneha T.", rating: 4, comment: "Looks premium and works well. Packaging could be better." },
      { author: "Ananya R.", rating: 4, comment: "Comfortable and sturdy. Recommended." },
    ],
  },
  {
    id: 22,
    title: "Microwave Oven",
    price: 89,
    category: "Home",
    brand: "Samsung",
    rating: 4.8,
    description: "The Microwave Oven is a versatile kitchen appliance for quick and efficient cooking, reheating, and defrosting. Its compact size makes it suitable for various kitchen setups.",
    images: [
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/1.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/2.webp",
      "https://cdn.dummyjson.com/product-images/kitchen-accessories/microwave-oven/3.webp",
    ],
    reviews: [
      { author: "Vikram D.", rating: 5, comment: "Exceeded my expectations at this price point." },
      { author: "Aarav M.", rating: 5, comment: "Quality is exactly as shown. Delivery was quick too." },
    ],
  },
  {
    id: 23,
    title: "Bedside Table",
    price: 299,
    category: "Home",
    brand: "HomeKart",
    rating: 2.9,
    description: "The Bedside Table in African Cherry is a stylish and functional addition to your bedroom, providing convenient storage space and a touch of elegance.",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/3.webp",
    ],
    reviews: [
      { author: "Ananya R.", rating: 4, comment: "Comfortable and sturdy. Recommended." },
      { author: "Priya S.", rating: 4, comment: "Good value for the price. Would buy again." },
    ],
  },
  {
    id: 24,
    title: "Conference Chair",
    price: 499,
    category: "Home",
    brand: "Knoll",
    rating: 4.9,
    description: "The Knoll Saarinen Executive Conference Chair is a modern and ergonomic chair, perfect for your office or conference room with its timeless design.",
    images: [
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp",
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/2.webp",
      "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/3.webp",
    ],
    reviews: [
      { author: "Aarav M.", rating: 5, comment: "Quality is exactly as shown. Delivery was quick too." },
      { author: "Rohan K.", rating: 5, comment: "Using it daily for a month now, zero complaints." },
    ],
  },
];

export const categories: Array<"All" | Category> = [
  "All",
  "Electronics",
  "Clothing",
  "Home",
];

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}
