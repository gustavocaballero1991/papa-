import Image from 'next/image';

export const metadata = {
  title: "Nosotros | Instituto IEI",
  description: "Historia, trayectoria y compromiso del Instituto de Enseñanza en Informática",
};

export default function NosotrosPage() {
  return (
    <section
      className="relative min-h-screen py-28 overflow-hidden
                 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.35),transparent_55%),linear-gradient(to_bottom,#020617,#1e3a8a,#ffffff)]"
    >

      {/* ===== Glow de fondo ===== */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 left-1/2 h-[500px] w-[90vw]
                     -translate-x-1/2 rounded-full blur-3xl opacity-40"
          style={{
            background:
              'radial-gradient(circle at 50% 0%, rgba(37,99,235,0.35), transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">

        {/* ===== Card principal ===== */}
        <div
          className="relative rounded-3xl bg-white/5 backdrop-blur
                     border border-white/10 px-10 py-16"
        >

          {/* ===== HEADER ===== */}
          <div className="flex flex-col items-center mb-10">

            <div className="flex items-center gap-5">

              {/* LOGO */}
              <div
                className="flex h-20 w-20 items-center justify-center
                           rounded-2xl bg-blue-500/10
                           border border-blue-400/30
                           shadow-lg shadow-blue-500/20"
              >
                <Image
                  src="/logo.png"
                  alt="Instituto IEI"
                  width={100}
                  height={100}
                  className="object-contain"
                  priority
                />
              </div>

              {/* TÍTULO */}
              <h1
                className="text-3xl sm:text-4xl font-extrabold
                           tracking-widest text-blue-200"
              >
                UNA HISTORIA DE COMPROMISO Y EXCELENCIA
              </h1>
            </div>

            {/* SUBTÍTULO */}
            <p className="mt-4 text-sm sm:text-base text-slate-400 text-center">
              Trayectoria + Experiencia ={" "}
              <span className="text-white font-semibold">COMPROMISO</span>
            </p>
          </div>

          {/* ===== TEXTO ===== */}
          <div
            className="text-sm sm:text-base text-slate-300
                       leading-relaxed space-y-6 text-justify"
          >

            <p>
              Inicia sus actividades el <strong>6 de junio de 1996</strong> en la modalidad
              presencial en la ciudad de Tres Isletas, provincia del Chaco. El aprendizaje
              se basa en la tecnología y su misión es que los alumnos tengan la posibilidad
              de estudiar una carrera de nivel con una formación profesional con títulos
              oficiales.
            </p>

            <p>
              Esta idea fue creada a partir de la iniciativa privada con el objetivo de
              satisfacer las necesidades de capacitar y formar en una amplia franja de
              la sociedad. A lo largo de su trayectoria, el instituto ha desarrollado
              actividades conjuntas con empresas del medio y ha brindado asesoramiento
              a colegios primarios y secundarios (EGB 1, EGB 2, EGB 3 y Polimodal), además
              de capacitaciones específicas para docentes.
            </p>

            <p>
              Asimismo, mantiene convenios con institutos de nivel terciario a distancia
              como el <strong>ISIV</strong> (Instituto Superior de Informática de la ciudad
              de Virasoro, Corrientes) y acuerdos de cooperación mutua con prestigiosas
              universidades del país como la <strong>Universidad Católica de Salta</strong>,
              <strong> Universidad Blas Pascal</strong>, <strong>Universidad de Belgrano</strong>,
              <strong> Universidad Nacional Tres de Febrero</strong> y{" "}
              <strong>CFDPSA Salta</strong>.
            </p>

            <p>
              Además, se han establecido convenios con el <strong>IED</strong> (Bachillerato
              Libre a Distancia) de la provincia de San Luis y con instituciones educativas
              provinciales como la <strong>UEP N° 9 “Lo Sé Todo”</strong> de la provincia del
              Chaco, fortaleciendo así una red educativa sólida y comprometida con la
              calidad académica.
            </p>
          </div>

          {/* ===== BLOQUES INFERIORES ===== */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* CUADRO 1 */}
            <div
              className="relative rounded-2xl bg-white/5
                         border border-white/10 p-8
                         backdrop-blur transition
                         hover:border-blue-400/40"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                Visión Institucional
              </h3>

              <p className="text-slate-300 leading-relaxed text-sm">
                Consolidarnos como una institución educativa de referencia
                en formación tecnológica, promoviendo la innovación,
                el pensamiento crítico y el desarrollo profesional continuo
                de nuestros estudiantes.
              </p>
            </div>

            {/* CUADRO 2 */}
            <div
              className="relative rounded-2xl bg-white/5
                         border border-white/10 p-8
                         backdrop-blur transition
                         hover:border-blue-400/40"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                Valores que nos definen
              </h3>

              <p className="text-slate-300 leading-relaxed text-sm">
                Compromiso con la calidad educativa, responsabilidad social,
                actualización permanente, cercanía con la comunidad
                y formación orientada al mundo laboral real.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
