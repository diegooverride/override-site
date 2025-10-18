"use client";
import { useRef } from "react";
import { Code2, Boxes, Zap, ArrowRightLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Boxes className="h-6 w-6 text-emerald-400" />,
    title: "Sites e Landing Pages",
    desc: "Interfaces rápidas, responsivas e visualmente atraentes.",
  },
  {
    icon: <Code2 className="h-6 w-6 text-emerald-400" />,
    title: "APIs e Sistemas Web",
    desc: "Back-ends robustos e escaláveis para suas aplicações.",
  },
  {
    icon: <Zap className="h-6 w-6 text-emerald-400" />,
    title: "Integrações e Automações",
    desc: "Conectamos sistemas e automatizamos processos.",
  },
  {
    icon: <ArrowRightLeft className="h-6 w-6 text-emerald-400" />,
    title: "Manutenção e Suporte",
    desc: "Estabilidade e evolução contínua dos seus sistemas.",
  },
];

export default function ServicesCarousel() {
  const ref = useRef(null);
  const scroll = (dir) => {
    const el = ref.current;
    if (!el) return;
    const amount = el.clientWidth * 0.9;
    el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
  };

  return (
    <section id="services" className="mx-auto max-w-6xl px-6 pb-20">
      <h2 className="mb-6 text-center text-2xl font-semibold">Nossos Serviços</h2>

      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full border border-purple-600/40 bg-zinc-900/60 p-2 backdrop-blur hover:bg-zinc-900/80"
          aria-label="Anterior"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={ref}
          className="flex gap-4 overflow-x-auto scroll-smooth px-10 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x"
        >
          {services.map((s, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="min-w-[270px] snap-start rounded-2xl border border-purple-700/40 bg-zinc-900/40 p-5 shadow-md backdrop-blur-md"
            >
              <div className="mb-3">{s.icon}</div>
              <h3 className="text-base font-semibold text-purple-300">{s.title}</h3>
              <p className="mt-1 text-sm opacity-80">{s.desc}</p>
            </motion.article>
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full border border-purple-600/40 bg-zinc-900/60 p-2 backdrop-blur hover:bg-zinc-900/80"
          aria-label="Próximo"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
