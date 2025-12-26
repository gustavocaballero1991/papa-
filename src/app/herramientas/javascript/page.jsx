export default function JavaScriptPage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#020617] px-6 py-32 text-slate-200">

      {/* ===== Fondo degradado institucional ===== */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0b3a7a] to-[#020617]" />

      {/* Glow principal */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2
                      h-[520px] w-[520px] rounded-full bg-yellow-400/20 blur-3xl" />

      {/* Glow secundario */}
      <div className="pointer-events-none absolute bottom-0 -right-40
                      h-[520px] w-[520px] rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative max-w-5xl mx-auto">

        {/* ===== Badge ===== */}
        <div className="mb-10 inline-flex items-center gap-3 rounded-full
                        border border-yellow-400/30 bg-yellow-400/10
                        px-6 py-2 text-xs font-semibold tracking-[0.3em] uppercase text-yellow-300">
          Lenguaje clave
        </div>

        {/* ===== Título ===== */}
        <h1
          className="text-4xl sm:text-6xl xl:text-7xl font-extrabold
                     tracking-tight leading-[1.05]
                     bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500
                     bg-clip-text text-transparent"
        >
          JavaScript
        </h1>

        {/* ===== Subtítulo ===== */}
        <p className="mt-10 max-w-3xl text-lg sm:text-xl text-slate-300 leading-relaxed">
          El lenguaje fundamental del desarrollo web moderno.
          Impulsa interfaces interactivas, aplicaciones completas,
          automatización de procesos y soluciones digitales escalables.
        </p>

        {/* ===== Divider ===== */}
        <div className="my-16 h-px w-full bg-gradient-to-r
                        from-transparent via-yellow-400/40 to-transparent" />

        {/* ===== Grid de capacidades ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          <Feature
            title="Interactividad Web"
            text="Control del DOM, eventos, animaciones y experiencias de usuario dinámicas."
          />

          <Feature
            title="Frameworks Modernos"
            text="Base de tecnologías como React, Next.js, Vue y ecosistemas frontend actuales."
          />

          <Feature
            title="Backend y Automatización"
            text="Desarrollo de servidores, APIs, bots y flujos automáticos con Node.js."
          />

          <Feature
            title="Integraciones y APIs"
            text="Conexión con servicios externos, bases de datos y sistemas empresariales."
          />

        </div>

        {/* ===== Cierre ===== */}
        <div className="mt-20 rounded-3xl border border-yellow-400/20
                        bg-yellow-400/5 p-10 backdrop-blur">

          <p className="text-lg text-slate-200 leading-relaxed">
            Dominar JavaScript permite crear soluciones reales,
            escalables y adaptadas a las necesidades actuales
            del mercado digital y empresarial.
          </p>

        </div>

      </div>
    </section>
  );
}

/* ================= FEATURE ================= */

function Feature({ title, text }) {
  return (
    <div className="group relative rounded-2xl border border-white/10
                    bg-white/5 p-8 transition
                    hover:border-yellow-400/40">

      <div className="absolute inset-0 rounded-2xl opacity-0
                      group-hover:opacity-100 transition
                      bg-[radial-gradient(circle_at_50%_0%,rgba(234,179,8,0.18),transparent_70%)]" />

      <div className="relative">
        <h3 className="text-xl font-semibold text-white mb-3">
          {title}
        </h3>
        <p className="text-slate-300 leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
}
