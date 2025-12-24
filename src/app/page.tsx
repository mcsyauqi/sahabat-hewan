"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ShoppingBag,
  Scissors,
  Home,
  Star,
  CheckCircle,
  ArrowRight,
  Dog,
  Cat,
  Bone,
  Heart,
  Sparkles,
  Shield,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const categories = [
  { name: "Makanan Anjing", icon: Dog, desc: "Royal Canin, Pedigree, dll", color: "bg-[#F97316]" },
  { name: "Makanan Kucing", icon: Cat, desc: "Whiskas, Me-O, dll", color: "bg-[#84CC16]" },
  { name: "Aksesoris", icon: Sparkles, desc: "Kalung, tali, baju, dll", color: "bg-[#06B6D4]" },
  { name: "Kandang & Tempat Tidur", icon: Home, desc: "Nyaman & berkualitas", color: "bg-[#F97316]" },
  { name: "Mainan Pet", icon: Bone, desc: "Seru & aman", color: "bg-[#84CC16]" },
  { name: "Kesehatan & Vitamin", icon: Heart, desc: "Untuk pet sehat", color: "bg-[#06B6D4]" },
];

const services = [
  {
    name: "Produk Lengkap",
    desc: "Makanan, aksesoris, dan kebutuhan pet berkualitas",
    icon: ShoppingBag,
    color: "bg-[#F97316]",
  },
  {
    name: "Grooming Profesional",
    desc: "Perawatan bulu oleh groomer berpengalaman",
    icon: Scissors,
    color: "bg-[#84CC16]",
  },
  {
    name: "Pet Hotel 24 Jam",
    desc: "Tempat menginap nyaman dengan pengawasan CCTV",
    icon: Home,
    color: "bg-[#06B6D4]",
  },
];

const testimonials = [
  {
    name: "Budi Santoso",
    pet: "Pemilik Golden Retriever",
    text: "Groomer-nya ramah dan sabar. Anjing saya yang biasa takut jadi tenang.",
    rating: 5,
  },
  {
    name: "Siti Rahayu",
    pet: "Pemilik Persian Cat",
    text: "Pet hotel bersih dan terawat. Kucing saya betah banget.",
    rating: 5,
  },
  {
    name: "Ahmad Fauzi",
    pet: "Pemilik Shiba Inu",
    text: "Produknya lengkap dan original. Harga bersaing.",
    rating: 5,
  },
];

const groomingServices = [
  {
    name: "Basic Grooming",
    desc: "Mandi + Blow dry + Potong kuku",
    dogPrice: "75.000",
    catPrice: "65.000",
  },
  {
    name: "Full Grooming",
    desc: "Basic + Potong bulu + Cleaning ear",
    dogPrice: "150.000",
    catPrice: "100.000",
  },
  {
    name: "Spa Treatment",
    desc: "Full + Spa + Aromatherapy",
    dogPrice: "250.000",
    catPrice: "180.000",
  },
];

