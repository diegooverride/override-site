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

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased bg-zinc-50 text-zinc-900 dark:bg-[#0b0b0f] dark:text-white">
        {children}
      </body>
    </html>
  );
}
