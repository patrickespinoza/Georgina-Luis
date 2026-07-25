// Frase.jsx

import React from "react";
import { motion } from "framer-motion";
import { Heart, Leaf } from "lucide-react";

const contenedor = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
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
    x: -40,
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
    x: 40,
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

export default function Frase() {
  return (
    <motion.section
      variants={contenedor}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.2,
      }}
      className="relative isolate flex min-h-[650px] w-full items-center overflow-hidden bg-[#F5F2ED] px-5 py-24 sm:px-8 md:min-h-[760px] md:py-32 lg:px-12"
    >
      {/* FONDO PRINCIPAL */}
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[#F5F2ED]" />

      {/* FRANJA SUPERIOR LAVANDA */}
      <motion.div
        variants={aparecerDerecha}
        className="pointer-events-none absolute right-0 top-0 -z-20 h-[22%] w-[68%] bg-[#8D78A3]/12 sm:w-[58%] lg:h-[26%] lg:w-[42%]"
      />

      {/* FRANJA INFERIOR SALVIA */}
      <motion.div
        variants={aparecerIzquierda}
        className="pointer-events-none absolute bottom-0 left-0 -z-20 h-[20%] w-[65%] bg-[#8E9880]/13 sm:w-[55%] lg:h-[24%] lg:w-[40%]"
      />

      {/* LÍNEAS DECORATIVAS DEL FONDO */}
      <div className="pointer-events-none absolute left-[7%] top-0 -z-10 hidden h-full w-px bg-[#8E9880]/12 md:block" />

      <div className="pointer-events-none absolute right-[7%] top-0 -z-10 hidden h-full w-px bg-[#8D78A3]/12 md:block" />

      {/* TEXTURA DE PAPEL */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.4'/%3E%3C/svg%3E\")",
        }}
      />

      {/* COMILLAS DECORATIVAS */}
      <motion.span
        variants={aparecerDerecha}
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 bottom-8 -z-10 rotate-180 font-serif text-[9rem] leading-none text-[#8D78A3]/[0.08] sm:right-4 sm:text-[12rem] md:right-[8%] md:text-[16rem]"
      >
        “
      </motion.span>

      {/* HOJAS SUPERIORES */}
      <motion.svg
        variants={aparecerDerecha}
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-40 w-32 text-[#8D78A3]/20 sm:h-56 sm:w-44 md:h-72 md:w-56"
        viewBox="0 0 220 300"
        fill="none"
      >
        <path
          d="M207 8C166 52 137 97 120 149C107 189 85 233 42 286"
          stroke="currentColor"
          strokeWidth="1.2"
        />

        <path
          d="M164 56C184 57 198 67 207 84M146 91C166 91 181 101 191 119M128 129C148 129 163 140 172 157M111 168C130 169 144 179 153 197M91 207C110 208 124 219 132 236"
          stroke="currentColor"
          strokeWidth="1.2"
        />

        <path
          d="M164 56C150 43 145 29 148 13M146 91C130 80 124 66 125 50M128 129C111 119 104 105 105 88M111 168C93 158 85 143 86 126M91 207C73 197 65 182 66 165"
          stroke="currentColor"
          strokeWidth="1.2"
        />

        <ellipse
          cx="181"
          cy="70"
          rx="8"
          ry="17"
          transform="rotate(48 181 70)"
          fill="currentColor"
          opacity="0.2"
        />

        <ellipse
          cx="135"
          cy="72"
          rx="8"
          ry="17"
          transform="rotate(-42 135 72)"
          fill="currentColor"
          opacity="0.14"
        />
      </motion.svg>

      {/* HOJAS INFERIORES */}
      <motion.svg
        variants={aparecerIzquierda}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-44 w-36 rotate-180 text-[#8E9880]/22 sm:h-60 sm:w-48 md:h-72 md:w-56"
        viewBox="0 0 220 300"
        fill="none"
      >
        <path
          d="M207 8C166 52 137 97 120 149C107 189 85 233 42 286"
          stroke="currentColor"
          strokeWidth="1.2"
        />

        <path
          d="M164 56C184 57 198 67 207 84M146 91C166 91 181 101 191 119M128 129C148 129 163 140 172 157M111 168C130 169 144 179 153 197M91 207C110 208 124 219 132 236"
          stroke="currentColor"
          strokeWidth="1.2"
        />

        <path
          d="M164 56C150 43 145 29 148 13M146 91C130 80 124 66 125 50M128 129C111 119 104 105 105 88M111 168C93 158 85 143 86 126M91 207C73 197 65 182 66 165"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </motion.svg>

      {/* CONTENIDO PRINCIPAL */}
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        

        {/* COMPOSICIÓN DE LA FRASE */}
        <div className="relative mx-auto mt-10 max-w-4xl sm:mt-12">
          {/* LÍNEA VERTICAL IZQUIERDA */}
          <motion.div
            variants={aparecerIzquierda}
            className="absolute bottom-0 left-0 top-0 hidden w-px bg-gradient-to-b from-transparent via-[#8E9880]/55 to-transparent sm:block"
          />

          {/* LÍNEA VERTICAL DERECHA */}
          <motion.div
            variants={aparecerDerecha}
            className="absolute bottom-0 right-0 top-0 hidden w-px bg-gradient-to-b from-transparent via-[#8D78A3]/55 to-transparent sm:block"
          />

          <div className="relative px-2 py-7 text-center sm:px-14 sm:py-10 md:px-20 md:py-14">
            {/* COMILLA SUPERIOR */}
            <motion.div
              variants={aparecer}
              className="mx-auto flex items-center justify-center gap-4"
            >
              <span className="h-px w-12 bg-[#8E9880]/50 sm:w-20" />

              <span className="font-serif text-5xl leading-none text-[#8D78A3]">
                “
              </span>

              <span className="h-px w-12 bg-[#8E9880]/50 sm:w-20" />
            </motion.div>

            {/* FRASE */}
            <motion.blockquote
              variants={aparecer}
              className="mx-auto mt-7 max-w-3xl font-serif text-[1.8rem] font-normal leading-[1.55] text-[#8D78A3] sm:text-[2.25rem] md:text-[2.7rem] lg:text-[3.15rem] lg:leading-[1.48]"
            >
              Sea lo que sea de lo que estén hechas nuestras almas, la tuya y la
              mía están hechas de lo mismo.
            </motion.blockquote>

            {/* DETALLE CENTRAL */}
            <motion.div
              variants={aparecer}
              className="mt-9 flex items-center justify-center gap-3"
            >
              <span className="h-px w-10 bg-[#8E9880]/55 sm:w-16" />

              <Leaf
                size={15}
                strokeWidth={1.2}
                className="-rotate-[25deg] text-[#8E9880]"
              />

              <span className="h-2 w-2 rotate-45 border border-[#8D78A3]" />

              <Leaf
                size={15}
                strokeWidth={1.2}
                className="rotate-[25deg] scale-x-[-1] text-[#8E9880]"
              />

              <span className="h-px w-10 bg-[#8E9880]/55 sm:w-16" />
            </motion.div>

            {/* AUTOR */}
            <motion.div
              variants={aparecer}
              className="mt-8"
            >
              <p className="font-serif text-xl italic text-[#8E9880] sm:text-2xl">
                Emily Brontë
              </p>

              <p className="mt-2 text-[8px] uppercase tracking-[0.35em] text-[#8D78A3] sm:text-[9px]">
                Cumbres Borrascosas
              </p>
            </motion.div>
          </div>
        </div>

        {/* CIERRE */}
        <motion.div
          variants={aparecer}
          className="mx-auto mt-10 flex max-w-md items-center justify-center gap-4 sm:mt-12"
        >
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#8E9880]/45" />

          <span className="h-2 w-2 rotate-45 bg-[#8D78A3]" />

          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#8E9880]/45" />
        </motion.div>
      </div>
    </motion.section>
  );
}