export default function HomePage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FFFBEB] overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute top-20 left-10 w-20 h-20 bg-[#F97316]/20 rounded-full blur-xl"
          />
          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-40 right-20 w-32 h-32 bg-[#84CC16]/20 rounded-full blur-xl"
          />
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 7, repeat: Infinity }}
            className="absolute bottom-20 left-1/3 w-24 h-24 bg-[#06B6D4]/20 rounded-full blur-xl"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 bg-[#F97316]/10 text-[#F97316] px-4 py-2 rounded-full mb-6"
              >
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Karena Mereka Layak yang Terbaik</span>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C1917] leading-tight mb-6">
                Semua Kebutuhan{" "}
                <span className="text-[#F97316]">Sahabat Berbulu</span> Anda
              </h1>

              <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
                Pet shop lengkap dengan layanan grooming profesional dan pet hotel nyaman.
                Karena mereka layak yang terbaik!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/produk">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 bg-[#F97316] text-white font-semibold rounded-full shadow-lg hover:bg-[#EA580C] transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Belanja Sekarang
                  </motion.button>
                </Link>
                <Link href="/booking">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto px-8 py-4 bg-white text-[#F97316] font-semibold rounded-full shadow-lg border-2 border-[#F97316] hover:bg-[#F97316]/10 transition-colors flex items-center justify-center gap-2"
                  >
                    <Scissors className="w-5 h-5" />
                    Booking Grooming
                  </motion.button>
                </Link>
              </div>

              {/* Features */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start"
              >
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm"
                  >
                    <CheckCircle className="w-4 h-4 text-[#84CC16]" />
                    <span className="text-sm font-medium text-[#1C1917]">{service.name}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Hero Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative w-full max-w-lg mx-auto">
                {/* Main Circle */}
                <div className="aspect-square bg-gradient-to-br from-[#F97316]/20 to-[#84CC16]/20 rounded-full flex items-center justify-center">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-center"
                  >
                    {/* Dog Illustration */}
                    <div className="relative">
                      <div className="w-48 h-48 sm:w-64 sm:h-64 mx-auto bg-[#F97316] rounded-full flex items-center justify-center shadow-2xl">
                        <Dog className="w-24 h-24 sm:w-32 sm:h-32 text-white" />
                      </div>
                      {/* Cat Badge */}
                      <motion.div
                        animate={{ rotate: [0, 10, 0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute -right-4 top-10 w-20 h-20 sm:w-24 sm:h-24 bg-[#84CC16] rounded-full flex items-center justify-center shadow-xl"
                      >
                        <Cat className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
                      </motion.div>
                      {/* Heart Badge */}
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute -left-4 bottom-10 w-16 h-16 bg-[#06B6D4] rounded-full flex items-center justify-center shadow-xl"
                      >
                        <Heart className="w-8 h-8 text-white" />
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Kategori Produk */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              Kategori <span className="text-[#F97316]">Produk</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Temukan berbagai kebutuhan untuk anjing dan kucing kesayangan Anda
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {categories.map((category, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-[#FFFBEB] p-6 rounded-2xl text-center cursor-pointer group hover:shadow-lg transition-all"
              >
                <div
                  className={`w-16 h-16 ${category.color} rounded-xl mx-auto mb-4 flex items-center justify-center transform group-hover:scale-110 transition-transform`}
                >
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-sm text-[#1C1917] mb-1">{category.name}</h3>
                <p className="text-xs text-gray-500">{category.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link href="/produk">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 text-[#F97316] font-semibold hover:gap-4 transition-all"
              >
                Lihat Semua Produk
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Layanan */}
      <section className="py-20 bg-gradient-to-br from-[#F97316]/5 to-[#84CC16]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              Layanan <span className="text-[#F97316]">Kami</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Layanan terbaik untuk kesayangan Anda
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className={`w-16 h-16 ${service.color} rounded-2xl mb-6 flex items-center justify-center`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1C1917] mb-3">{service.name}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Grooming Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
                Layanan <span className="text-[#84CC16]">Grooming</span> Profesional
              </h2>
              <p className="text-gray-600 mb-8">
                Tim groomer kami berpengalaman menangani berbagai jenis anjing dan kucing.
                Dengan peralatan modern dan produk berkualitas.
              </p>

              <div className="space-y-4">
                {groomingServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#FFFBEB] p-4 rounded-xl flex justify-between items-center"
                  >
                    <div>
                      <h4 className="font-semibold text-[#1C1917]">{service.name}</h4>
                      <p className="text-sm text-gray-500">{service.desc}</p>
                    </div>
                    <div className="text-right text-sm">
                      <p className="text-[#F97316] font-medium">Anjing: Rp {service.dogPrice}</p>
                      <p className="text-[#84CC16] font-medium">Kucing: Rp {service.catPrice}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link href="/grooming">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#84CC16] text-white font-semibold rounded-full hover:bg-[#65A30D] transition-colors"
                >
                  Lihat Detail Grooming
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-[#84CC16]/20 to-[#06B6D4]/20 rounded-3xl flex items-center justify-center">
                <motion.div
                  animate={{ rotate: [0, 5, 0, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="w-48 h-48 bg-[#84CC16] rounded-full flex items-center justify-center shadow-2xl"
                >
                  <Scissors className="w-24 h-24 text-white" />
                </motion.div>
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-10 right-10 bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
              >
                <Shield className="w-5 h-5 text-[#06B6D4]" />
                <span className="text-sm font-medium">Aman & Nyaman</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-10 left-10 bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
              >
                <Star className="w-5 h-5 text-[#F97316]" />
                <span className="text-sm font-medium">Groomer Profesional</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pet Hotel Preview */}
      <section className="py-20 bg-gradient-to-br from-[#06B6D4]/5 to-[#F97316]/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="aspect-square bg-gradient-to-br from-[#06B6D4]/20 to-[#F97316]/20 rounded-3xl flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-48 h-48 bg-[#06B6D4] rounded-full flex items-center justify-center shadow-2xl"
                >
                  <Home className="w-24 h-24 text-white" />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
                <span className="text-[#06B6D4]">Pet Hotel</span> Nyaman & Aman
              </h2>
              <p className="text-gray-600 mb-8">
                Tinggalkan sahabat berbulu Anda dengan tenang. Kami jaga dengan penuh kasih sayang.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "Kandang AC dengan CCTV 24 jam",
                  "Makan 2x sehari (premium food)",
                  "Playtime 2x sehari",
                  "Update foto harian via WhatsApp",
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-[#06B6D4]" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                <h4 className="font-semibold text-[#1C1917] mb-3">Harga per Malam</h4>
                <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                    <Dog className="w-6 h-6 text-[#F97316]" />
                    <span className="font-bold text-[#F97316]">Rp 150.000</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Cat className="w-6 h-6 text-[#84CC16]" />
                    <span className="font-bold text-[#84CC16]">Rp 100.000</span>
                  </div>
                </div>
              </div>

              <Link href="/pet-hotel">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#06B6D4] text-white font-semibold rounded-full hover:bg-[#0891B2] transition-colors"
                >
                  Lihat Pet Hotel
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              Apa Kata <span className="text-[#F97316]">Pelanggan</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Testimoni dari pelanggan setia kami
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBEB] p-6 rounded-2xl"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#F97316] fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">&ldquo;{testimonial.text}&rdquo;</p>
                <div>
                  <p className="font-semibold text-[#1C1917]">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.pet}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#F97316] to-[#EA580C]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Siap Memanjakan Sahabat Berbulu Anda?
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Booking layanan grooming atau pet hotel sekarang. Kami siap melayani dengan sepenuh hati!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-[#F97316] font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                  Booking Sekarang
                </motion.button>
              </Link>
              <Link href="/kontak">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-transparent text-white font-semibold rounded-full border-2 border-white hover:bg-white/10 transition-all"
                >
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
