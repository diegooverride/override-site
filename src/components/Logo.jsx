import localFont from "next/font/local";
import * as React from "react";

const spaceAge = localFont({
  src: "../assets/fonts/space-age.woff2",
  display: "swap",
});

const SvgLogo = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="250mm"
    height="52mm"
    viewBox="0 0 200 52"
    aria-label="Override Development"
    className={spaceAge.className} // aplica a fonte só aqui
    {...props}
  >
    {/* OVERRIDE - usa a classe da fonte, sem fontFamily inline */}
    <text
      className={spaceAge.className}
      x={58.514}
      y={26.818}
      style={{
        fontSize: "33px",
        textAnchor: "start",
        fill: "var(--logo-title)",
        strokeWidth: 3.08615,
      }}
      transform="scale(.83819 1.19305)"
    >
      <tspan x={58.514} y={26.818}>
        OVERRIDE
      </tspan>
    </text>

    {/* Átomo / bolinhas */}
    <g transform="matrix(.22984 0 0 .22984 -19.969 -90.82)">
      <circle cx={145.858} cy={434.615} r={21.598} style={{ fill: "var(--logo-accent)" }} />
      <circle cx={117.426} cy={496.467} r={21.598} style={{ fill: "var(--logo-accent)" }} />
      <circle cx={199.237} cy={587.521} r={27.515} style={{ fill: "var(--logo-accent)" }} />
      <circle cx={273.562} cy={425.834} r={25.148} style={{ fill: "var(--logo-accent)" }} />
      <circle cx={201.379} cy={491.018} r={33.728} style={{ fill: "var(--logo-accent)" }} />

      <path d="M198.817 514.201h10.651v55.621h-10.651z" style={{ fill: "var(--logo-accent)" }} />
      <path d="M494.043 99.536h10.651v55.621h-10.651z" style={{ fill: "var(--logo-accent)" }} transform="rotate(47.913)" />
      <path d="M175.533-480.98h10.651v55.621h-10.651z" style={{ fill: "var(--logo-accent)" }} transform="rotate(137.902)" />
      <path d="M488.329-180.256h10.651v55.621h-10.651z" style={{ fill: "var(--logo-accent)" }} transform="rotate(89.892)" />

      <circle cx={201.249} cy={491.917} r={24.556} style={{ fill: "var(--logo-core)" }} />
    </g>

    {/* DEVELOPMENT - Arial Bold */}
    <text
      xmlSpace="preserve"
      x={50.417}
      y={42.406}
      style={{
        fontWeight: "700",
        fontSize: "10px",
        fontFamily: "Arial, Helvetica, sans-serif",
        letterSpacing: "4.63021px",
        textAlign: "start",
        writingMode: "lr-tb",
        direction: "ltr",
        textAnchor: "start",
        fill: "var(--logo-subtitle)",
        strokeWidth: 0.264583,
      }}
    >
      DEVELOPMENT
    </text>
  </svg>
);

export default SvgLogo;
