"use client";
import { Boxes, Code2, Zap } from "lucide-react";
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
];

export default function ServicesCarousel() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 pb-20">
      <h2 className="mb-6 text-center text-2xl font-semibold">
        Nossos Serviços
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl border border-purple-700/40 bg-zinc-900/40 p-5 shadow-md backdrop-blur-md"
          >
            <div className="mb-3">{s.icon}</div>
            <h3 className="text-base font-semibold text-purple-300">
              {s.title}
            </h3>
            <p className="mt-1 text-sm opacity-80">{s.desc}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
