import Image from 'next/image'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Premium Dental | Bienestar y calidad — Viña del Mar',
  description: 'Clínica dental en Viña del Mar especializada en diseño de sonrisa, ortodoncia e implantes. Agenda tu hora online.',
}

const WHATSAPP_URL = 'https://api.whatsapp.com/send?phone=56920505996'
const WHATSAPP_MSG = 'https://api.whatsapp.com/send?phone=56920505996&text=Hola%2C%20me%20gustar%C3%ADa%20obtener%20m%C3%A1s%20informaci%C3%B3n%20sobre%20sus%20servicios.'
const DENTALINK_URL = 'https://ff.healthatom.io/9Oxo1z'

const services = [
  {
    icon: '✨',
    title: 'Diseño de Sonrisa',
    desc: 'Transformamos tu sonrisa con carillas de porcelana o resina, simulación digital y resultados visibles desde la primera sesión.',
    items: ['Carillas de porcelana', 'Carillas de resina', 'Simulación digital', 'Resultados en 2 sesiones'],
  },
  {
    icon: '🦷',
    title: 'Rehabilitación Oral',
    desc: 'Devolvemos función y estética a tu boca con soluciones completas y personalizadas.',
    items: ['Implantes dentales', 'Prótesis fijas y removibles', 'Coronas sobre implante', 'Blanqueamiento dental'],
  },
  {
    icon: '📐',
    title: 'Ortodoncia',
    desc: 'Alineamos tu sonrisa con el tratamiento que más se adapta a tu estilo de vida.',
    items: ['Ortodoncia metálica', 'Ortodoncia cerámica', 'Alineadores invisibles', 'Ortodoncia lingual'],
  },
  {
    icon: '🔬',
    title: 'Periodoncia',
    desc: 'Cuidamos la salud de tus encías para una base sólida y duradera.',
    items: ['Limpieza profunda', 'Tratamiento de encías', 'Control periodontal', 'Prevención'],
  },
  {
    icon: '👶',
    title: 'Odontopediatría',
    desc: 'Atención dental especializada para los más pequeños, en un ambiente amigable y seguro.',
    items: ['Primera visita al dentista', 'Sellantes y flúor', 'Ortodoncia temprana', 'Educación dental'],
  },
  {
    icon: '💎',
    title: 'Estética Dental',
    desc: 'Pequeños cambios que transforman tu confianza y tu imagen.',
    items: ['Blanqueamiento LED', 'Contorneado dental', 'Cierre de diastemas', 'Microabrasión'],
  },
]

