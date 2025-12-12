"use client";
import { Boxes, Code2, Zap } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Boxes,
    title: "Sites e Landing Pages",
    desc: "Interfaces rapidas, responsivas e focadas em conversao.",
  },
  {
    icon: Code2,
    title: "APIs e Sistemas Web",
    desc: "Back-ends escalaveis, seguros e prontos para crescer.",
  },
  {
    icon: Zap,
    title: "Integracoes e Automacoes",
    desc: "Conectamos sistemas e eliminamos tarefas manuais.",
  },
];

export default function ServicesCarousel() {
  return (
    <section id="services" className="section pt-0">
      <h2 className="mb-6 text-center text-2xl font-semibold">
        Nossos Servicos
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map(({ icon: Icon, title, desc }, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            whileHover={{ y: -8 }}
            className="group relative flex min-h-[280px] flex-col items-center justify-center gap-5 rounded-3xl border bg-zinc-900/60 p-7 md:p-8 shadow-[0_12px_30px_rgb(0_0_0_/_0.45)] backdrop-blur-md transition-all duration-300 ease-out hover:shadow-[0_20px_50px_rgb(var(--accent)_/_0.22)]"
            style={{
              borderColor: "rgb(var(--accent) / 0.35)",
            }}
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,rgb(var(--accent)),#7c9bff)] text-white shadow-[0_15px_35px_rgb(var(--accent)_/_0.25)] transition-transform duration-300 ease-out group-hover:scale-105">
                <Icon className="h-10 w-10" aria-hidden />
                <span className="sr-only">{title}</span>
                <div className="absolute inset-0 rounded-2xl bg-white/5 opacity-0 transition-opacity duration-300 group-hover:opacity-30" />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-white/75">{desc}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
