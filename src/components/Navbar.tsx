"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, PawPrint, ShoppingBag, Scissors, Home, Image, Calendar, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/produk", label: "Produk", icon: ShoppingBag },
  { href: "/grooming", label: "Grooming", icon: Scissors },
  { href: "/pet-hotel", label: "Pet Hotel", icon: Home },
  { href: "/galeri", label: "Galeri", icon: Image },
  { href: "/booking", label: "Booking", icon: Calendar },
  { href: "/kontak", label: "Kontak", icon: Phone },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 20 }}
              className="bg-[#F97316] p-2 rounded-full"
            >
              <PawPrint className="w-6 h-6 text-white" />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-bold text-lg text-[#1C1917] leading-tight">
                Sahabat Hewan
              </span>
              <span className="text-[10px] text-[#F97316] -mt-1">
                Pet Shop & Grooming
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-[#1C1917] hover:text-[#F97316] transition-colors rounded-lg hover:bg-[#F97316]/10"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/booking"
              className="ml-2 px-4 py-2 bg-[#F97316] text-white font-semibold rounded-full hover:bg-[#EA580C] transition-colors shadow-md hover:shadow-lg"
            >
              Booking Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-[#1C1917] hover:text-[#F97316]"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-[#1C1917] hover:text-[#F97316] hover:bg-[#F97316]/10 rounded-lg transition-colors"
                >
                  <link.icon className="w-5 h-5" />
                  {link.label}
                </Link>
              ))}
              <Link
                href="/booking"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 mt-4 px-4 py-3 bg-[#F97316] text-white font-semibold rounded-full hover:bg-[#EA580C] transition-colors"
              >
                <Calendar className="w-5 h-5" />
                Booking Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
