"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Dog,
  Cat,
  Scissors,
  Home,
  User,
  Phone,
  MessageSquare,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

type ServiceType = "grooming" | "hotel" | null;
type PetType = "dog" | "cat" | null;

const groomingPackages = [
  { id: "basic", name: "Basic Grooming", dogPrice: 75000, catPrice: 65000 },
  { id: "full", name: "Full Grooming", dogPrice: 150000, catPrice: 100000 },
  { id: "spa", name: "Spa Treatment", dogPrice: 250000, catPrice: 180000 },
  { id: "medicated", name: "Medicated Bath", dogPrice: 200000, catPrice: 200000 },
];

const hotelRooms = [
  { id: "standard", name: "Standard Room", dogPrice: 150000, catPrice: 100000 },
  { id: "deluxe", name: "Deluxe Room", dogPrice: 200000, catPrice: 150000 },
  { id: "vip", name: "VIP Suite", dogPrice: 300000, catPrice: 250000 },
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [serviceType, setServiceType] = useState<ServiceType>(null);
  const [petType, setPetType] = useState<PetType>(null);
  const [selectedPackage, setSelectedPackage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    petName: "",
    date: "",
    time: "",
    notes: "",
    nights: 1,
  });

  const packages = serviceType === "grooming" ? groomingPackages : hotelRooms;
  const selectedPkg = packages.find((p) => p.id === selectedPackage);
  const price = selectedPkg
    ? petType === "dog"
      ? selectedPkg.dogPrice
      : selectedPkg.catPrice
    : 0;
  const totalPrice = serviceType === "hotel" ? price * formData.nights : price;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const message = `
*BOOKING SAHABAT HEWAN*
------------------------
Layanan: ${serviceType === "grooming" ? "Grooming" : "Pet Hotel"}
Paket: ${selectedPkg?.name}
Jenis Pet: ${petType === "dog" ? "Anjing" : "Kucing"}
${serviceType === "hotel" ? `Durasi: ${formData.nights} malam` : ""}

*Data Pemilik*
Nama: ${formData.name}
No. HP: ${formData.phone}
Nama Pet: ${formData.petName}

*Jadwal*
Tanggal: ${formData.date}
${serviceType === "grooming" ? `Jam: ${formData.time}` : ""}

*Catatan:*
${formData.notes || "-"}

*Total: Rp ${totalPrice.toLocaleString("id-ID")}*
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/6281234567890?text=${encodedMessage}`, "_blank");
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return serviceType !== null;
      case 2:
        return petType !== null && selectedPackage !== "";
      case 3:
        return (
          formData.name !== "" &&
          formData.phone !== "" &&
          formData.petName !== "" &&
          formData.date !== "" &&
          (serviceType === "hotel" || formData.time !== "")
        );
      default:
        return false;
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-[#FFFBEB]">
      {/* Header */}
      <section className="bg-gradient-to-r from-[#F97316] to-[#EA580C] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6 shadow-lg"
          >
            <Calendar className="w-10 h-10 text-[#F97316]" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-4"
          >
            Booking Online
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/90 max-w-2xl mx-auto"
          >
            Reservasi layanan grooming atau pet hotel dengan mudah
          </motion.p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Steps */}
        <div className="flex justify-between mb-12 relative">
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200">
            <motion.div
              className="h-full bg-[#F97316]"
              initial={{ width: "0%" }}
              animate={{ width: `${((step - 1) / 2) * 100}%` }}
            />
          </div>
          {[1, 2, 3].map((s) => (
            <div key={s} className="relative z-10 flex flex-col items-center">
              <motion.div
                animate={{
                  backgroundColor: step >= s ? "#F97316" : "#E5E7EB",
                  scale: step === s ? 1.1 : 1,
                }}
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
              >
                {step > s ? <CheckCircle className="w-5 h-5" /> : s}
              </motion.div>
              <span className="text-sm mt-2 text-gray-600">
                {s === 1 ? "Pilih Layanan" : s === 2 ? "Detail" : "Data Diri"}
              </span>
            </div>
          ))}
        </div>

        {/* Step 1: Choose Service */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-[#1C1917] mb-6 text-center">
              Pilih Layanan
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setServiceType("grooming")}
                className={`p-8 rounded-3xl text-left transition-all ${
                  serviceType === "grooming"
                    ? "bg-[#84CC16] text-white shadow-lg"
                    : "bg-white hover:shadow-lg"
                }`}
              >
                <Scissors
                  className={`w-12 h-12 mb-4 ${
                    serviceType === "grooming" ? "text-white" : "text-[#84CC16]"
                  }`}
                />
                <h3 className="text-xl font-bold mb-2">Grooming</h3>
                <p className={serviceType === "grooming" ? "text-white/80" : "text-gray-500"}>
                  Mandi, potong bulu, dan perawatan lainnya
                </p>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setServiceType("hotel")}
                className={`p-8 rounded-3xl text-left transition-all ${
                  serviceType === "hotel"
                    ? "bg-[#06B6D4] text-white shadow-lg"
                    : "bg-white hover:shadow-lg"
                }`}
              >
                <Home
                  className={`w-12 h-12 mb-4 ${
                    serviceType === "hotel" ? "text-white" : "text-[#06B6D4]"
                  }`}
                />
                <h3 className="text-xl font-bold mb-2">Pet Hotel</h3>
                <p className={serviceType === "hotel" ? "text-white/80" : "text-gray-500"}>
                  Tempat menginap nyaman untuk pet Anda
                </p>
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Pet Type & Package */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-[#1C1917] mb-6 text-center">
              Jenis Pet & Paket
            </h2>

            {/* Pet Type */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Jenis Pet
              </label>
              <div className="grid grid-cols-2 gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPetType("dog")}
                  className={`p-4 rounded-2xl flex items-center gap-3 transition-all ${
                    petType === "dog"
                      ? "bg-[#F97316] text-white shadow-lg"
                      : "bg-white hover:shadow-md"
                  }`}
                >
                  <Dog className="w-8 h-8" />
                  <span className="font-semibold">Anjing</span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPetType("cat")}
                  className={`p-4 rounded-2xl flex items-center gap-3 transition-all ${
                    petType === "cat"
                      ? "bg-[#84CC16] text-white shadow-lg"
                      : "bg-white hover:shadow-md"
                  }`}
                >
                  <Cat className="w-8 h-8" />
                  <span className="font-semibold">Kucing</span>
                </motion.button>
              </div>
            </div>

            {/* Package Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Pilih Paket
              </label>
              <div className="space-y-3">
                {packages.map((pkg) => (
                  <motion.button
                    key={pkg.id}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setSelectedPackage(pkg.id)}
                    className={`w-full p-4 rounded-2xl flex items-center justify-between transition-all ${
                      selectedPackage === pkg.id
                        ? "bg-[#F97316] text-white shadow-lg"
                        : "bg-white hover:shadow-md"
                    }`}
                  >
                    <span className="font-semibold">{pkg.name}</span>
                    <span className="font-bold">
                      Rp{" "}
                      {(petType === "dog" ? pkg.dogPrice : pkg.catPrice).toLocaleString(
                        "id-ID"
                      )}
                      {serviceType === "hotel" && "/malam"}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Nights (for hotel) */}
            {serviceType === "hotel" && (
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Jumlah Malam
                </label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() =>
                      setFormData((prev) => ({
                        ...prev,
                        nights: Math.max(1, prev.nights - 1),
                      }))
                    }
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl font-bold hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="text-2xl font-bold w-12 text-center">
                    {formData.nights}
                  </span>
                  <button
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, nights: prev.nights + 1 }))
                    }
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl font-bold hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Price Summary */}
            {selectedPackage && petType && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-4 rounded-2xl"
              >
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total</span>
                  <span className="text-2xl font-bold text-[#F97316]">
                    Rp {totalPrice.toLocaleString("id-ID")}
                  </span>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Step 3: Personal Data */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-2xl font-bold text-[#1C1917] mb-6 text-center">
              Data Diri & Jadwal
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Nama Pemilik
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 outline-none transition-all"
                  placeholder="Masukkan nama Anda"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  No. WhatsApp
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 outline-none transition-all"
                  placeholder="08xxxxxxxxxx"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {petType === "dog" ? (
                    <Dog className="w-4 h-4 inline mr-2" />
                  ) : (
                    <Cat className="w-4 h-4 inline mr-2" />
                  )}
                  Nama Pet
                </label>
                <input
                  type="text"
                  name="petName"
                  value={formData.petName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 outline-none transition-all"
                  placeholder="Nama pet Anda"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Tanggal {serviceType === "hotel" ? "Check-in" : "Grooming"}
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 outline-none transition-all"
                />
              </div>

              {serviceType === "grooming" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Jam
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, time: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 outline-none transition-all"
                  >
                    <option value="">Pilih jam</option>
                    <option value="09:00">09:00</option>
                    <option value="10:00">10:00</option>
                    <option value="11:00">11:00</option>
                    <option value="13:00">13:00</option>
                    <option value="14:00">14:00</option>
                    <option value="15:00">15:00</option>
                    <option value="16:00">16:00</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-2" />
                  Catatan (Opsional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/20 outline-none transition-all resize-none"
                  placeholder="Informasi tambahan tentang pet Anda..."
                />
              </div>
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-2xl mt-6"
            >
              <h3 className="font-bold text-[#1C1917] mb-4">Ringkasan Booking</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Layanan</span>
                  <span className="font-medium">
                    {serviceType === "grooming" ? "Grooming" : "Pet Hotel"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Paket</span>
                  <span className="font-medium">{selectedPkg?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Jenis Pet</span>
                  <span className="font-medium">
                    {petType === "dog" ? "Anjing" : "Kucing"}
                  </span>
                </div>
                {serviceType === "hotel" && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Durasi</span>
                    <span className="font-medium">{formData.nights} malam</span>
                  </div>
                )}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="font-bold text-[#F97316]">
                      Rp {totalPrice.toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          {step > 1 && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-full hover:bg-gray-200 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Kembali
            </motion.button>
          )}
          {step < 3 ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => canProceed() && setStep(step + 1)}
              disabled={!canProceed()}
              className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-full transition-all ml-auto ${
                canProceed()
                  ? "bg-[#F97316] text-white hover:bg-[#EA580C]"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Lanjut
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={!canProceed()}
              className={`flex items-center gap-2 px-8 py-3 font-semibold rounded-full transition-all ml-auto ${
                canProceed()
                  ? "bg-[#25D366] text-white hover:bg-[#128C7E]"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              Booking via WhatsApp
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
