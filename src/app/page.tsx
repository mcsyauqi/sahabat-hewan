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
  Clock,
  Award,
  Users,
  MapPin,
  Phone,
  Truck,
  CreditCard,
  Gift,
  Camera,
  MessageCircle,
  ThumbsUp,
  Stethoscope,
  Leaf,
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
  { name: "Makanan Anjing", icon: Dog, desc: "Royal Canin, Pedigree, dll", color: "bg-[#F97316]", href: "/produk?cat=dog-food" },
  { name: "Makanan Kucing", icon: Cat, desc: "Whiskas, Me-O, dll", color: "bg-[#84CC16]", href: "/produk?cat=cat-food" },
  { name: "Aksesoris", icon: Sparkles, desc: "Kalung, tali, baju, dll", color: "bg-[#06B6D4]", href: "/produk?cat=accessories" },
  { name: "Kandang & Tempat Tidur", icon: Home, desc: "Nyaman & berkualitas", color: "bg-[#F97316]", href: "/produk?cat=cage" },
  { name: "Mainan Pet", icon: Bone, desc: "Seru & aman", color: "bg-[#84CC16]", href: "/produk?cat=toys" },
  { name: "Kesehatan & Vitamin", icon: Heart, desc: "Untuk pet sehat", color: "bg-[#06B6D4]", href: "/produk?cat=health" },
];

const services = [
  {
    name: "Produk Lengkap",
    desc: "Makanan, aksesoris, dan kebutuhan pet berkualitas dari brand ternama",
    icon: ShoppingBag,
    color: "bg-[#F97316]",
    href: "/produk",
  },
  {
    name: "Grooming Profesional",
    desc: "Perawatan bulu oleh groomer berpengalaman dengan peralatan modern",
    icon: Scissors,
    color: "bg-[#84CC16]",
    href: "/grooming",
  },
  {
    name: "Pet Hotel 24 Jam",
    desc: "Tempat menginap nyaman dengan pengawasan CCTV dan update harian",
    icon: Home,
    color: "bg-[#06B6D4]",
    href: "/pet-hotel",
  },
];

