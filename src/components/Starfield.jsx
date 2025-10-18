"use client";
import { useEffect, useRef } from "react";

// canvas fixo cobrindo a tela inteira, atrás do conteúdo
export default function Starfield({ density = 160, speed = 0.18 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const c = canvasRef.current;
    const ctx = c.getContext("2d");

    const resize = () => {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: density }, () => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      z: Math.random() * 1 + 0.3,
    }));

    let raf = 0;
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#fff";
      for (const s of stars) {
        ctx.globalAlpha = s.z * 0.9;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.z * 1.3, 0, Math.PI * 2);
        ctx.fill();
        s.y += speed * (s.z + 0.2) * 2;
        if (s.y > c.height) {
          s.y = 0;
          s.x = Math.random() * c.width;
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [density, speed]);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" />;
}
