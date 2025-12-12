"use client";
import { Boxes, Code2, Zap } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Boxes className="h-6 w-6 text-[rgb(var(--accent))]" />,
    title: "Sites e Landing Pages",
    desc: "Interfaces rápidas, responsivas e visualmente atraentes.",
  },
  {
    icon: <Code2 className="h-6 w-6 text-[rgb(var(--accent))]" />,
    title: "APIs e Sistemas Web",
    desc: "Back-ends robustos e escaláveis para suas aplicações.",
  },
  {
    icon: <Zap className="h-6 w-6 text-[rgb(var(--accent))]" />,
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
            className="rounded-2xl border bg-zinc-900/50 p-5 shadow-md backdrop-blur-md"
            style={{
              borderColor: "rgb(var(--accent) / 0.35)",
              boxShadow: "0 10px 24px rgb(var(--accent) / 0.12)",
            }}
          >
            <div className="mb-3">{s.icon}</div>
            <h3
              className="text-base font-semibold"
              style={{ color: "rgb(var(--accent))" }}
            >
              {s.title}
            </h3>
            <p className="mt-1 text-sm opacity-80">{s.desc}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
