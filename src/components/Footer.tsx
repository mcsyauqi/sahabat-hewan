"use client";

import Link from "next/link";
import { PawPrint, MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#1C1917] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-[#F97316] p-2 rounded-full">
                <PawPrint className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Sahabat Hewan</h3>
                <p className="text-xs text-[#F97316]">Pet Shop & Grooming</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Karena mereka layak yang terbaik! Kami menyediakan produk berkualitas dan layanan profesional untuk sahabat berbulu Anda.
            </p>
            <div className="flex gap-3">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="p-2 bg-[#F97316]/20 rounded-full hover:bg-[#F97316] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="#"
                className="p-2 bg-[#F97316]/20 rounded-full hover:bg-[#F97316] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Menu</h4>
            <ul className="space-y-2">
              {[
                { href: "/produk", label: "Produk" },
                { href: "/grooming", label: "Grooming" },
                { href: "/pet-hotel", label: "Pet Hotel" },
                { href: "/galeri", label: "Galeri" },
                { href: "/booking", label: "Booking" },
                { href: "/kontak", label: "Kontak" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#F97316] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Layanan</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Basic Grooming</li>
              <li>Full Grooming</li>
              <li>Spa Treatment</li>
              <li>Medicated Bath</li>
              <li>Pet Hotel</li>
              <li>Pet Supplies</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
                <span>Jl. Hewan Bahagia No. 123, Jakarta Selatan</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="w-5 h-5 text-[#F97316] shrink-0" />
                <span>0812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="w-5 h-5 text-[#F97316] shrink-0" />
                <span>info@sabahathewan.id</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Clock className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
                <span>Senin - Minggu<br />08:00 - 21:00 WIB</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2025 Sahabat Hewan Pet Shop. All rights reserved.</p>
            <p>
              Website ini dibuat dengan{" "}
              <span className="text-red-500">❤️</span> oleh{" "}
              <a
                href="https://creativism.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F97316] hover:underline font-medium"
              >
                Creativism Digital Marketing Agency
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
