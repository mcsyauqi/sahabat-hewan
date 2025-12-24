"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera, Heart, Dog, Cat, Scissors, Home } from "lucide-react";

const categories = [
  { id: "all", name: "Semua", icon: Camera },
  { id: "grooming", name: "Grooming", icon: Scissors },
  { id: "hotel", name: "Pet Hotel", icon: Home },
  { id: "dogs", name: "Anjing", icon: Dog },
  { id: "cats", name: "Kucing", icon: Cat },
];

const gallery = [
  { id: 1, category: "grooming", emoji: "🐕", title: "Golden Retriever After Spa", desc: "Full grooming + spa treatment" },
  { id: 2, category: "grooming", emoji: "🐱", title: "Persian Cat Grooming", desc: "Potong bulu dan mandi" },
  { id: 3, category: "hotel", emoji: "🏠", title: "Deluxe Room", desc: "Kamar deluxe nyaman ber-AC" },
  { id: 4, category: "dogs", emoji: "🐕", title: "Happy Shiba", desc: "Bermain di play area" },
  { id: 5, category: "cats", emoji: "🐱", title: "British Shorthair", desc: "Tidur nyenyak di pet hotel" },
  { id: 6, category: "grooming", emoji: "🛁", title: "Bath Time", desc: "Mandi dengan shampoo premium" },
  { id: 7, category: "hotel", emoji: "🐕", title: "Playtime", desc: "Waktu bermain sore hari" },
  { id: 8, category: "dogs", emoji: "🐕", title: "Pomeranian", desc: "Hasil grooming fresh" },
  { id: 9, category: "cats", emoji: "🐱", title: "Maine Coon", desc: "Spa treatment selesai" },
  { id: 10, category: "grooming", emoji: "✂️", title: "Precision Cut", desc: "Potong bulu oleh groomer ahli" },
  { id: 11, category: "hotel", emoji: "😴", title: "Sweet Dreams", desc: "Tidur nyenyak di VIP Suite" },
  { id: 12, category: "dogs", emoji: "🐕", title: "Corgi Smile", desc: "Happy setelah grooming" },
  { id: 13, category: "cats", emoji: "🐱", title: "Ragdoll Beauty", desc: "Bulu mulus setelah spa" },
  { id: 14, category: "grooming", emoji: "💅", title: "Nail Trim", desc: "Potong kuku dengan hati-hati" },
  { id: 15, category: "hotel", emoji: "🍽️", title: "Mealtime", desc: "Makan dengan lahap" },
  { id: 16, category: "dogs", emoji: "🐕", title: "Husky Fresh", desc: "Fresh dan wangi" },
];

export default function GaleriPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredGallery = gallery.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  );

  const currentIndex = selectedImage !== null
    ? filteredGallery.findIndex((item) => item.id === selectedImage)
    : -1;

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedImage(filteredGallery[currentIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (currentIndex < filteredGallery.length - 1) {
      setSelectedImage(filteredGallery[currentIndex + 1].id);
    }
  };

  const selectedItem = gallery.find((item) => item.id === selectedImage);

  return (
    <div className="pt-16 min-h-screen bg-[#FFFBEB]">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#F97316] to-[#84CC16] py-16 relative overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute right-20 top-10 w-32 h-32 bg-white/10 rounded-full"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6 shadow-lg"
          >
            <Camera className="w-10 h-10 text-[#F97316]" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Galeri
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/90 max-w-2xl mx-auto text-lg"
          >
            Lihat momen-momen bahagia pet di Sahabat Hewan
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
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

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedImage(item.id)}
                className="relative aspect-square bg-white rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#F97316]/20 to-[#84CC16]/20 flex items-center justify-center text-7xl">
                  {item.emoji}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-white/80">{item.desc}</p>
                  </div>
                </div>
                <button className="absolute top-3 right-3 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-4 h-4 text-[#F97316]" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {currentIndex > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
            )}

            {currentIndex < filteredGallery.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            )}

            <motion.div
              key={selectedImage}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full"
            >
              <div className="aspect-square bg-gradient-to-br from-[#F97316]/20 to-[#84CC16]/20 flex items-center justify-center text-9xl">
                {selectedItem.emoji}
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#1C1917] mb-2">
                  {selectedItem.title}
                </h3>
                <p className="text-gray-600">{selectedItem.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
