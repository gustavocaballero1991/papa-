'use client';

import Image from 'next/image';

import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#020617] text-slate-200">

      {/* ===== FONDO AZUL FUERTE ===== */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0b3a7a] to-[#020617]" />

      {/* Glow superior blanco */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-40 left-1/2 h-[460px] w-[90vw] -translate-x-1/2
                     rounded-full blur-3xl opacity-40"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.35), transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-20">

        {/* Grid principal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14">

          {/* Marca / Identidad */}
          <div>
            <div className="flex items-center gap-4 mb-6">

              {/* Logo */}
              <div className="flex h-14 w-14 items-center justify-center rounded-xl
                              bg-white/10 border border-white/30">
                <Image
                  src="/logo.png"
                  alt="Instituto IEI"
                  width={36}
                  height={36}
                  priority
                />
              </div>

              {/* Nombre */}
              <div>
                <h3 className="text-lg font-semibold tracking-wide text-white">
                  Instituto de Enseñanza en Informática
                </h3>
                <span className="text-xs tracking-widest text-white/70">
                  IEI
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-200 max-w-md">
              Formación tecnológica con más de 30 años de trayectoria.
              Desarrollo profesional en programación, automatización
              y sistemas modernos orientados al mundo real.
            </p>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="mb-6 text-sm font-semibold tracking-widest text-white">
              CONTACTO
            </h4>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <LocationOnIcon className="text-white" fontSize="small" />
                Tres Isletas – Chaco, Argentina
              </li>

              <li className="flex items-center gap-3">
                <PhoneIphoneIcon className="text-white" fontSize="small" />
                Atención vía WhatsApp
              </li>
            </ul>
          </div>

          {/* Redes */}
          <div>
            <h4 className="mb-6 text-sm font-semibold tracking-widest text-white">
              SEGUINOS
            </h4>

            <div className="flex gap-5">
              <a
                href="https://www.instagram.com/neagestion/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-xl
                           bg-white/10 border border-white/30
                           hover:border-white hover:bg-white/20 transition"
              >
                <InstagramIcon className="text-white group-hover:text-white transition" />
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=100067972155374&locale=es_LA"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-12 w-12 items-center justify-center rounded-xl
                           bg-white/10 border border-white/30
                           hover:border-white hover:bg-white/20 transition"
              >
                <FacebookIcon className="text-white group-hover:text-white transition" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-14 h-px w-full bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <span>
            © {new Date().getFullYear()} Instituto de Enseñanza en Informática
          </span>
          <span className="tracking-wide">
            Desarrollo · Automatización · Tecnología
          </span>
        </div>
      </div>
    </footer>
  );
}
