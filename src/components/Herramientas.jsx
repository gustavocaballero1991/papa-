'use client';

import Link from 'next/link';

import HubIcon from '@mui/icons-material/Hub';
import StorageIcon from '@mui/icons-material/Storage';
import GitHubIcon from '@mui/icons-material/GitHub';
import SettingsEthernetIcon from '@mui/icons-material/SettingsEthernet';
import PsychologyIcon from '@mui/icons-material/Psychology';
import CodeIcon from '@mui/icons-material/Code';

export default function Herramientas() {
  return (
    <section className="relative overflow-hidden bg-[#020617] pt-36 pb-12">

      {/* Fondo */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0b3a7a] to-[#020617]" />

      <div className="pointer-events-none absolute -top-48 left-1/2 -translate-x-1/2
                      h-[620px] w-[620px] rounded-full bg-white/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold
                         bg-gradient-to-r from-white via-slate-100 to-blue-300
                         bg-clip-text text-transparent">
            Herramientas de Trabajo
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14">

          {/* JavaScript */}
          <Link href="/herramientas/javascript" className="block">
            <ToolCardJS
              title="JavaScript"
              desc="Base del desarrollo web moderno y aplicaciones interactivas."
            />
          </Link>

          {/* n8n */}
          <Link href="/herramientas/n8n" className="block">
            <ToolCardN8N
              title="n8n"
              desc="Automatización de flujos, integraciones y procesos empresariales."
            />
          </Link>

          <ToolCard
            icon={<StorageIcon sx={{ fontSize: 52 }} />}
            title="MySQL"
            desc="Gestión de bases de datos confiables, seguras y escalables."
          />

          <ToolCard
            icon={<GitHubIcon sx={{ fontSize: 52 }} />}
            title="GitHub"
            desc="Control de versiones, colaboración y gestión profesional de código."
          />

          <ToolCard
            icon={<SettingsEthernetIcon sx={{ fontSize: 52 }} />}
            title="Django"
            desc="Framework backend robusto para aplicaciones seguras y escalables."
          />

          <ToolCard
            icon={<PsychologyIcon sx={{ fontSize: 52 }} />}
            title="Python"
            desc="Lenguaje clave para backend, automatización e inteligencia artificial."
          />

          <ToolCard
            icon={<CodeIcon sx={{ fontSize: 52 }} />}
            title="CSS"
            desc="Diseño visual, estilos avanzados, layouts responsivos y animaciones."
          />
        </div>
      </div>
    </section>
  );
}

/* ================= CARD JAVASCRIPT ================= */

function ToolCardJS({ title, desc }) {
  return (
    <SpecialCard
      image="/herramientos/js.png"
      glow="rgba(234,179,8,0.28)"
      borderHover="hover:border-yellow-400/40"
      title={title}
      desc={desc}
    />
  );
}

/* ================= CARD N8N ================= */

function ToolCardN8N({ title, desc }) {
  return (
    <SpecialCard
      image="/herramientos/n8n.png"
      glow="rgba(59,130,246,0.28)"
      borderHover="hover:border-blue-400/40"
      title={title}
      desc={desc}
    />
  );
}

/* ================= CARD ESPECIAL (REUTILIZABLE) ================= */

function SpecialCard({ image, glow, borderHover, title, desc }) {
  return (
    <div
      className={`group cursor-pointer relative overflow-hidden rounded-3xl
                  border border-slate-800
                  min-h-[360px]
                  p-14 text-center
                  flex flex-col justify-center
                  transition-all duration-300
                  hover:-translate-y-2 ${borderHover}`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-65"
        style={{ backgroundImage: `url('${image}')` }}
      />

      <div className="absolute inset-0 bg-[#020617]/20" />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 15%, ${glow}, transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <h3
          className="text-2xl font-extrabold tracking-wide text-white"
          style={{
            textShadow: '0 2px 8px rgba(0,0,0,0.6)',
          }}
        >
          {title}
        </h3>

        <p className="max-w-xs px-4 py-2 rounded-xl text-sm font-medium
                      text-white bg-white/10 backdrop-blur-md
                      border border-white/15">
          {desc}
        </p>
      </div>
    </div>
  );
}

/* ================= CARD NORMAL ================= */

function ToolCard({ icon, title, desc }) {
  return (
    <div
      className="group relative rounded-3xl
                 bg-gradient-to-br from-[#0b1220] to-[#020617]
                 border border-slate-800
                 min-h-[360px]
                 p-14 text-center
                 flex flex-col justify-center
                 transition-all duration-300
                 hover:-translate-y-2 hover:border-blue-500/40"
    >
      <div className="absolute inset-0 rounded-3xl opacity-0
                      group-hover:opacity-100 transition
                      bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.25),transparent_70%)]" />

      <div className="relative flex flex-col items-center gap-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl
                        bg-blue-500/10 border border-blue-400/30 text-blue-400">
          {icon}
        </div>

        <div>
          <h3 className="text-xl font-semibold text-white mb-3">
            {title}
          </h3>
          <p className="text-slate-300 text-sm leading-relaxed">
            {desc}
          </p>
        </div>
      </div>
    </div>
  );
}
