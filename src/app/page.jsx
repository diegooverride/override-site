"use client";
import { useEffect, useRef, useState } from "react";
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
  const [showTop, setShowTop] = useState(false);
  const [cardWidth, setCardWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(projects.length);
  const [showContactModal, setShowContactModal] = useState(false);
  const [sendingContact, setSendingContact] = useState(false);
  const [contactError, setContactError] = useState("");
  const currentIndexRef = useRef(projects.length);
  const initializedRef = useRef(false);
  const loopedProjects = [...projects, ...projects, ...projects];
  const autoPlayRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 180);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    const measure = () => {
      const el = projectsRef.current;
      if (!el || el.children.length < 2) return;
      const first = el.children[0];
      const second = el.children[1];
      const delta = second.offsetLeft - first.offsetLeft;
      const width = delta || first.getBoundingClientRect().width;
      setCardWidth(width);
      const target = initializedRef.current ? currentIndexRef.current : projects.length;
      if (!initializedRef.current) {
        initializedRef.current = true;
        currentIndexRef.current = target;
        setCurrentIndex(target);
      }
      el.scrollTo({ left: target * width, behavior: "auto" });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const snapToIndex = (idx, behavior = "smooth") => {
    const el = projectsRef.current;
    if (!el || !cardWidth) return;
    el.scrollTo({ left: idx * cardWidth, behavior });
  };

  const scrollProjects = (dir) => {
    const base = projects.length;
    if (!cardWidth) return;
    let next = currentIndexRef.current + (dir === "left" ? -1 : 1);

    if (next < base) {
      next += base;
      snapToIndex(next, "auto");
    } else if (next >= base * 2) {
      next -= base;
      snapToIndex(next, "auto");
    }

    requestAnimationFrame(() => snapToIndex(next));
    currentIndexRef.current = next;
    setCurrentIndex(next);
  };

  useEffect(() => {
    if (!cardWidth) return;
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(() => scrollProjects("right"), 4500);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [cardWidth]);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactError("");
    setShowContactModal(false);

    const form = e.target;
    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const message = (data.get("message") || "").toString().trim();

    setSendingContact(true);
    try {
      const styles = window.getComputedStyle(document.documentElement);
      const accent =
        styles.getPropertyValue("--accent").trim() || "139 92 246";
      const textColor =
        styles.getPropertyValue("--text").trim() || "15 16 22";

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, accent, textColor }),
      });

      const json = await res.json();
      if (!res.ok || !json?.ok) {
        throw new Error(json?.error || "Falha ao enviar mensagem.");
      }

      form.reset();
      setShowContactModal(true);
    } catch (error) {
      setContactError("Não foi possível enviar. Tente novamente em instantes.");
    } finally {
      setSendingContact(false);
    }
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
          <div className="relative lg:overflow-hidden">
            <button
              onClick={() => scrollProjects("left")}
              className="absolute left-3 md:left-6 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 backdrop-blur"
              aria-label="Anterior"
              style={{
                border: "1px solid rgb(var(--accent) / 0.45)",
                backgroundColor: "rgb(var(--bg) / 0.7)",
                boxShadow: "0 6px 20px rgb(var(--accent) / 0.18)",
                color: "rgb(var(--accent))",
              }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              ref={projectsRef}
              className="flex gap-3 md:gap-6 overflow-x-auto scroll-smooth px-0 md:px-6 lg:px-0 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
            >
              {loopedProjects.map((p, idx) => (
                <motion.article
                  key={`${p.id}-${idx}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35 }}
                  className="w-[calc(100vw-3rem)] min-w-[calc(100vw-3rem)] max-w-[calc(100vw-3rem)] sm:min-w-[420px] sm:max-w-none lg:w-[calc((100%_-_1.5rem)/2)] lg:min-w-[calc((100%_-_1.5rem)/2)] lg:max-w-[calc((100%_-_1.5rem)/2)] flex-shrink-0 snap-start overflow-hidden rounded-3xl border bg-zinc-900/50 backdrop-blur-md transition hover:scale-[1.01]"
                  style={{
                    borderColor: "rgb(var(--accent) / 0.35)",
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-64 md:h-72 w-full object-cover object-top"
                  />
                  <div className="p-6">
                    <h3
                      className="text-lg font-semibold"
                      style={{ color: "rgb(var(--accent))" }}
                    >
                      {p.title}
                    </h3>
                    <p className="text-sm opacity-80">{p.description}</p>
                    <a
                      href={p.preview}
                      target="_blank"
                      className="mt-3 inline-flex items-center hover:underline"
                      rel="noreferrer"
                      style={{ color: "rgb(var(--accent))" }}
                    >
                      Preview <ExternalLink className="ml-1 h-4 w-4" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>

            <button
              onClick={() => scrollProjects("right")}
              className="absolute right-4 md:right-6 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 backdrop-blur"
              aria-label="Proximo"
              style={{
                border: "1px solid rgb(var(--accent) / 0.45)",
                backgroundColor: "rgb(var(--bg) / 0.7)",
                boxShadow: "0 6px 20px rgb(var(--accent) / 0.18)",
                color: "rgb(var(--accent))",
              }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </section>

        {/* CONTATO */}
        <section id="contact" className="section">
          <div
            className="rounded-3xl border bg-zinc-900/50 p-8 backdrop-blur"
            style={{
              borderColor: "rgb(var(--accent) / 0.35)",
              boxShadow: "0 14px 28px rgb(var(--accent) / 0.14)",
            }}
          >
            <h2 className="text-center text-2xl font-semibold">
              Vamos conversar?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-center opacity-80">
              Envie sua mensagem e vamos transformar sua ideia em realidade.
            </p>
            <form
              className="mx-auto mt-6 grid gap-4 md:max-w-xl"
              onSubmit={handleContactSubmit}
            >
              <input
                name="name"
                className="rounded-xl border bg-transparent px-4 py-3 outline-none"
                placeholder="Nome"
                required
                style={{
                  borderColor: "rgb(var(--accent) / 0.28)",
                }}
              />
              <input
                name="email"
                type="email"
                className="rounded-xl border bg-transparent px-4 py-3 outline-none"
                placeholder="Email"
                required
                style={{
                  borderColor: "rgb(var(--accent) / 0.28)",
                }}
              />
              <textarea
                name="message"
                rows={4}
                className="rounded-xl border bg-transparent px-4 py-3 outline-none"
                placeholder="Sua mensagem"
                required
                style={{
                  borderColor: "rgb(var(--accent) / 0.28)",
                }}
              />
              <button
                className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={sendingContact}
              >
                {sendingContact ? "Enviando..." : "Enviar Mensagem"}
              </button>
              {contactError && (
                <p className="text-sm text-red-400">{contactError}</p>
              )}
            </form>
          </div>
        </section>
        {/* FOOTER */}
        <footer className="border-t border-white/10 bg-black/40">
          <div className="mx-auto max-w-6xl px-6 py-10">
            <div className="flex flex-col items-center gap-3 text-center">
              <Logo className="h-9 w-auto" />
            </div>
          </div>
          {showTop && (
            <a
              href="#home"
              aria-label="Voltar ao topo"
              className="fixed bottom-5 right-5 inline-flex h-12 w-12 items-center justify-center rounded-full text-xl text-white shadow-lg transition hover:-translate-y-0.5 active:translate-y-0"
              style={{
                border: "1px solid rgb(var(--accent) / 0.6)",
                background:
                  "radial-gradient(circle at 30% 30%, rgb(var(--accent) / 0.4), transparent 60%), linear-gradient(135deg, rgb(var(--accent) / 0.9), rgb(var(--accent) / 0.65))",
                boxShadow: "0 10px 25px rgb(var(--accent) / 0.35)",
              }}
              dangerouslySetInnerHTML={{ __html: "&#8593;" }}
            ></a>
          )}
        </footer>
      </div>

      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6">
          <div
            className="w-full max-w-sm rounded-3xl p-6 text-center backdrop-blur-md"
            style={{
              backgroundColor: "rgb(var(--bg) / 0.92)",
              border: "1px solid rgb(var(--accent) / 0.35)",
              boxShadow: "0 20px 50px rgb(var(--accent) / 0.25)",
            }}
          >
            <div
              className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full"
              style={{
                backgroundColor: "rgb(var(--accent) / 0.18)",
                color: "rgb(var(--accent))",
              }}
            >
              ✓
            </div>
            <h3 className="text-lg font-semibold text-white">Mensagem enviada</h3>
            <p className="mt-2 text-sm text-white/80">
              Recebemos seu contato. Em breve retornaremos a partir de{" "}
              <span style={{ color: "rgb(var(--accent))" }}>contato@override.dev.br</span>.
            </p>
            <button
              type="button"
              onClick={() => setShowContactModal(false)}
              className="btn-secondary mt-4 w-full justify-center"
            >
              Ok
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
