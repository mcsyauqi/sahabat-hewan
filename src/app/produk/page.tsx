"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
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
  Truck,
  Shield,
  Gift,
  Tag,
  Filter,
  ArrowRight,
  CheckCircle,
  Phone,
  MessageCircle,
  Package,
  Award,
  Clock,
  CreditCard,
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
  { id: 1, name: "Royal Canin Adult Medium", category: "dog-food", price: 450000, originalPrice: 500000, rating: 5, image: "🐕", brand: "Royal Canin", weight: "4kg", isNew: false, isBestSeller: true },
  { id: 2, name: "Pedigree Dry Food Adult", category: "dog-food", price: 180000, originalPrice: 200000, rating: 4, image: "🐕", brand: "Pedigree", weight: "3kg", isNew: false, isBestSeller: false },
  { id: 3, name: "Pro Plan Sensitive Skin", category: "dog-food", price: 520000, originalPrice: 580000, rating: 5, image: "🐕", brand: "Pro Plan", weight: "2.5kg", isNew: true, isBestSeller: false },
  { id: 4, name: "Dog Chow Complete", category: "dog-food", price: 220000, originalPrice: 250000, rating: 4, image: "🐕", brand: "Dog Chow", weight: "3kg", isNew: false, isBestSeller: false },
  { id: 25, name: "Orijen Original Dog", category: "dog-food", price: 850000, originalPrice: 950000, rating: 5, image: "🐕", brand: "Orijen", weight: "2kg", isNew: true, isBestSeller: true },
  { id: 26, name: "Acana Wild Prairie", category: "dog-food", price: 720000, originalPrice: 800000, rating: 5, image: "🐕", brand: "Acana", weight: "2kg", isNew: false, isBestSeller: false },
  // Makanan Kucing
  { id: 5, name: "Whiskas Adult Ocean Fish", category: "cat-food", price: 95000, originalPrice: 110000, rating: 5, image: "🐱", brand: "Whiskas", weight: "1.2kg", isNew: false, isBestSeller: true },
  { id: 6, name: "Me-O Persian", category: "cat-food", price: 85000, originalPrice: 95000, rating: 4, image: "🐱", brand: "Me-O", weight: "1.1kg", isNew: false, isBestSeller: false },
  { id: 7, name: "Royal Canin Persian Adult", category: "cat-food", price: 380000, originalPrice: 420000, rating: 5, image: "🐱", brand: "Royal Canin", weight: "2kg", isNew: false, isBestSeller: true },
  { id: 8, name: "Friskies Seafood Sensations", category: "cat-food", price: 120000, originalPrice: 135000, rating: 4, image: "🐱", brand: "Friskies", weight: "1.5kg", isNew: false, isBestSeller: false },
  { id: 27, name: "Science Diet Indoor Cat", category: "cat-food", price: 450000, originalPrice: 500000, rating: 5, image: "🐱", brand: "Science Diet", weight: "1.8kg", isNew: true, isBestSeller: false },
  { id: 28, name: "Wellness Core Grain Free", category: "cat-food", price: 550000, originalPrice: 620000, rating: 5, image: "🐱", brand: "Wellness", weight: "2kg", isNew: true, isBestSeller: false },
  // Aksesoris
  { id: 9, name: "Kalung Anjing Premium Leather", category: "accessories", price: 75000, originalPrice: 85000, rating: 5, image: "🎀", brand: "PetStyle", weight: "-", isNew: false, isBestSeller: false },
  { id: 10, name: "Tali Retractable 5m", category: "accessories", price: 150000, originalPrice: 175000, rating: 5, image: "🎀", brand: "Flexi", weight: "-", isNew: false, isBestSeller: true },
  { id: 11, name: "Baju Anjing Hoodie", category: "accessories", price: 85000, originalPrice: 95000, rating: 4, image: "👕", brand: "PetFashion", weight: "-", isNew: true, isBestSeller: false },
  { id: 12, name: "Kalung Kucing Lonceng Cute", category: "accessories", price: 45000, originalPrice: 55000, rating: 4, image: "🔔", brand: "CatStyle", weight: "-", isNew: false, isBestSeller: false },
  { id: 29, name: "Harness Anjing Breathable", category: "accessories", price: 125000, originalPrice: 145000, rating: 5, image: "🦺", brand: "PetStyle", weight: "-", isNew: true, isBestSeller: false },
  { id: 30, name: "Mangkuk Stainless Anti Slip", category: "accessories", price: 65000, originalPrice: 75000, rating: 4, image: "🥣", brand: "PetEssentials", weight: "-", isNew: false, isBestSeller: false },
  // Kandang
  { id: 13, name: "Kandang Anjing Besar Premium", category: "cage", price: 850000, originalPrice: 950000, rating: 5, image: "🏠", brand: "PetHome", weight: "-", isNew: false, isBestSeller: false },
  { id: 14, name: "Kandang Kucing 3 Tingkat Deluxe", category: "cage", price: 1200000, originalPrice: 1350000, rating: 5, image: "🏠", brand: "CatCastle", weight: "-", isNew: false, isBestSeller: true },
  { id: 15, name: "Tempat Tidur Bantal Empuk Orthopedic", category: "cage", price: 250000, originalPrice: 300000, rating: 4, image: "🛏️", brand: "PetSleep", weight: "-", isNew: false, isBestSeller: false },
  { id: 16, name: "Pet Carrier Travel Premium", category: "cage", price: 350000, originalPrice: 400000, rating: 5, image: "👜", brand: "TravelPet", weight: "-", isNew: true, isBestSeller: false },
  { id: 31, name: "Cat Tree Tower 3 Level", category: "cage", price: 950000, originalPrice: 1100000, rating: 5, image: "🌳", brand: "CatCastle", weight: "-", isNew: true, isBestSeller: false },
  { id: 32, name: "Dog Crate Foldable XL", category: "cage", price: 650000, originalPrice: 750000, rating: 4, image: "🏠", brand: "PetHome", weight: "-", isNew: false, isBestSeller: false },
  // Mainan
  { id: 17, name: "Bola Karet Bunyi Interactive", category: "toys", price: 35000, originalPrice: 45000, rating: 4, image: "⚽", brand: "PlayPet", weight: "-", isNew: false, isBestSeller: false },
  { id: 18, name: "Tikus Mainan Kucing Rechargeable", category: "toys", price: 25000, originalPrice: 35000, rating: 5, image: "🐭", brand: "CatPlay", weight: "-", isNew: false, isBestSeller: true },
  { id: 19, name: "Tulang Gigit Anjing Natural", category: "toys", price: 45000, originalPrice: 55000, rating: 5, image: "🦴", brand: "NaturalPet", weight: "-", isNew: false, isBestSeller: false },
  { id: 20, name: "Tongkat Bulu Kucing Teaser", category: "toys", price: 55000, originalPrice: 65000, rating: 4, image: "🪶", brand: "CatPlay", weight: "-", isNew: true, isBestSeller: false },
  { id: 33, name: "Kong Classic Dog Toy", category: "toys", price: 185000, originalPrice: 210000, rating: 5, image: "🔴", brand: "Kong", weight: "-", isNew: false, isBestSeller: true },
  { id: 34, name: "Laser Pointer Cat Toy", category: "toys", price: 75000, originalPrice: 90000, rating: 4, image: "🔦", brand: "CatPlay", weight: "-", isNew: false, isBestSeller: false },
  // Kesehatan
  { id: 21, name: "Vitamin Bulu Anjing Premium", category: "health", price: 125000, originalPrice: 145000, rating: 5, image: "💊", brand: "PetVita", weight: "60 tabs", isNew: false, isBestSeller: false },
  { id: 22, name: "Obat Kutu Kucing Frontline", category: "health", price: 85000, originalPrice: 100000, rating: 5, image: "💉", brand: "Frontline", weight: "1 pipet", isNew: false, isBestSeller: true },
  { id: 23, name: "Shampoo Anti Jamur Medicated", category: "health", price: 95000, originalPrice: 110000, rating: 4, image: "🧴", brand: "MediPet", weight: "500ml", isNew: false, isBestSeller: false },
  { id: 24, name: "Suplemen Tulang & Sendi Glucosamine", category: "health", price: 180000, originalPrice: 210000, rating: 5, image: "💊", brand: "PetVita", weight: "90 tabs", isNew: true, isBestSeller: false },
  { id: 35, name: "Ear Cleaner Solution", category: "health", price: 65000, originalPrice: 80000, rating: 4, image: "👂", brand: "MediPet", weight: "100ml", isNew: false, isBestSeller: false },
  { id: 36, name: "Dental Care Spray", category: "health", price: 85000, originalPrice: 100000, rating: 5, image: "🦷", brand: "PetVita", weight: "120ml", isNew: true, isBestSeller: false },
];

