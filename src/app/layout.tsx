import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sahabat Hewan | Pet Shop & Grooming Jakarta | Pet Hotel",
  description: "Pet shop lengkap dengan layanan grooming profesional dan pet hotel nyaman. Karena mereka layak yang terbaik!",
  keywords: "pet shop, grooming, pet hotel, jakarta, anjing, kucing, makanan hewan, aksesoris hewan",
  openGraph: {
    title: "Sahabat Hewan | Pet Shop & Grooming Jakarta",
    description: "Pet shop lengkap dengan layanan grooming profesional dan pet hotel nyaman.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
