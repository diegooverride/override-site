// src/app/layout.jsx
import "./../styles/globals.css";

export const metadata = {
  title: "Override Development",
  description: "Soluções digitais sob medida, com foco em performance e tecnologia.",
};

// evita FOUC: aplica dark logo no <head>
const themeScript = `
(function(){
  try {
    var t = localStorage.getItem('theme');
    var dark = t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
  } catch(e){}
})();
`;

const faviconHref =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%238b5cf6'/%3E%3Cpath d='M20 34l8 8 16-20' stroke='%23ffffff' stroke-width='5' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E";

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="icon" href={faviconHref} />
      </head>
      <body className="min-h-screen antialiased bg-zinc-50 text-zinc-900 dark:bg-[#0b0b0f] dark:text-white">
        {children}
      </body>
    </html>
  );
}