const featuredProducts = products.filter(p => p.isBestSeller).slice(0, 4);

const brands = [
  "Royal Canin", "Pedigree", "Whiskas", "Pro Plan", "Me-O", "Friskies",
  "Orijen", "Acana", "Science Diet", "Wellness", "Kong", "Frontline"
];

const benefits = [
  { icon: Shield, title: "100% Original", desc: "Produk asli bergaransi" },
  { icon: Truck, title: "Gratis Ongkir", desc: "Min. belanja Rp 500rb" },
  { icon: CreditCard, title: "Cicilan 0%", desc: "Hingga 6 bulan" },
  { icon: Gift, title: "Poin Reward", desc: "Setiap pembelian" },
];

export default function ProdukPage() {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const cat = searchParams.get("cat");
    if (cat && categories.some(c => c.id === cat)) {
      setActiveCategory(cat);
    }
  }, [searchParams]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  const getDiscount = (original: number, current: number) => {
    return Math.round(((original - current) / original) * 100);
  };

  return (
    <div className="pt-16 min-h-screen bg-[#FFFBEB]">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#F97316] to-[#EA580C] py-16 relative overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute -left-20 -bottom-20 w-48 h-48 bg-white/10 rounded-full"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6 shadow-lg"
          >
            <ShoppingCart className="w-10 h-10 text-[#F97316]" />
          </motion.div>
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
            className="text-white/90 max-w-2xl mx-auto text-lg"
          >
            Temukan berbagai produk berkualitas untuk sahabat berbulu Anda
          </motion.p>
        </div>
      </section>

      {/* Benefits Bar */}
      <section className="bg-white py-4 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 justify-center"
              >
                <benefit.icon className="w-5 h-5 text-[#F97316]" />
                <div>
                  <p className="font-semibold text-sm text-[#1C1917]">{benefit.title}</p>
                  <p className="text-xs text-gray-500">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#1C1917]">
                <Star className="w-6 h-6 inline text-[#F97316] fill-current mr-2" />
                Produk Best Seller
              </h2>
              <p className="text-gray-500 text-sm mt-1">Produk favorit pelanggan kami</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-[#FFFBEB] rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all group cursor-pointer relative"
              >
                <div className="absolute top-2 left-2 bg-[#F97316] text-white text-xs font-bold px-2 py-1 rounded-full">
                  Best Seller
                </div>
                <div className="absolute top-2 right-2 bg-[#84CC16] text-white text-xs font-bold px-2 py-1 rounded-full">
                  -{getDiscount(product.originalPrice, product.price)}%
                </div>
                <div className="aspect-square bg-gradient-to-br from-[#F97316]/10 to-[#84CC16]/10 rounded-xl mb-4 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform mt-6">
                  {product.image}
                </div>
                <p className="text-xs text-[#F97316] font-medium mb-1">{product.brand}</p>
                <h3 className="font-semibold text-[#1C1917] mb-1 line-clamp-2 text-sm">{product.name}</h3>
                <div className="flex gap-1 mb-2">
                  {[...Array(product.rating)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-[#F97316] fill-current" />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-[#F97316] font-bold">
                    Rp {product.price.toLocaleString("id-ID")}
                  </p>
                  <p className="text-gray-400 text-xs line-through">
                    Rp {product.originalPrice.toLocaleString("id-ID")}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Partners */}
      <section className="py-8 bg-[#FFFBEB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm mb-6">Brand Partner Resmi</p>
          <div className="flex flex-wrap justify-center gap-4">
            {brands.map((brand, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-white px-6 py-3 rounded-xl shadow-sm text-gray-600 font-medium text-sm"
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-col md:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari produk atau brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 outline-none transition-all bg-white"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 rounded-full border border-gray-200 focus:border-[#F97316] outline-none bg-white"
            >
              <option value="default">Urutkan</option>
              <option value="price-low">Harga: Rendah ke Tinggi</option>
              <option value="price-high">Harga: Tinggi ke Rendah</option>
              <option value="name">Nama A-Z</option>
            </select>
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

        {/* Products Count */}
        <div className="mb-6">
          <p className="text-gray-500">
            Menampilkan <span className="font-semibold text-[#1C1917]">{filteredProducts.length}</span> produk
          </p>
        </div>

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
              transition={{ delay: index * 0.03 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all group cursor-pointer relative"
            >
              {product.isNew && (
                <div className="absolute top-2 left-2 bg-[#06B6D4] text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                  New
                </div>
              )}
              {product.isBestSeller && (
                <div className="absolute top-2 left-2 bg-[#F97316] text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                  Best
                </div>
              )}
              {getDiscount(product.originalPrice, product.price) > 0 && (
                <div className="absolute top-2 right-2 bg-[#84CC16] text-white text-xs font-bold px-2 py-1 rounded-full z-10">
                  -{getDiscount(product.originalPrice, product.price)}%
                </div>
              )}
              <div className="aspect-square bg-gradient-to-br from-[#F97316]/10 to-[#84CC16]/10 rounded-xl mb-4 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                {product.image}
              </div>
              <p className="text-xs text-[#F97316] font-medium mb-1">{product.brand}</p>
              <div className="flex gap-1 mb-2">
                {[...Array(product.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-[#F97316] fill-current" />
                ))}
                <span className="text-xs text-gray-400 ml-1">({product.rating}.0)</span>
              </div>
              <h3 className="font-semibold text-[#1C1917] mb-1 line-clamp-2 text-sm">{product.name}</h3>
              {product.weight !== "-" && (
                <p className="text-xs text-gray-400 mb-2">{product.weight}</p>
              )}
              <div className="flex items-center gap-2 mb-3">
                <p className="text-[#F97316] font-bold">
                  Rp {product.price.toLocaleString("id-ID")}
                </p>
                {product.originalPrice > product.price && (
                  <p className="text-gray-400 text-xs line-through">
                    Rp {product.originalPrice.toLocaleString("id-ID")}
                  </p>
                )}
              </div>
              <button className="w-full py-2.5 bg-[#F97316] text-white font-medium rounded-full hover:bg-[#EA580C] transition-colors flex items-center justify-center gap-2 text-sm">
                <ShoppingCart className="w-4 h-4" />
                Beli Sekarang
              </button>
            </motion.div>
          ))}
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Produk tidak ditemukan</p>
            <p className="text-gray-400 text-sm">Coba kata kunci lain atau pilih kategori berbeda</p>
          </div>
        )}
      </div>

      {/* Promo Banner */}
      <section className="py-12 bg-gradient-to-r from-[#84CC16] to-[#65A30D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Tag className="w-12 h-12 text-white/80 mb-4" />
              <h2 className="text-3xl font-bold text-white mb-4">Promo Spesial Bulan Ini!</h2>
              <p className="text-white/90 mb-6">
                Dapatkan diskon hingga 30% untuk semua produk makanan. Gunakan kode promo saat checkout.
              </p>
              <div className="bg-white/20 px-6 py-3 rounded-xl inline-block">
                <span className="font-mono font-bold text-white text-xl">PETLOVE30</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-white/20 rounded-3xl p-8">
                <div className="text-6xl mb-4">🛒</div>
                <p className="text-white font-semibold">Berlaku hingga akhir bulan</p>
                <p className="text-white/80 text-sm">*Syarat dan ketentuan berlaku</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Shop With Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-[#1C1917] mb-4">
              Kenapa Belanja di <span className="text-[#F97316]">Sahabat Hewan?</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Produk Original", desc: "100% produk asli dari distributor resmi" },
              { icon: Award, title: "Kualitas Terjamin", desc: "Garansi uang kembali jika tidak sesuai" },
              { icon: Truck, title: "Pengiriman Cepat", desc: "Same day delivery area Jakarta" },
              { icon: Clock, title: "Layanan 24/7", desc: "Customer service siap membantu" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center bg-[#FFFBEB] p-6 rounded-2xl"
              >
                <div className="w-14 h-14 bg-[#F97316]/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-[#F97316]" />
                </div>
                <h3 className="font-semibold text-[#1C1917] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-[#FFFBEB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-[#1C1917] mb-4">Butuh Bantuan Memilih Produk?</h2>
            <p className="text-gray-600 mb-6">
              Tim kami siap membantu memberikan rekomendasi produk terbaik untuk pet Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-full hover:bg-[#128C7E] transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat WhatsApp
                </motion.button>
              </a>
              <Link href="/kontak">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#F97316] text-white font-semibold rounded-full hover:bg-[#EA580C] transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  Hubungi Kami
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
