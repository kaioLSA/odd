import { useEffect, useMemo, useRef, useState } from "react";
import {
  Sparkles,
  Smile,
  ShieldCheck,
  Gem,
  Stethoscope,
  Scissors,
  Crown,
  Syringe,
} from "lucide-react";

function Reveal({ children, delay = 0 }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => setShow(entry.isIntersecting),
      { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
    >
      {children}
    </div>
  );
}

export default function Services() {
  const services = useMemo(
    () => [
      {
        icon: ShieldCheck,
        title: "Tratamentos Clínicos",
        desc: "Canal, extrações, restaurações e cuidados preventivos realizados com tecnologia avançada e total conforto.",
        tag: "Cuidado completo",
      },
      {
        icon: Smile,
        title: "Ortodontia",
        desc: "Aparelhos modernos e discretos para alinhar seu sorriso com segurança e eficiência.",
        tag: "Alinhamento",
      },
      {
        icon: Sparkles,
        title: "Clareamento Dental",
        desc: "Procedimentos seguros para devolver o brilho natural e elevar sua autoestima.",
        tag: "Brilho natural",
      },
      {
        icon: Gem,
        title: "Facetas e Estética",
        desc: "Transformações completas com facetas em porcelana e lentes de contato dental de alto padrão.",
        tag: "Estética premium",
      },
      {
        icon: Stethoscope,
        title: "Endodontia",
        desc: "Tratamento de canal com precisão e conforto, preservando o dente e aliviando a dor de forma segura.",
        tag: "Canal avançado",
      },
      {
        icon: Scissors,
        title: "Cirurgia Oral",
        desc: "Procedimentos cirúrgicos com planejamento e recuperação assistida para máxima segurança.",
        tag: "Segurança",
      },
      {
        icon: Crown,
        title: "Próteses",
        desc: "Reabilitação funcional e estética com próteses sob medida, devolvendo confiança ao sorriso.",
        tag: "Reabilitação",
      },
      {
        // ✅ “Implante” (o lucide às vezes não tem `Implant`, então uso `Syringe` que sempre existe)
        icon: Syringe,
        title: "Implantes",
        desc: "Implantes com planejamento personalizado para resultados naturais e duradouros.",
        tag: "Resultado natural",
      },
    ],
    []
  );

  return (
    <section id="servicos" className="relative bg-white py-28 overflow-hidden">
      {/* detalhe dourado topo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-24 bg-gradient-to-b from-[#D4AF37] to-transparent" />

      {/* fundo sutil */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.55]">
        <div className="absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[#D4AF37]/10 blur-3xl" />
        <div className="absolute -bottom-28 -right-24 w-[520px] h-[520px] rounded-full bg-[#D4AF37]/10 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[420px] rounded-full bg-black/[0.03] blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Heading */}
        <Reveal>
          <div className="text-center mb-16 md:mb-20">
            <p className="text-[#D4AF37] tracking-[0.35em] text-xs md:text-sm mb-4">
              NOSSAS ESPECIALIDADES
            </p>

            <h2 className="text-4xl md:text-5xl font-light text-black mb-5">
              Excelência em cada detalhe
            </h2>

            <p className="text-neutral-600 max-w-2xl mx-auto leading-relaxed">
              Um atendimento premium, com foco em conforto, tecnologia e resultados
              naturais — do cuidado preventivo às reabilitações completas.
            </p>

            <div className="mt-7 flex items-center justify-center gap-3">
              <span className="h-[1px] w-10 bg-[#D4AF37]/60" />
              <span className="h-[3px] w-10 bg-[#D4AF37] rounded-full" />
              <span className="h-[1px] w-10 bg-[#D4AF37]/60" />
            </div>
          </div>
        </Reveal>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Reveal key={service.title} delay={index * 120}>
                <div className="group relative h-full p-8 md:p-5 border-2 border-neutral-200 rounded-2xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-3 bg-white">
                  {/* Glow dourado animado */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-[#D4AF37]/12 via-transparent to-[#D4AF37]/12 blur-2xl" />

                  {/* borda dourada sutil no hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 ring-1 ring-[#D4AF37]/25" />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Tag + Icon */}
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="w-14 h-14 flex items-center justify-center rounded-full border border-[#D4AF37] text-[#D4AF37] transition-all duration-500 group-hover:bg-[#D4AF37] group-hover:text-white">
                        <Icon size={28} />
                      </div>

                      <span className="text-[11px] tracking-[0.25em] uppercase text-neutral-500 bg-neutral-100 px-3 py-2 rounded-full border border-neutral-200 group-hover:border-[#D4AF37]/30 group-hover:bg-[#D4AF37]/10 group-hover:text-neutral-700 transition-all duration-500">
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-medium text-black mb-3">
                      {service.title}
                    </h3>

                    <p className="text-neutral-600 leading-relaxed flex-1">
                      {service.desc}
                    </p>

                    {/* linha animada */}
                    <div className="mt-6 w-0 group-hover:w-16 h-[2px] bg-[#D4AF37] transition-all duration-500" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}