const testimonials = [
  {
    name: "Budi Santoso",
    pet: "Pemilik Golden Retriever",
    text: "Groomer-nya ramah dan sabar. Anjing saya yang biasa takut jadi tenang. Hasilnya selalu memuaskan!",
    rating: 5,
    avatar: "🧔",
  },
  {
    name: "Siti Rahayu",
    pet: "Pemilik Persian Cat",
    text: "Pet hotel bersih dan terawat. Kucing saya betah banget. Staff-nya perhatian dan selalu update foto.",
    rating: 5,
    avatar: "👩",
  },
  {
    name: "Ahmad Fauzi",
    pet: "Pemilik Shiba Inu",
    text: "Produknya lengkap dan original. Harga bersaing dengan toko online. Pelayanan cepat dan ramah!",
    rating: 5,
    avatar: "👨",
  },
  {
    name: "Diana Putri",
    pet: "Pemilik Ragdoll Cat",
    text: "Sudah langganan 2 tahun. Spa treatment-nya bikin bulu kucing saya halus dan wangi tahan lama.",
    rating: 5,
    avatar: "👩‍🦰",
  },
  {
    name: "Rudi Hartono",
    pet: "Pemilik Corgi",
    text: "Pet hotel terbaik! Anjing saya happy banget, dapat video call setiap hari. Recommended!",
    rating: 5,
    avatar: "🧑",
  },
  {
    name: "Lisa Permata",
    pet: "Pemilik British Shorthair",
    text: "Grooming-nya detail banget, kuku dipotong rapi, telinga dibersihkan. Harga worth it!",
    rating: 5,
    avatar: "👱‍♀️",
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

const stats = [
  { number: "5000+", label: "Pet Terlayani", icon: Heart },
  { number: "8+", label: "Tahun Pengalaman", icon: Award },
  { number: "50+", label: "Brand Partner", icon: ShoppingBag },
  { number: "4.9", label: "Rating Google", icon: Star },
];

const whyChooseUs = [
  {
    icon: Award,
    title: "Berpengalaman",
    desc: "Lebih dari 8 tahun melayani ribuan pet dengan profesional",
  },
  {
    icon: Shield,
    title: "Aman & Terpercaya",
    desc: "Produk original dan layanan dengan standar keamanan tinggi",
  },
  {
    icon: ThumbsUp,
    title: "Kualitas Terjamin",
    desc: "Groomer tersertifikasi dan produk berkualitas premium",
  },
  {
    icon: Clock,
    title: "Layanan Cepat",
    desc: "Proses cepat tanpa mengorbankan kualitas hasil",
  },
  {
    icon: Users,
    title: "Staff Ramah",
    desc: "Tim yang sayang hewan dan selalu siap membantu",
  },
  {
    icon: Leaf,
    title: "Produk Ramah",
    desc: "Menggunakan produk yang aman dan tidak menyakiti pet",
  },
];

const brands = [
  "Royal Canin", "Pedigree", "Whiskas", "Pro Plan", "Me-O", "Friskies",
  "Dog Chow", "Cat Chow", "Science Diet", "Wellness", "Orijen", "Acana"
];

const promos = [
  {
    title: "Diskon 20%",
    desc: "Untuk grooming pertama kali",
    code: "NEWPET20",
    color: "from-[#F97316] to-[#EA580C]",
  },
  {
    title: "Gratis 1 Malam",
    desc: "Pet hotel 7 malam gratis 1",
    code: "STAY7FREE1",
    color: "from-[#84CC16] to-[#65A30D]",
  },
  {
    title: "Free Delivery",
    desc: "Belanja min. Rp 500.000",
    code: "FREEONGKIR",
    color: "from-[#06B6D4] to-[#0891B2]",
  },
];

const benefits = [
  { icon: Truck, title: "Gratis Ongkir", desc: "Area Jakarta" },
  { icon: CreditCard, title: "Cicilan 0%", desc: "Hingga 6 bulan" },
  { icon: Gift, title: "Poin Reward", desc: "Setiap transaksi" },
  { icon: Shield, title: "Garansi", desc: "Produk original" },
];

const faq = [
  {
    q: "Apakah harus booking dulu untuk grooming?",
    a: "Sangat disarankan untuk booking terlebih dahulu agar mendapat slot waktu yang diinginkan. Bisa booking via WhatsApp atau halaman Booking di website ini.",
  },
  {
    q: "Berapa lama proses grooming?",
    a: "Basic grooming sekitar 1-2 jam, Full grooming 2-3 jam, dan Spa treatment 3-4 jam tergantung ukuran dan kondisi bulu pet.",
  },
  {
    q: "Apakah pet hotel menyediakan makanan?",
    a: "Ya, kami menyediakan premium food 2x sehari. Namun jika pet Anda memiliki makanan khusus, boleh membawa sendiri.",
  },
  {
    q: "Apakah produk yang dijual original?",
    a: "100% original dan bergaransi. Kami hanya bekerja sama dengan distributor resmi brand-brand ternama.",
  },
];

const galleryPreview = [
  { emoji: "🐕", title: "Golden After Spa" },
  { emoji: "🐱", title: "Persian Grooming" },
  { emoji: "🐕", title: "Happy Shiba" },
  { emoji: "🐱", title: "British Shorthair" },
  { emoji: "🐕", title: "Corgi Fresh" },
  { emoji: "🐱", title: "Maine Coon Beauty" },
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

      {/* Benefits Bar */}
      <section className="bg-[#1C1917] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 justify-center"
              >
                <benefit.icon className="w-6 h-6 text-[#F97316]" />
                <div>
                  <p className="text-white font-semibold text-sm">{benefit.title}</p>
                  <p className="text-gray-400 text-xs">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="py-16 bg-gradient-to-r from-[#F97316] to-[#EA580C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center text-white"
              >
                <stat.icon className="w-10 h-10 mx-auto mb-3 opacity-80" />
                <motion.p
                  className="text-4xl sm:text-5xl font-bold mb-1"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  {stat.number}
                </motion.p>
                <p className="text-white/80 text-sm">{stat.label}</p>
              </motion.div>
            ))}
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
              <Link key={index} href={category.href}>
                <motion.div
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
              </Link>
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

      {/* Promo Section */}
      <section className="py-16 bg-[#FFFBEB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              Promo <span className="text-[#F97316]">Spesial</span>
            </h2>
            <p className="text-gray-600">Jangan lewatkan penawaran menarik dari kami!</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {promos.map((promo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className={`bg-gradient-to-r ${promo.color} p-6 rounded-2xl text-white relative overflow-hidden`}
              >
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/10 rounded-full" />
                <Gift className="w-10 h-10 mb-4" />
                <h3 className="text-2xl font-bold mb-2">{promo.title}</h3>
                <p className="text-white/90 mb-4">{promo.desc}</p>
                <div className="bg-white/20 px-4 py-2 rounded-lg inline-block">
                  <span className="font-mono font-bold">{promo.code}</span>
                </div>
              </motion.div>
            ))}
          </div>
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
              Layanan terbaik untuk kesayangan Anda dengan standar profesional
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link key={index} href={service.href}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all cursor-pointer group"
                >
                  <div className={`w-16 h-16 ${service.color} rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1917] mb-3 group-hover:text-[#F97316] transition-colors">{service.name}</h3>
                  <p className="text-gray-600 mb-4">{service.desc}</p>
                  <span className="inline-flex items-center gap-2 text-[#F97316] font-medium text-sm group-hover:gap-3 transition-all">
                    Selengkapnya <ArrowRight className="w-4 h-4" />
                  </span>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              Mengapa <span className="text-[#F97316]">Memilih Kami?</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kepercayaan ribuan pelanggan adalah bukti komitmen kami
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBEB] p-6 rounded-2xl text-center hover:shadow-lg transition-all"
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

      {/* Grooming Preview */}
      <section className="py-20 bg-[#FFFBEB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#84CC16] font-semibold text-sm uppercase tracking-wider">Layanan Grooming</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4 mt-2">
                Layanan <span className="text-[#84CC16]">Grooming</span> Profesional
              </h2>
              <p className="text-gray-600 mb-8">
                Tim groomer kami berpengalaman menangani berbagai jenis anjing dan kucing.
                Dengan peralatan modern dan produk berkualitas untuk hasil terbaik.
              </p>

              <div className="space-y-4">
                {groomingServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm hover:shadow-md transition-shadow"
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

              <div className="flex gap-4 mt-8">
                <Link href="/grooming">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#84CC16] text-white font-semibold rounded-full hover:bg-[#65A30D] transition-colors"
                  >
                    Lihat Detail Grooming
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <Link href="/booking">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#84CC16] text-[#84CC16] font-semibold rounded-full hover:bg-[#84CC16]/10 transition-colors"
                  >
                    Booking Sekarang
                  </motion.button>
                </Link>
              </div>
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
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-1/2 -left-4 bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
              >
                <Stethoscope className="w-5 h-5 text-[#84CC16]" />
                <span className="text-sm font-medium">Higienis</span>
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
              <div className="aspect-square bg-gradient-to-br from-[#06B6D4]/20 to-[#F97316]/20 rounded-3xl flex items-center justify-center relative">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="w-48 h-48 bg-[#06B6D4] rounded-full flex items-center justify-center shadow-2xl"
                >
                  <Home className="w-24 h-24 text-white" />
                </motion.div>
                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-16 right-16 text-5xl"
                >
                  🐕
                </motion.div>
                <motion.div
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute bottom-16 left-16 text-5xl"
                >
                  🐱
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <span className="text-[#06B6D4] font-semibold text-sm uppercase tracking-wider">Pet Hotel</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4 mt-2">
                <span className="text-[#06B6D4]">Pet Hotel</span> Nyaman & Aman
              </h2>
              <p className="text-gray-600 mb-8">
                Tinggalkan sahabat berbulu Anda dengan tenang. Kami jaga dengan penuh kasih sayang
                dan fasilitas premium untuk kenyamanan mereka.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  { text: "Kandang AC dengan CCTV 24 jam", icon: Shield },
                  { text: "Makan 2x sehari (premium food)", icon: Heart },
                  { text: "Playtime 2x sehari", icon: Sparkles },
                  { text: "Update foto harian via WhatsApp", icon: Camera },
                  { text: "Staff berpengalaman 24 jam", icon: Users },
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-sm"
                  >
                    <div className="w-10 h-10 bg-[#06B6D4]/10 rounded-lg flex items-center justify-center">
                      <feature.icon className="w-5 h-5 text-[#06B6D4]" />
                    </div>
                    <span className="text-gray-700">{feature.text}</span>
                  </motion.div>
                ))}
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
                <h4 className="font-semibold text-[#1C1917] mb-3">Harga per Malam</h4>
                <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                    <Dog className="w-6 h-6 text-[#F97316]" />
                    <div>
                      <span className="font-bold text-[#F97316]">Rp 150.000</span>
                      <span className="text-xs text-gray-500 ml-1">/ malam</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Cat className="w-6 h-6 text-[#84CC16]" />
                    <div>
                      <span className="font-bold text-[#84CC16]">Rp 100.000</span>
                      <span className="text-xs text-gray-500 ml-1">/ malam</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Link href="/pet-hotel">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#06B6D4] text-white font-semibold rounded-full hover:bg-[#0891B2] transition-colors"
                  >
                    Lihat Pet Hotel
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                <Link href="/booking">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#06B6D4] text-[#06B6D4] font-semibold rounded-full hover:bg-[#06B6D4]/10 transition-colors"
                  >
                    Booking Sekarang
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              <span className="text-[#F97316]">Galeri</span> Kami
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Lihat momen-momen bahagia pet di Sahabat Hewan
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {galleryPreview.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="aspect-square bg-gradient-to-br from-[#F97316]/10 to-[#84CC16]/10 rounded-2xl flex items-center justify-center text-5xl cursor-pointer hover:shadow-lg transition-all"
              >
                {item.emoji}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link href="/galeri">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#F97316] text-white font-semibold rounded-full hover:bg-[#EA580C] transition-colors"
              >
                <Camera className="w-5 h-5" />
                Lihat Semua Galeri
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Brand Partners */}
      <section className="py-16 bg-[#FFFBEB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-2xl font-bold text-[#1C1917] mb-2">Brand Partner Kami</h2>
            <p className="text-gray-600 text-sm">Hanya produk original dari brand ternama</p>
          </motion.div>

          <div className="relative overflow-hidden">
            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="flex gap-8 whitespace-nowrap"
            >
              {[...brands, ...brands].map((brand, index) => (
                <div
                  key={index}
                  className="bg-white px-8 py-4 rounded-xl shadow-sm text-gray-700 font-semibold"
                >
                  {brand}
                </div>
              ))}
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
              Testimoni dari pelanggan setia kami yang sudah merasakan layanan terbaik
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#FFFBEB] p-6 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#F97316] fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#F97316]/10 rounded-full flex items-center justify-center text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-[#1C1917]">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.pet}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#FFFBEB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
              Pertanyaan <span className="text-[#F97316]">Umum</span>
            </h2>
            <p className="text-gray-600">Jawaban untuk pertanyaan yang sering ditanyakan</p>
          </motion.div>

          <div className="space-y-4">
            {faq.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm"
              >
                <h3 className="font-semibold text-[#1C1917] mb-2 flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
                  {item.q}
                </h3>
                <p className="text-gray-600 ml-8">{item.a}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <p className="text-gray-600 mb-4">Masih ada pertanyaan?</p>
            <Link href="/kontak">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#F97316] text-white font-semibold rounded-full hover:bg-[#EA580C] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Hubungi Kami
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1C1917] mb-4">
                Kunjungi <span className="text-[#F97316]">Toko Kami</span>
              </h2>
              <p className="text-gray-600 mb-8">
                Datang langsung ke toko kami untuk melihat produk dan konsultasi gratis dengan tim kami.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#F97316]/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-[#F97316]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1C1917]">Alamat</h4>
                    <p className="text-gray-600">Jl. Hewan Bahagia No. 123, Kebayoran Baru, Jakarta Selatan 12160</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#84CC16]/10 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6 text-[#84CC16]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1C1917]">Jam Operasional</h4>
                    <p className="text-gray-600">Senin - Minggu: 08:00 - 21:00 WIB</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#06B6D4]/10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-[#06B6D4]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#1C1917]">Telepon / WhatsApp</h4>
                    <p className="text-gray-600">0812-3456-7890</p>
                  </div>
                </div>
              </div>

              <Link href="/kontak">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#F97316] text-white font-semibold rounded-full hover:bg-[#EA580C] transition-colors"
                >
                  Lihat Peta Lokasi
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#F97316]/10 to-[#84CC16]/10 rounded-3xl aspect-video flex items-center justify-center"
            >
              <div className="text-center">
                <MapPin className="w-16 h-16 text-[#F97316] mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Sahabat Hewan Pet Shop</p>
                <p className="text-gray-500 text-sm">Jakarta Selatan</p>
              </div>
            </motion.div>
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
            <p className="mt-6 text-white/60 text-sm">
              Atau chat langsung via WhatsApp: 0812-3456-7890
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
