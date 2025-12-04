"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import Starfield from "../components/Starfield";
import Nav from "../components/Nav";
import ServicesCarousel from "../components/ServicesCarousel";
import Logo from "../components/Logo";

const projects = [
  {
    id: 1,
    title: "Restaurante",
    description: "Cardapio digital com reservas e pedidos online.",
    preview: "https://restaurante.override.dev.br",
    image: "/img/projetos/restaurante.png",
  },
  {
    id: 2,
    title: "Cosplay",
    description: "Agenda de eventos, reservas e comunidade cosplay.",
    preview: "https://cosplay.override.dev.br",
    image: "/img/projetos/cosplay.png",
  },
  {
    id: 3,
    title: "Pizzaria",
    description: "Pedidos online com montagem de pizzas e checkout rapido.",
    preview: "https://pizzaria.override.dev.br",
    image: "/img/projetos/pizzaria.png",
  },
];

export default function Home() {
  const projectsRef = useRef(null);
  const scrollProjects = (dir) => {
    const el = projectsRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.9;
    el.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <main className="relative min-h-screen">
      {/* Camada 0: fundo sólido do tema */}
      <div
        className="fixed inset-0 z-0"
        style={{ backgroundColor: "rgb(var(--bg))" }}
        aria-hidden
      />

      {/* Camada 1: Starfield controlado por variáveis */}
      <div
        className="fixed inset-0 z-10 pointer-events-none"
        style={{
          opacity: "var(--space-alpha)",
          filter: "blur(var(--space-blur))",
        }}
        aria-hidden
      >
        <Starfield style={{ width: "100%", height: "100%" }} />
      </div>

      {/* Conteúdo */}
      <div className="relative z-20">
        <Nav />

        {/* HERO – centralizado + respiro extra */}
        <section
          id="home"
          className="section text-center pt-28 md:pt-40 lg:pt-48 pb-40 md:pb-52 lg:pb-80"
        >
          <motion.h1
            /* ... */
            className="hero-title mx-auto max-w-5xl font-extrabold leading-tight tracking-tight
                        text-4xl md:text-7xl lg:text-8xl"
            style={{ lineHeight: 1.22 }}
          >
            <span
              style={{
                display: "block",
                textAlign: "left",
                paddingLeft: "2.5rem",
              }}
            >
              Transformamos
            </span>
            <span
              style={{
                display: "block",
                textAlign: "right",
                paddingRight: "2.5rem",
              }}
            >
              negócios em
            </span>
            <span
              style={{
                display: "block",
                textAlign: "center",
                color: "var(--hero-highlight)",
              }}
            >
              experiências digitais.
            </span>
          </motion.h1>

          <motion.p
            /* ... */
            className="hero-sub mx-auto mt-6 max-w-2xl opacity-80 text-base md:text-lg"
          >
            Soluções digitais sob medida: sites modernos, rápidos e feitos para
            gerar resultado.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a href="#portfolio" className="btn-primary">
              Ver portfólio
            </a>
            <a href="#contact" className="btn-secondary">
              Solicitar orçamento
            </a>
          </motion.div>
        </section>

        {/* SERVIÇOS (carrossel) */}
        <section id="services" className="section pt-0">
          <ServicesCarousel />
        </section>

        {/* PORTFÓLIO */}
        <section id="portfolio" className="section">
          <h2 className="mb-6 text-center text-2xl font-semibold">
            Projetos Recentes
          </h2>
          <div className="relative">
            <button
              onClick={() => scrollProjects("left")}
              className="absolute left-4 md:left-6 top-1/2 z-10 -translate-y-1/2 rounded-full border border-purple-600/40 bg-zinc-900/70 p-2 backdrop-blur hover:bg-zinc-900/90"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              ref={projectsRef}
              className="flex gap-4 md:gap-6 overflow-x-auto scroll-smooth px-4 md:px-10 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
            >
              {projects.map((p) => (
                <motion.article
                  key={p.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="min-w-[90vw] sm:min-w-[420px] lg:min-w-[580px] flex-shrink-0 snap-start overflow-hidden rounded-3xl border border-purple-700/40 bg-zinc-900/40 shadow-lg backdrop-blur-md transition hover:scale-[1.01] dark:border-purple-400/20"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-64 md:h-72 w-full object-cover object-top"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-purple-300">
                      {p.title}
                    </h3>
                    <p className="text-sm opacity-80">{p.description}</p>
                    <a
                      href={p.preview}
                      target="_blank"
                      className="mt-3 inline-flex items-center text-purple-400 hover:underline"
                      rel="noreferrer"
                    >
                      Preview <ExternalLink className="ml-1 h-4 w-4" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>

            <button
              onClick={() => scrollProjects("right")}
              className="absolute right-4 md:right-6 top-1/2 z-10 -translate-y-1/2 rounded-full border border-purple-600/40 bg-zinc-900/70 p-2 backdrop-blur hover:bg-zinc-900/90"
              aria-label="Proximo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </section>

        {/* CONTATO */}
        <section id="contact" className="section">
          <div className="rounded-3xl border border-purple-700/30 bg-zinc-900/40 p-8 backdrop-blur">
            <h2 className="text-center text-2xl font-semibold">
              Vamos conversar?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-center opacity-80">
              Envie sua mensagem e vamos transformar sua ideia em realidade.
            </p>
            <form className="mx-auto mt-6 grid gap-4 md:max-w-xl">
              <input
                className="rounded-xl border border-zinc-700/40 bg-transparent px-4 py-3 outline-none focus:border-purple-500"
                placeholder="Nome"
              />
              <input
                type="email"
                className="rounded-xl border border-zinc-700/40 bg-transparent px-4 py-3 outline-none focus:border-purple-500"
                placeholder="Email"
              />
              <textarea
                rows={4}
                className="rounded-xl border border-zinc-700/40 bg-transparent px-4 py-3 outline-none focus:border-purple-500"
                placeholder="Sua mensagem"
              />
              <button className="btn-primary">Enviar Mensagem</button>
            </form>
          </div>
        </section>
        {/* FOOTER */}
        <footer className="border-t border-white/10 py-10">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <div className="inline-flex items-center justify-center gap-3 sm:justify-start">
              <Logo className="h-7 w-auto" />
              <span className="opacity-70">
                © {new Date().getFullYear()} Override Development
              </span>
            </div>
            <a
              href="#home"
              className="self-center text-sm opacity-80 hover:opacity-100 sm:self-auto"
            >
              Voltar ao topo
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}


