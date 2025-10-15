import type { Product } from "../types"; // mengimpor tipe Product dari file types.ts agar array PRODUCTS terjamin sesuai struktur Product.

// mendefinisikan array produk dengan tipe Product[], mengekspor data dummy untuk dipakai di app.
export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Laptop X",
    brand: "BrandA",
    category: "Electronics",
    price: 15000000,
    stock: 10,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 2,
    name: "Smartphone Y",
    brand: "BrandB",
    category: "Electronics",
    price: 8000000,
    stock: 25,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 3,
    name: "Headphones Z",
    brand: "BrandC",
    category: "Accessories",
    price: 2000000,
    stock: 50,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 4,
    name: "Smartwatch W",
    brand: "BrandD",
    category: "Wearables",
    price: 3000000,
    stock: 15,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 5,
    name: "Tablet V",
    brand: "BrandE",
    category: "Electronics",
    price: 6000000,
    stock: 20,
    image: "https://via.placeholder.com/150",
  },
  {
    id: 6,
    name: "Camera U",
    brand: "BrandF",
    category: "Photography",
    price: 12000000,
    stock: 8,
    image: "https://via.placeholder.com/150",
  },
];
