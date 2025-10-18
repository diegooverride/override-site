"use client";
import { ExternalLink } from "lucide-react";

export default function PortfolioCard({ project }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-purple-700/40 bg-zinc-900/40 shadow-lg backdrop-blur-md transition hover:scale-[1.02]">
      <img src={project.image} alt={project.title} className="h-48 w-full object-cover" />
      <div className="p-5">
        <h3 className="text-lg font-semibold text-purple-300">{project.title}</h3>
        <p className="text-sm opacity-80">{project.description}</p>
        <a
          href={project.preview}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center text-purple-400 hover:underline"
        >
          Preview <ExternalLink className="ml-1 h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
