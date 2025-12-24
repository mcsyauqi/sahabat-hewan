"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Home,
  Dog,
  Cat,
  CheckCircle,
  Camera,
  Utensils,
  Wind,
  Heart,
  Clock,
  Shield,
  Wifi,
  Sun,
  MessageCircle,
  Star,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Wind,
    title: "Kandang Ber-AC",
    desc: "Suhu ruangan nyaman dan terkontrol 24 jam",
  },
  {
    icon: Camera,
    title: "CCTV 24 Jam",
    desc: "Pengawasan keamanan terus menerus",
  },
  {
    icon: Utensils,
    title: "Premium Food",
    desc: "Makanan berkualitas 2x sehari",
  },
  {
    icon: Sun,
    title: "Playtime",
    desc: "Waktu bermain 2x sehari",
  },
  {
    icon: MessageCircle,
    title: "Update Harian",
    desc: "Foto & video via WhatsApp setiap hari",
  },
  {
    icon: Heart,
    title: "Perawatan Penuh Kasih",
    desc: "Staff yang sayang binatang",
  },
];

const roomTypes = [
  {
    name: "Standard Room",
    description: "Kamar nyaman untuk pet dengan ukuran standar",
    size: "60 x 45 cm",
    features: ["AC", "Tempat tidur empuk", "Mainan", "Makan 2x sehari"],
    dogPrice: 150000,
    catPrice: 100000,
    color: "from-[#06B6D4] to-[#0891B2]",
  },
  {
    name: "Deluxe Room",
    description: "Kamar lebih luas dengan fasilitas premium",
    size: "90 x 60 cm",
    features: ["Semua fasilitas Standard", "Ruang lebih luas", "Premium food", "Extra playtime"],
    dogPrice: 200000,
    catPrice: 150000,
    color: "from-[#F97316] to-[#EA580C]",
    popular: true,
  },
  {
    name: "VIP Suite",
    description: "Suite mewah untuk pet kesayangan",
    size: "120 x 90 cm",
    features: ["Semua fasilitas Deluxe", "Private room", "Grooming basic", "Video call"],
    dogPrice: 300000,
    catPrice: 250000,
    color: "from-[#8B5CF6] to-[#7C3AED]",
  },
];

const rules = [
  "Pet harus sudah divaksin lengkap",
  "Membawa buku vaksin saat check-in",
  "Membawa makanan sendiri (opsional)",
  "Tidak menerima pet yang sedang sakit",
  "Check-in sebelum jam 19:00",
  "Pembayaran di muka",
];

export default function PetHotelPage() {
  return (
    <div className="pt-16 min-h-screen bg-[#FFFBEB]">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#06B6D4] to-[#0891B2] py-16 relative overflow-hidden">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute right-10 top-10 w-32 h-32 bg-white/10 rounded-full"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute left-10 bottom-10 w-24 h-24 bg-white/10 rounded-full"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6 shadow-lg"
          >
            <Home className="w-10 h-10 text-[#06B6D4]" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Pet Hotel
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/90 max-w-2xl mx-auto text-lg"
          >
            Tempat menginap nyaman dan aman untuk sahabat berbulu Anda saat Anda bepergian
          </motion.p>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              Fasilitas <span className="text-[#06B6D4]">Unggulan</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami menyediakan fasilitas terbaik untuk kenyamanan pet Anda
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBEB] p-6 rounded-2xl text-center"
              >
                <div className="w-14 h-14 bg-[#06B6D4]/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-[#06B6D4]" />
                </div>
                <h3 className="font-semibold text-[#1C1917] mb-1 text-sm">{feature.title}</h3>
                <p className="text-xs text-gray-500">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Types */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              Pilihan <span className="text-[#06B6D4]">Kamar</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Berbagai tipe kamar sesuai kebutuhan dan budget Anda
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {roomTypes.map((room, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all ${
                  room.popular ? "ring-2 ring-[#F97316]" : ""
                }`}
              >
                {room.popular && (
                  <div className="absolute top-4 right-4 bg-[#F97316] text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                    BEST VALUE
                  </div>
                )}
                <div className={`h-32 bg-gradient-to-r ${room.color} flex items-center justify-center`}>
                  <Home className="w-16 h-16 text-white/80" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#1C1917] mb-2">{room.name}</h3>
                  <p className="text-gray-500 text-sm mb-4">{room.description}</p>
                  <p className="text-sm text-[#06B6D4] font-medium mb-4">Ukuran: {room.size}</p>

                  <div className="space-y-2 mb-6">
                    {room.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-[#84CC16]" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 mb-4">
                    <p className="text-sm text-gray-500 mb-3">Harga per malam:</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1 text-sm">
                          <Dog className="w-4 h-4 text-[#F97316]" /> Anjing
                        </span>
                        <span className="font-bold text-[#F97316]">
                          Rp {room.dogPrice.toLocaleString("id-ID")}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1 text-sm">
                          <Cat className="w-4 h-4 text-[#84CC16]" /> Kucing
                        </span>
                        <span className="font-bold text-[#84CC16]">
                          Rp {room.catPrice.toLocaleString("id-ID")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link href="/booking">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full py-3 rounded-full font-semibold transition-all flex items-center justify-center gap-2 ${
                        room.popular
                          ? "bg-[#F97316] text-white hover:bg-[#EA580C]"
                          : "bg-[#06B6D4] text-white hover:bg-[#0891B2]"
                      }`}
                    >
                      Booking Sekarang
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rules */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              Syarat & <span className="text-[#06B6D4]">Ketentuan</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#FFFBEB] rounded-3xl p-8"
          >
            <div className="grid md:grid-cols-2 gap-4">
              {rules.map((rule, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 bg-[#06B6D4] text-white rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                    {index + 1}
                  </div>
                  <span className="text-gray-700">{rule}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 md:p-12 text-center shadow-lg"
          >
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-[#F97316] fill-current" />
              ))}
            </div>
            <p className="text-xl text-gray-700 mb-6 italic">
              &ldquo;Pet hotel yang sangat recommended! Kucing saya betah banget, dapat update foto setiap hari.
              Staff-nya ramah dan perhatian. Pasti balik lagi!&rdquo;
            </p>
            <div>
              <p className="font-semibold text-[#1C1917]">Dewi Lestari</p>
              <p className="text-sm text-gray-500">Pemilik Mochi (Persian Cat)</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#06B6D4] to-[#0891B2] rounded-3xl p-8 md:p-12 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">Mau Titip Pet Anda?</h2>
            <p className="text-white/90 mb-8 max-w-xl mx-auto">
              Booking sekarang dan nikmati ketenangan saat bepergian, pet Anda aman bersama kami
            </p>
            <Link href="/booking">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-[#06B6D4] font-bold rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Booking Pet Hotel
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
