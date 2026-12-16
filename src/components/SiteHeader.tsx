"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import BuenMateLogo from "@/components/BuenMateLogo";
import { CartTriggerButton } from "@/components/CartDrawer";

const NAV_LINKS = [
  { href: "/productos", label: "Productos" },
  { href: "/productos/combos", label: "Combos" },
  { href: "/personalizar", label: "Grabado láser" },
  { href: "/ritual", label: "El ritual" },
  { href: "/#locales", label: "Locales" },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Cinta superior comercial */}
      <div className="bg-[#181818] text-[#E6DFD2] text-[11px] sm:text-xs py-2.5 px-4 text-center tracking-wide border-b border-[#C8C4BA]/15">
        <span className="text-[#B97A3E] font-semibold">
          10% OFF transferencia
        </span>{" "}
        · Hasta 3 cuotas sin interés · Envío gratis desde $80.000
      </div>

      {/* Navbar principal */}
      <header className="sticky top-0 z-30 bg-[#0F0F0F]/95 backdrop-blur-md border-b border-[#C8C4BA]/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
              className="md:hidden w-9 h-9 rounded-full border border-[#C8C4BA]/25 flex items-center justify-center text-[#F3ECDF] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>

            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 group"
            >
              <BuenMateLogo
                className="w-10 h-10 sm:w-11 sm:h-11 transition-transform group-hover:scale-105"
                showCircleBg={false}
              />
              <div className="leading-none">
                <span className="block font-editorial text-lg sm:text-xl font-semibold tracking-tight text-[#F3ECDF]">
                  Buen Mate
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B97A3E] mt-0.5">
                  Mates & Accesorios
                </span>
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#C8C4BA]">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-[#F3ECDF] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <CartTriggerButton />
        </div>

        {/* Menú desplegable en celular */}
        {mobileOpen && (
          <nav className="md:hidden bg-[#141414] border-t border-[#C8C4BA]/15 px-5 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 rounded-xl text-sm font-medium text-[#E6DFD2] hover:bg-[#1F1F1F] hover:text-[#B97A3E] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}