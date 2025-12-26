export default function N8nPage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#020617] px-6 py-32 text-slate-200">

      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0b3a7a] to-[#020617]" />

      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2
                      h-[520px] w-[520px] rounded-full bg-blue-500/25 blur-3xl" />

      <div className="pointer-events-none absolute bottom-0 -right-40
                      h-[520px] w-[520px] rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="relative max-w-5xl mx-auto">

        <div className="mb-10 inline-flex items-center gap-3 rounded-full
                        border border-blue-400/30 bg-blue-400/10
                        px-6 py-2 text-xs font-semibold tracking-[0.3em] uppercase text-blue-300">
          Automatización
        </div>

        <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold
                       tracking-tight leading-[1.05]
                       bg-gradient-to-r from-blue-300 via-blue-400 to-cyan-400
                       bg-clip-text text-transparent">
          n8n
        </h1>

        <p className="mt-10 max-w-3xl text-lg sm:text-xl text-slate-300 leading-relaxed">
          Plataforma de automatización visual que permite conectar servicios,
          sistemas y procesos sin escribir grandes volúmenes de código.
        </p>

        <div className="my-16 h-px w-full bg-gradient-to-r
                        from-transparent via-blue-400/40 to-transparent" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          <Feature
            title="Flujos Automatizados"
            text="Diseño visual de procesos automáticos con lógica condicional y control total."
          />

          <Feature
            title="Integraciones"
            text="Conexión con APIs, WhatsApp, CRMs, bases de datos y servicios externos."
          />

          <Feature
            title="Escalabilidad"
            text="Implementaciones locales o en servidores para uso profesional y empresarial."
          />

          <Feature
            title="Automatización Empresarial"
            text="Optimización de tiempos, reducción de errores y mejora de productividad."
          />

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
                    hover:border-blue-400/40">

      <div className="absolute inset-0 rounded-2xl opacity-0
                      group-hover:opacity-100 transition
                      bg-[radial-gradient(circle_at_50%_0%,rgba(59,130,246,0.18),transparent_70%)]" />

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
