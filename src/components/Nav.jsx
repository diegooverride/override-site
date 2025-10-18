// src/components/Nav.jsx
"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import SvgLogo from "./Logo";
import ThemePicker from "./ThemePicker";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [logoReady, setLogoReady] = useState(false);   // animação ao abrir
  const [logoLift, setLogoLift] = useState(false);     // micro-lift ao rolar

  // Mantém seu comportamento de "active" e fecha o drawer ao clicar
  useEffect(() => {
    const links = document.querySelectorAll("header nav a.nav-link");
    const onClick = (link) => () => {
      links.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      setOpen(false);
    };
    links.forEach((link) => link.addEventListener("click", onClick(link)));
    return () =>
      links.forEach((link) => link.removeEventListener("click", onClick(link)));
  }, []);

  // Bloqueia/desbloqueia scroll quando o drawer estiver aberto
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  // Animação da logo no mobile: entra suave ao montar + “lift” quando começar a rolar
  useEffect(() => {
    const t = setTimeout(() => setLogoReady(true), 120); // pequeno atraso p/ suavizar
    const onScroll = () => setLogoLift(window.scrollY > 6);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="w-full sticky top-0 z-40 backdrop-blur-md">
      {/* Barra única que funciona para mobile e desktop */}
      <div
        className="
          mx-auto max-w-6xl
          grid items-center
          px-4 py-4 md:px-6 md:py-6
          grid-cols-[auto_1fr_auto] md:grid-cols-[1fr_auto_1fr]
        "
      >
        {/* ESQUERDA */}
        <div className="flex items-center gap-2">
          {/* Mobile: hambúrguer */}
          <button
            className="btn-icon-accent md:hidden"
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Desktop: logo à esquerda */}
          <a href="/" className="hidden md:inline-flex items-center">
            <SvgLogo className="h-8 w-auto md:h-11 lg:h-12" />
          </a>
        </div>

        {/* CENTRO */}
        {/* Mobile: logo centralizada com animação suave */}
        <a
          href="/"
          className="md:hidden justify-self-center flex items-center"
          // classe dinâmica p/ animar
          data-anim={logoReady ? "in" : "out"}
          data-lift={logoLift ? "on" : "off"}
        >
          <SvgLogo className="h-9 w-auto sm:h-10" />
        </a>

        {/* Desktop: menu inline central */}
        <nav className="hidden md:flex items-center justify-center gap-8 text-sm md:text-base">
          <a href="#home" className="nav-link">Home</a>
          <a href="#services" className="nav-link">Serviços</a>
          <a href="#portfolio" className="nav-link">Portfólio</a>
          <a href="#contact" className="nav-link">Contato</a>
        </nav>

        {/* DIREITA: Tema (sempre visível) */}
        <div className="justify-self-end">
          <ThemePicker />
        </div>
      </div>

      {/* Drawer Mobile */}
      {open && (
        <>
          <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setOpen(false)} />
          <aside
            className={`fixed left-0 top-0 z-50 h-dvh w-72 max-w-[85%] border-r border-white/10
                        bg-[rgb(var(--bg))] p-4 transition-transform duration-300
                        ${open ? "translate-x-0" : "-translate-x-full"}`}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm opacity-70">Menu</span>
              <button className="btn-icon-accent" aria-label="Fechar menu" onClick={() => setOpen(false)}>
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="grid gap-3 text-base">
              <a href="#home" className="nav-link py-2">Home</a>
              <a href="#services" className="nav-link py-2">Serviços</a>
              <a href="#portfolio" className="nav-link py-2">Portfólio</a>
              <a href="#contact" className="nav-link py-2">Contato</a>
            </nav>
          </aside>
        </>
      )}

      {/* estilos locais para a animação da logo no mobile */}
      <style jsx>{`
        /* estado inicial (fora de cena) */
        a.md\\:hidden[data-anim="out"] {
          opacity: 0;
          transform: translateY(-4px);
        }
        /* estado visível (fade + slide) */
        a.md\\:hidden[data-anim="in"] {
          opacity: 1;
          transform: translateY(0);
          transition: opacity .35s ease, transform .35s ease;
        }
        /* micro-lift quando começar a rolar (quase imperceptível, só dá vida) */
        a.md\\:hidden[data-anim="in"][data-lift="on"] {
          transform: translateY(-1px);
        }
      `}</style>
    </header>
  );
}
