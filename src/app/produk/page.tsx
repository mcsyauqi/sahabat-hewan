"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Dog,
  Cat,
  Sparkles,
  Home,
  Bone,
  Heart,
  Search,
  ShoppingCart,
  Star,
} from "lucide-react";

const categories = [
  { id: "all", name: "Semua", icon: ShoppingCart },
  { id: "dog-food", name: "Makanan Anjing", icon: Dog },
  { id: "cat-food", name: "Makanan Kucing", icon: Cat },
  { id: "accessories", name: "Aksesoris", icon: Sparkles },
  { id: "cage", name: "Kandang", icon: Home },
  { id: "toys", name: "Mainan", icon: Bone },
  { id: "health", name: "Kesehatan", icon: Heart },
];

const products = [
  // Makanan Anjing
  { id: 1, name: "Royal Canin Adult Medium", category: "dog-food", price: 450000, rating: 5, image: "🐕" },
  { id: 2, name: "Pedigree Dry Food Adult", category: "dog-food", price: 180000, rating: 4, image: "🐕" },
  { id: 3, name: "Pro Plan Sensitive Skin", category: "dog-food", price: 520000, rating: 5, image: "🐕" },
  { id: 4, name: "Dog Chow Complete", category: "dog-food", price: 220000, rating: 4, image: "🐕" },
  // Makanan Kucing
  { id: 5, name: "Whiskas Adult Ocean Fish", category: "cat-food", price: 95000, rating: 5, image: "🐱" },
  { id: 6, name: "Me-O Persian", category: "cat-food", price: 85000, rating: 4, image: "🐱" },
  { id: 7, name: "Royal Canin Persian", category: "cat-food", price: 380000, rating: 5, image: "🐱" },
  { id: 8, name: "Friskies Seafood Sensations", category: "cat-food", price: 120000, rating: 4, image: "🐱" },
  // Aksesoris
  { id: 9, name: "Kalung Anjing Premium", category: "accessories", price: 75000, rating: 5, image: "🎀" },
  { id: 10, name: "Tali Retractable 5m", category: "accessories", price: 150000, rating: 5, image: "🎀" },
  { id: 11, name: "Baju Anjing Lucu", category: "accessories", price: 85000, rating: 4, image: "👕" },
  { id: 12, name: "Kalung Kucing Lonceng", category: "accessories", price: 45000, rating: 4, image: "🔔" },
  // Kandang
  { id: 13, name: "Kandang Anjing Besar", category: "cage", price: 850000, rating: 5, image: "🏠" },
  { id: 14, name: "Kandang Kucing 3 Tingkat", category: "cage", price: 1200000, rating: 5, image: "🏠" },
  { id: 15, name: "Tempat Tidur Bantal Empuk", category: "cage", price: 250000, rating: 4, image: "🛏️" },
  { id: 16, name: "Pet Carrier Travel", category: "cage", price: 350000, rating: 5, image: "👜" },
  // Mainan
  { id: 17, name: "Bola Karet Bunyi", category: "toys", price: 35000, rating: 4, image: "⚽" },
  { id: 18, name: "Tikus Mainan Kucing", category: "toys", price: 25000, rating: 5, image: "🐭" },
  { id: 19, name: "Tulang Gigit Anjing", category: "toys", price: 45000, rating: 5, image: "🦴" },
  { id: 20, name: "Tongkat Bulu Kucing", category: "toys", price: 55000, rating: 4, image: "🪶" },
  // Kesehatan
  { id: 21, name: "Vitamin Bulu Anjing", category: "health", price: 125000, rating: 5, image: "💊" },
  { id: 22, name: "Obat Kutu Kucing", category: "health", price: 85000, rating: 5, image: "💉" },
  { id: 23, name: "Shampoo Anti Jamur", category: "health", price: 95000, rating: 4, image: "🧴" },
  { id: 24, name: "Suplemen Tulang & Sendi", category: "health", price: 180000, rating: 5, image: "💊" },
];

export default function ProdukPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-16 min-h-screen bg-[#FFFBEB]">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#F97316] to-[#EA580C] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Produk Kami
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/80 max-w-2xl mx-auto"
          >
            Temukan berbagai produk berkualitas untuk sahabat berbulu Anda
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 outline-none transition-all"
            />
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? "bg-[#F97316] text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-[#F97316]/10"
              }`}
            >
              <category.icon className="w-4 h-4" />
              {category.name}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all group cursor-pointer"
            >
              <div className="aspect-square bg-gradient-to-br from-[#F97316]/10 to-[#84CC16]/10 rounded-xl mb-4 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                {product.image}
              </div>
              <div className="flex gap-1 mb-2">
                {[...Array(product.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#F97316] fill-current" />
                ))}
              </div>
              <h3 className="font-semibold text-[#1C1917] mb-1 line-clamp-2">{product.name}</h3>
              <p className="text-[#F97316] font-bold">
                Rp {product.price.toLocaleString("id-ID")}
              </p>
              <button className="w-full mt-4 py-2 bg-[#F97316] text-white font-medium rounded-full hover:bg-[#EA580C] transition-colors flex items-center justify-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Beli
              </button>
            </motion.div>
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Produk tidak ditemukan</p>
          </div>
        )}
      </div>
    </div>
  );
}
