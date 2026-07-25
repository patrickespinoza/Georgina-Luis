// Vestimenta.jsx

import React from "react";
import { motion } from "framer-motion";
import {
  Check,
  Heart,
  Shirt,
  Sparkles,
  UsersRound,
} from "lucide-react";

const contenedor = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.12,
    },
  },
};

const aparecer = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const aparecerIzquierda = {
  hidden: {
    opacity: 0,
    x: -45,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const aparecerDerecha = {
  hidden: {
    opacity: 0,
    x: 45,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const recomendaciones = [
  "Etiqueta/gala",
  "Mujeres vestido largo",
  "Hombres traje",
  "No colores claros"
];

export default function Vestimenta() {
  return (
    <motion.section
      variants={contenedor}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      className="relative isolate w-full overflow-hidden bg-[#F5F2ED] px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      {/* FONDO PRINCIPAL */}
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[#F5F2ED]" />

      {/* BLOQUE LAVANDA SUPERIOR */}
      <div className="pointer-events-none absolute right-0 top-0 -z-20 h-[230px] w-[58%] bg-[#8D78A3]/10 sm:h-[310px] lg:w-[42%]" />

      {/* BLOQUE SALVIA INFERIOR */}
      <div className="pointer-events-none absolute bottom-0 left-0 -z-20 h-[250px] w-[62%] bg-[#8E9880]/12 sm:h-[330px] lg:w-[44%]" />

      {/* LÍNEAS VERTICALES */}
      <div className="pointer-events-none absolute left-[7%] top-0 -z-10 hidden h-full w-px bg-[#8E9880]/15 md:block" />

      <div className="pointer-events-none absolute right-[7%] top-0 -z-10 hidden h-full w-px bg-[#8D78A3]/15 md:block" />

      {/* TEXTURA */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.4'/%3E%3C/svg%3E\")",
        }}
      />

      {/* RAMA SUPERIOR */}
      <motion.svg
        variants={aparecerDerecha}
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-4 h-48 w-36 text-[#8D78A3]/17 sm:h-64 sm:w-48"
        viewBox="0 0 220 300"
        fill="none"
      >
        <path
          d="M207 8C166 52 137 97 120 149C107 189 85 233 42 286"
          stroke="currentColor"
          strokeWidth="1.15"
        />

        <path
          d="M164 56C184 57 198 67 207 84M146 91C166 91 181 101 191 119M128 129C148 129 163 140 172 157M111 168C130 169 144 179 153 197"
          stroke="currentColor"
          strokeWidth="1.15"
        />

        <path
          d="M164 56C150 43 145 29 148 13M146 91C130 80 124 66 125 50M128 129C111 119 104 105 105 88M111 168C93 158 85 143 86 126"
          stroke="currentColor"
          strokeWidth="1.15"
        />
      </motion.svg>

      {/* RAMA INFERIOR */}
      <motion.svg
        variants={aparecerIzquierda}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-10 h-52 w-40 rotate-180 text-[#8E9880]/20 sm:h-64 sm:w-48"
        viewBox="0 0 220 300"
        fill="none"
      >
        <path
          d="M207 8C166 52 137 97 120 149C107 189 85 233 42 286"
          stroke="currentColor"
          strokeWidth="1.15"
        />

        <path
          d="M164 56C184 57 198 67 207 84M146 91C166 91 181 101 191 119M128 129C148 129 163 140 172 157M111 168C130 169 144 179 153 197"
          stroke="currentColor"
          strokeWidth="1.15"
        />
      </motion.svg>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* ENCABEZADO */}
        <motion.div
          variants={aparecer}
          className="mx-auto mb-14 max-w-3xl text-center md:mb-20"
        >

          <h2 className="mt-5 font-serif text-5xl font-normal leading-[0.95] text-[#8D78A3] sm:text-6xl md:text-7xl">
            Código de vestimenta
          </h2>


        </motion.div>

        {/* COMPOSICIÓN EDITORIAL */}
        <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.72fr_1.15fr_0.72fr] lg:gap-0">
          {/* COLUMNA IZQUIERDA */}
          <motion.div
            variants={aparecerIzquierda}
            className="order-2 lg:order-1 lg:pr-10"
          >
            <div className="border-l border-[#8E9880]/45 pl-6 sm:pl-8 lg:border-l-0 lg:border-r lg:pl-0 lg:pr-9 lg:text-right">
              <p className="text-[8px] uppercase tracking-[0.45em] text-[#8E9880]">
                Estilo sugerido
              </p>

              <h3 className="mt-4 font-serif text-4xl leading-tight text-[#8D78A3] sm:text-5xl">
                Formal
                <span className="block italic">elegante</span>
              </h3>

              <div className="mt-7 flex items-center gap-4 lg:justify-end">
                <span className="h-px w-14 bg-[#8E9880]/55" />

                <Sparkles
                  size={15}
                  strokeWidth={1.2}
                  className="text-[#8D78A3]"
                />
              </div>

              <p className="mt-7 text-sm leading-8 text-[#8E9880] sm:text-base">
                Para acompañar el estilo de nuestra celebración, te invitamos a
                elegir un atuendo formal
              </p>

            </div>
          </motion.div>

          {/* IMAGEN CENTRAL */}
          <motion.div
            variants={aparecer}
            className="order-1 relative mx-auto w-full max-w-[580px] lg:order-2"
          >
            {/* SOMBRA */}
            <div className="pointer-events-none absolute bottom-[-28px] left-[12%] right-[12%] h-20 rounded-full bg-[#8E9880]/20 blur-3xl" />

            {/* MARCO DESPLAZADO */}
            <div className="pointer-events-none absolute -left-4 top-5 h-full w-full border border-[#8D78A3]/30 sm:-left-7 sm:top-8" />

            <div className="pointer-events-none absolute -right-3 -top-4 h-full w-full border border-[#8E9880]/22 sm:-right-6 sm:-top-7" />

            {/* FOTOGRAFÍA */}
            <div className="relative bg-[#F5F2ED] p-3 shadow-[0_35px_90px_rgba(92,95,82,0.17)] sm:p-4">
              <div className="relative h-[520px] overflow-hidden bg-[#8E9880]/10 sm:h-[650px] md:h-[740px] lg:h-[700px] xl:h-[780px]">
                <img
                  src="/dresscode.png"
                  alt="Código de vestimenta formal elegante"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />

                {/* SELLO SUPERIOR */}
                <div className="absolute left-1/2 top-7 -translate-x-1/2">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F5F2ED]/80 bg-[#8E9880]/35 text-[#F5F2ED] shadow-lg backdrop-blur-sm">
                    <Shirt size={20} strokeWidth={1.25} />
                  </div>
                </div>

              </div>
            </div>

            
          </motion.div>

          {/* COLUMNA DERECHA */}
          <motion.div
            variants={aparecerDerecha}
            className="order-3 lg:pl-10"
          >
            <div className="border-l border-[#8D78A3]/40 pl-6 sm:pl-8 lg:pl-9">
              <p className="text-[8px] uppercase tracking-[0.45em] text-[#8D78A3]">
                Recomendaciones
              </p>

              <div className="mt-7 space-y-5">
                {recomendaciones.map((recomendacion) => (
                  <div
                    key={recomendacion}
                    className="flex items-start gap-4 border-b border-[#8E9880]/20 pb-5 last:border-b-0"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8E9880]/40 text-[#8E9880]">
                      <Check size={14} strokeWidth={1.6} />
                    </span>

                    <p className="pt-1 font-serif text-lg leading-6 text-[#8D78A3]">
                      {recomendacion}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-4">
                <Heart
                  size={15}
                  strokeWidth={1.2}
                  className="text-[#8D78A3]"
                />

                <span className="h-px flex-1 bg-[#8E9880]/40" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* CIERRE */}
        <motion.div
          variants={aparecer}
          className="mx-auto mt-16 flex max-w-2xl flex-col items-center text-center md:mt-20"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-14 bg-[#8E9880]/45 sm:w-24" />

            <span className="h-2 w-2 rotate-45 bg-[#8D78A3]" />

            <span className="h-px w-14 bg-[#8E9880]/45 sm:w-24" />
          </div>

          <p className="mt-6 font-serif text-xl italic leading-8 text-[#8E9880] sm:text-2xl">
            Gracias por acompañarnos.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}