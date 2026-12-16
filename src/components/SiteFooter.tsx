import Link from "next/link";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import BuenMateLogo from "@/components/BuenMateLogo";
import { STORE } from "@/data/store";

export default function SiteFooter() {
  return (
    <footer
      id="locales"
      className="bg-[#0F0F0F] text-[#C8C4BA] pt-16 pb-10 px-5 sm:px-8 border-t border-[#B97A3E]/25"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C8C4BA]/15">
          {/* Marca */}
          <div className="md:col-span-3 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <BuenMateLogo className="w-14 h-14" showCircleBg={false} />
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#F3ECDF]">
                  Buen Mate
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#B97A3E]">
                  Mates & Accesorios
                </p>
              </div>
            </Link>
            <p className="text-sm text-[#A8A39A] leading-relaxed">
              Mates artesanales en cuero, virolas de alpaca, bombillas, termos y
              grabado láser personalizado. Envíos a toda Argentina.
            </p>
          </div>

          {/* Locales */}
          {STORE.locales.map((local) => (
            <div key={local.id} className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E]">
                {local.title}
              </p>
              <div className="space-y-2 text-sm">
                <p className="flex items-start gap-2 text-[#F3ECDF]">
                  <MapPin className="w-4 h-4 text-[#B97A3E] shrink-0 mt-0.5" />
                  <span>{local.address}</span>
                </p>
                <p className="flex items-start gap-2 text-[#A8A39A]">
                  <Clock className="w-4 h-4 text-[#C8C4BA] shrink-0 mt-0.5" />
                  <span>{local.hours}</span>
                </p>
                <a
                  href={local.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B97A3E] hover:text-[#F3ECDF] pt-1 transition-colors"
                >
                  Ver en el mapa
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}

          {/* Contacto y redes */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B97A3E]">
              Contacto
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={`https://wa.me/${STORE.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[#F3ECDF] hover:text-[#B97A3E] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B97A3E] shrink-0" />
                <span>{STORE.whatsappDisplay}</span>
              </a>
              <a
                href={STORE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[#F3ECDF] hover:text-[#B97A3E] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 text-[#B97A3E] shrink-0"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{STORE.instagramHandle}</span>
              </a>
              <a
                href={`mailto:${STORE.email}`}
                className="inline-flex items-center gap-2 text-[#F3ECDF] hover:text-[#B97A3E] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#B97A3E] shrink-0" />
                <span>{STORE.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8D887F]">
          <p>© 2026 Buen Mate · Alta Gracia & Córdoba Capital</p>
          <p>
            10% OFF transferencia · 3 cuotas sin interés · Envío gratis +$80.000
          </p>
        </div>
      </div>
    </footer>
  );
}