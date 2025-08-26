"use clinet";

import { Truck, ShieldCheck, Pencil } from "lucide-react";
import { JSX } from "react";

interface Feature {
  icon: JSX.Element;
  title: string;
  description: string;
  cta: string;
}

const features: Feature[] = [
  {
    icon: <Truck className="w-10 h-10 text-[#8DEB02]" />,
    title: "Pengiriman Cepat Dan Aman",
    description:
      "Nikmati layanan pengiriman yang cepat, aman, dan terpercaya agar belanja Anda lebih tenang tanpa khawatir.",
    cta: "Lacak Pesananan",
  },

  {
    icon: <ShieldCheck className="w-10 h-10 text-[#8DEB02]" />,
    title: "Garansi Produk",
    description:
      "Kami memberikan garansi produk sebagai wujud komitmen atas kualitas dan kenyamanan Anda.",
    cta: "Lihat Detail Garansi",
  },

  {
    icon: <Pencil className="w-10 h-10 text-[#8DEB02]" />,
    title: "Konsultasi Desain Gratis",
    description:
      "Tim desainer kami siap membantu mencocokkan furnitur dengan interior rumah.",
    cta: "Jadwalkan Konsultasi",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 p-8 md:p-12">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl text-[#8DEB02] font-bold text-center mb-12">
          Our Features
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group border-2 border-[#8DEB02] bg-[#0b1a1b] rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 cursor-pointer"
          >
            <div className="flex justify-center mb-4">{feature.icon}</div>
            <h3 className="text-xl text-white font-semibold text-center mb-2">
              {feature.title}
            </h3>
            <p className="text-slate-400 text-center mb-6">
              {feature.description}
            </p>
            <div className="flex justify-center">
              <button className="px-5 py-2 rounded-full bg-[#8DEB02] text-white font-medium transition-all duration-300 hover:bg-[#426d02] hover:shadow-lg cursor-pointer">
                {feature.cta}
              </button> 
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
