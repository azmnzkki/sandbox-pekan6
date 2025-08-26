"use client";

import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#001112] text-white border-t border-[#8DEB02] mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 justify-center">
        <div>
          <Image src="/image/logo.png" width={30} height={30} alt="Logo" />
          <p className="mt-4 text-sm text-slate-300 leading-relaxed">
            Menyediakan furnitur elegan dan minimalis untuk menciptakan ruang
            impian Anda.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#8DEB02]">Menu</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="#"
                className="hover:text-[#8DEB02] transition-all duration-300 ease-in-out"
              >
                New Arrival
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="hover:text-[#8DEB02] transition-all duration-300 ease-in-out"
              >
                Collection
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="hover:text-[#8DEB02] transition-all duration-300 ease-in-out"
              >
                Table
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="hover:text-[#8DEB02] transition-all duration-300 ease-in-out"
              >
                Bed
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="hover:text-[#8DEB02] transition-all duration-300 ease-in-out"
              >
                Chair
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#8DEB02]">Bantuan</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="#"
                className="hover:text-[#8DEB02] transition-colors duration-300 ease-in-out"
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="hover:text-[#8DEB02] transition-colors duration-300 ease-in-out"
              >
                Kebijakan Privasi
              </Link>
            </li>
            <li>
              <Link
                href="#"
                className="hover:text-[#8DEB02] transition-colors duration-300 ease-in-out"
              >
                Syarat & Ketentuan
              </Link>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-[#8DEB02]">
            Ikuti Kami
          </h3>
          <div className="flex space-x-4">
            <Link
              href="#"
              className="hover:text-[#8DEB02] transition-all duration-300 ease-in-out"
            >
              <Facebook size={20} />
            </Link>
            <Link
              href="#"
              className="hover:text-[#8DEB02] transition-all duration-300 ease-in-out"
            >
              <Instagram size={20} />
            </Link>
            <Link
              href="#"
              className="hover:text-[#8DEB02] transition-all duration-300 ease-in-out"
            >
              <Twitter size={20} />
            </Link>
            <Link
              href="#"
              className="hover:text-[#8DEB02] transition-all duration-300 ease-in-out"
            >
              <Linkedin size={20} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#8DEB02] mt-8">
        <p className="text-center text-sm text-gray-500 py-6">
          © {new Date().getFullYear()} Semua Hak Dilindungi.
        </p>
      </div>
    </footer>
  );
}