export default function Home() {
  return (
    <>
      {/* ── NAVBAR ─────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt="Premium Dental"
              width={44}
              height={44}
              className="rounded-full object-cover"
              priority
            />
            <div className="hidden sm:block">
              <p className="font-display font-bold text-lg leading-tight" style={{ color: 'var(--purple)' }}>
                Premium Dental
              </p>
              <p className="text-xs" style={{ color: 'var(--gold)' }}>Bienestar y calidad</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#servicios" className="hover:text-purple-600 transition-colors">Servicios</a>
            <a href="#nosotros" className="hover:text-purple-600 transition-colors">Nosotros</a>
            <a href="#contacto" className="hover:text-purple-600 transition-colors">Contacto</a>
          </nav>
          <a
            href={DENTALINK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md"
          >
            Agenda tu hora
          </a>
        </div>
      </header>

      <main>
        {/* ── HERO ──────────────────────────────────────── */}
        <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
          {/* Background decorations */}
          <div
            className="absolute -top-32 -right-32 w-[500px] h-[500px] blob opacity-10"
            style={{ background: 'var(--teal)' }}
          />
          <div
            className="absolute -bottom-20 -left-20 w-[350px] h-[350px] blob opacity-8"
            style={{ background: 'var(--purple)' }}
          />
          {/* Dot pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'radial-gradient(circle, #5B2D8E 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 rounded-full px-4 py-1.5 mb-6 animate-fade-up">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-sm font-medium" style={{ color: 'var(--teal-dark)' }}>
                  Atención presencial en Viña del Mar
                </span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl font-bold leading-tight mb-6 animate-fade-up-delay-1">
                Tu sonrisa
                <span className="block gradient-text">merece lo mejor</span>
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mb-8 animate-fade-up-delay-2">
                En Premium Dental combinamos tecnología de punta con un equipo de especialistas comprometidos con tu bienestar. Agenda hoy y da el primer paso hacia la sonrisa que siempre quisiste.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-fade-up-delay-3">
                <a
                  href={DENTALINK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold text-white font-bold px-8 py-4 rounded-2xl text-center shadow-lg text-lg"
                >
                  Agendar hora online
                </a>
                <a
                  href={WHATSAPP_MSG}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border-2 border-gray-200 hover:border-teal-400 text-gray-700 hover:text-teal-700 font-semibold px-8 py-4 rounded-2xl transition-all text-lg"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Consultar por WhatsApp
                </a>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-6 mt-10 animate-fade-up-delay-4">
                {[
                  { n: '10+', label: 'Años de experiencia' },
                  { n: '98%', label: 'Pacientes satisfechos' },
                  { n: '5★', label: 'Valoración Google' },
                ].map(({ n, label }) => (
                  <div key={label} className="flex flex-col">
                    <span className="font-display text-3xl font-bold" style={{ color: 'var(--purple)' }}>{n}</span>
                    <span className="text-sm text-gray-500">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Logo floating */}
            <div className="hidden md:flex justify-center items-center relative">
              <div
                className="absolute w-80 h-80 rounded-full opacity-15"
                style={{ background: 'radial-gradient(circle, var(--teal) 0%, transparent 70%)' }}
              />
              <Image
                src="/logo.jpg"
                alt="Premium Dental"
                width={360}
                height={360}
                className="relative z-10 animate-float drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </section>

        {/* ── BANNER AGENDAR ────────────────────────────── */}
        <section className="py-6" style={{ background: 'linear-gradient(135deg, var(--purple) 0%, var(--teal) 100%)' }}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white text-lg font-medium text-center sm:text-left">
              🦷 ¿Listo para tu primera consulta? Agenda en minutos, sin esperas.
            </p>
            <a
              href={DENTALINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 bg-white font-bold px-8 py-3 rounded-full shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5"
              style={{ color: 'var(--purple)' }}
            >
              Agendar ahora →
            </a>
          </div>
        </section>

        {/* ── SERVICIOS ─────────────────────────────────── */}
        <section id="servicios" className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-16">
              <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--teal)' }}>
                Nuestros servicios
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4" style={{ color: 'var(--purple-dark)' }}>
                Todo lo que tu sonrisa necesita
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Atención integral con especialistas en cada área, para que tengas la mejor experiencia dental.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s) => (
                <div
                  key={s.title}
                  className="service-card bg-white border border-gray-100 rounded-3xl p-7 shadow-sm"
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5"
                    style={{ background: 'linear-gradient(135deg, #EDE7F6, #E0F5F1)' }}
                  >
                    {s.icon}
                  </div>
                  <h3 className="font-display text-xl font-bold mb-2" style={{ color: 'var(--purple)' }}>
                    {s.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                  <ul className="space-y-1.5">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--teal)' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={WHATSAPP_MSG}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:opacity-80"
                    style={{ color: 'var(--teal-dark)' }}
                  >
                    Consultar →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── POR QUÉ ELEGIRNOS ─────────────────────────── */}
        <section id="nosotros" className="py-24" style={{ background: 'var(--cream)' }}>
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-16">
              <p className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--teal)' }}>
                ¿Por qué elegirnos?
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold" style={{ color: 'var(--purple-dark)' }}>
                Tu bienestar, nuestra prioridad
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: '🏆', title: 'Especialistas certificados', desc: 'Equipo con formación de posgrado en cada área.' },
                { icon: '🔧', title: 'Tecnología de punta', desc: 'Equipos modernos para diagnósticos y tratamientos precisos.' },
                { icon: '💜', title: 'Atención personalizada', desc: 'Cada paciente es único. Tu plan de tratamiento también.' },
                { icon: '📅', title: 'Agenda online 24/7', desc: 'Reserva tu hora cuando quieras, desde donde estés.' },
              ].map(({ icon, title, desc }) => (
                <div
                  key={title}
                  className="text-center p-6 rounded-3xl bg-white shadow-sm border border-gray-50"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mx-auto mb-4"
                    style={{ background: 'linear-gradient(135deg, #EDE7F6, #E0F5F1)' }}
                  >
                    {icon}
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2" style={{ color: 'var(--purple)' }}>{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA FINAL ─────────────────────────────────── */}
        <section className="py-24 relative overflow-hidden" id="contacto">
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, var(--purple-dark) 0%, var(--purple) 50%, var(--teal-dark) 100%)' }}
          />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <Image
              src="/logo.jpg"
              alt="Premium Dental"
              width={80}
              height={80}
              className="rounded-full mx-auto mb-6 shadow-2xl border-4 border-white/20"
            />
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
              Da el primer paso hoy
            </h2>
            <p className="text-white/80 text-lg mb-10 leading-relaxed">
              Tu sonrisa ideal está más cerca de lo que crees. Agenda tu consulta online en segundos, sin llamadas ni esperas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={DENTALINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-white font-bold px-10 py-4 rounded-2xl text-lg shadow-2xl"
              >
                Agendar mi hora →
              </a>
              <a
                href={WHATSAPP_MSG}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-semibold px-10 py-4 rounded-2xl transition-all text-lg"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* ── FOOTER ────────────────────────────────────── */}
        <footer className="bg-gray-900 text-gray-400 py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image src="/logo.jpg" alt="Premium Dental" width={36} height={36} className="rounded-full" />
              <div>
                <p className="text-white font-semibold text-sm">Premium Dental</p>
                <p className="text-xs" style={{ color: 'var(--gold)' }}>Bienestar y calidad</p>
              </div>
            </div>
            <p className="text-xs text-center">
              © {new Date().getFullYear()} Premium Dental · Viña del Mar, Chile
            </p>
            <div className="flex gap-4 text-sm">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
              <a href={DENTALINK_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Agendar</a>
            </div>
          </div>
        </footer>
      </main>

      {/* ── WHATSAPP FLOTANTE ─────────────────────────── */}
      <a
        href={WHATSAPP_MSG}
        target="_blank"
        rel="noopener noreferrer"
        className="wsp-pulse fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110"
        style={{ background: '#25D366' }}
        aria-label="Contactar por WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </>
  )
}
