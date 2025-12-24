"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Scissors,
  Sparkles,
  Dog,
  Cat,
  CheckCircle,
  Clock,
  Shield,
  Star,
  ArrowRight,
  Droplets,
  Heart,
  Leaf,
} from "lucide-react";

const groomingPackages = [
  {
    name: "Basic Grooming",
    icon: Droplets,
    description: "Perawatan dasar untuk kebersihan pet Anda",
    features: [
      "Mandi dengan shampoo premium",
      "Blow dry profesional",
      "Potong kuku",
      "Bersihkan telinga luar",
      "Sisir bulu",
    ],
    dogPrice: 75000,
    catPrice: 65000,
    duration: "1-2 jam",
    color: "from-[#06B6D4] to-[#0891B2]",
    popular: false,
  },
  {
    name: "Full Grooming",
    icon: Scissors,
    description: "Perawatan lengkap termasuk potong bulu",
    features: [
      "Semua layanan Basic Grooming",
      "Potong bulu sesuai breed",
      "Deep cleaning telinga",
      "Sikat gigi",
      "Parfum tahan lama",
    ],
    dogPrice: 150000,
    catPrice: 100000,
    duration: "2-3 jam",
    color: "from-[#84CC16] to-[#65A30D]",
    popular: true,
  },
  {
    name: "Spa Treatment",
    icon: Sparkles,
    description: "Pengalaman spa mewah untuk pet kesayangan",
    features: [
      "Semua layanan Full Grooming",
      "Spa aromatherapy",
      "Massage relaksasi",
      "Masker bulu premium",
      "Vitamin bulu",
    ],
    dogPrice: 250000,
    catPrice: 180000,
    duration: "3-4 jam",
    color: "from-[#F97316] to-[#EA580C]",
    popular: false,
  },
  {
    name: "Medicated Bath",
    icon: Heart,
    description: "Khusus untuk kulit bermasalah",
    features: [
      "Konsultasi kondisi kulit",
      "Shampoo medicated",
      "Treatment anti jamur/kutu",
      "Obat topikal",
      "Follow-up gratis",
    ],
    dogPrice: 200000,
    catPrice: 200000,
    duration: "2-3 jam",
    color: "from-[#8B5CF6] to-[#7C3AED]",
    popular: false,
  },
];

const benefits = [
  {
    icon: Shield,
    title: "Produk Premium",
    desc: "Menggunakan shampoo dan produk berkualitas tinggi",
  },
  {
    icon: Star,
    title: "Groomer Profesional",
    desc: "Tim berpengalaman menangani berbagai jenis pet",
  },
  {
    icon: Clock,
    title: "Tepat Waktu",
    desc: "Proses cepat tanpa mengorbankan kualitas",
  },
  {
    icon: Leaf,
    title: "Ramah & Aman",
    desc: "Pendekatan gentle untuk pet yang sensitif",
  },
];

export default function GroomingPage() {
  return (
    <div className="pt-16 min-h-screen bg-[#FFFBEB]">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#84CC16] to-[#65A30D] py-16 relative overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -right-20 -top-20 w-64 h-64 bg-white/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -left-20 -bottom-20 w-48 h-48 bg-white/10 rounded-full"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6 shadow-lg"
          >
            <Scissors className="w-10 h-10 text-[#84CC16]" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Layanan Grooming
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/90 max-w-2xl mx-auto text-lg"
          >
            Perawatan profesional untuk menjaga penampilan dan kesehatan sahabat berbulu Anda
          </motion.p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 bg-[#84CC16]/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <benefit.icon className="w-7 h-7 text-[#84CC16]" />
                </div>
                <h3 className="font-semibold text-[#1C1917] mb-1">{benefit.title}</h3>
                <p className="text-sm text-gray-500">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              Pilih <span className="text-[#84CC16]">Paket</span> Grooming
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Berbagai pilihan paket sesuai kebutuhan pet Anda
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {groomingPackages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all ${
                  pkg.popular ? "ring-2 ring-[#84CC16]" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#84CC16] text-white text-xs font-bold px-4 py-1 rounded-full">
                    POPULER
                  </div>
                )}
                <div
                  className={`w-14 h-14 bg-gradient-to-br ${pkg.color} rounded-2xl mb-4 flex items-center justify-center`}
                >
                  <pkg.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#1C1917] mb-2">{pkg.name}</h3>
                <p className="text-gray-500 text-sm mb-4">{pkg.description}</p>

                <div className="space-y-2 mb-6">
                  {pkg.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-[#84CC16] shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <Clock className="w-4 h-4" />
                    <span>Durasi: {pkg.duration}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-sm">
                        <Dog className="w-4 h-4 text-[#F97316]" /> Anjing
                      </span>
                      <span className="font-bold text-[#F97316]">
                        Rp {pkg.dogPrice.toLocaleString("id-ID")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-sm">
                        <Cat className="w-4 h-4 text-[#84CC16]" /> Kucing
                      </span>
                      <span className="font-bold text-[#84CC16]">
                        Rp {pkg.catPrice.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>
                </div>

                <Link href="/booking">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full py-3 rounded-full font-semibold transition-all flex items-center justify-center gap-2 ${
                      pkg.popular
                        ? "bg-[#84CC16] text-white hover:bg-[#65A30D]"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Booking Sekarang
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              Proses <span className="text-[#84CC16]">Grooming</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: 1, title: "Booking", desc: "Pilih jadwal dan paket grooming" },
              { step: 2, title: "Check-in", desc: "Antar pet ke lokasi kami" },
              { step: 3, title: "Grooming", desc: "Proses perawatan oleh tim ahli" },
              { step: 4, title: "Jemput", desc: "Pet siap dijemput dengan tampilan baru" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center relative"
              >
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-[#84CC16]/30" />
                )}
                <div className="w-16 h-16 bg-[#84CC16] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4 relative z-10">
                  {item.step}
                </div>
                <h3 className="font-semibold text-[#1C1917] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#84CC16] to-[#65A30D] rounded-3xl p-8 md:p-12 text-center text-white"
          >
            <h2 className="text-3xl font-bold mb-4">Siap Booking Grooming?</h2>
            <p className="text-white/90 mb-8 max-w-xl mx-auto">
              Jadwalkan grooming sekarang dan dapatkan penampilan terbaik untuk pet kesayangan Anda
            </p>
            <Link href="/booking">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-[#84CC16] font-bold rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Booking Sekarang
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
