// DireccionEvento.jsx

import React from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  MapPin,
  ArrowUpRight,
  Navigation,
  Heart,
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
    y: 26,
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

export default function DireccionEvento() {
  const enlaceMapa =
    "https://maps.app.goo.gl/12DUwYRcprUx9UJa7";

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
      <div className="pointer-events-none absolute right-0 top-0 -z-20 h-[260px] w-[46%] bg-[#8D78A3]/10 sm:h-[340px] lg:w-[35%]" />

      {/* BLOQUE SALVIA INFERIOR */}
      <div className="pointer-events-none absolute bottom-0 left-0 -z-20 h-[260px] w-[52%] bg-[#8E9880]/12 sm:h-[340px] lg:w-[38%]" />

      {/* LÍNEAS DE FONDO */}
      <div className="pointer-events-none absolute left-[8%] top-0 -z-10 hidden h-full w-px bg-[#8E9880]/12 md:block" />

      <div className="pointer-events-none absolute right-[8%] top-0 -z-10 hidden h-full w-px bg-[#8D78A3]/12 md:block" />

      {/* TEXTURA */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.038] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.4'/%3E%3C/svg%3E\")",
        }}
      />

      {/* DECORACIÓN SUPERIOR */}
      <motion.svg
        variants={aparecerDerecha}
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-0 h-52 w-40 text-[#8D78A3]/18 sm:h-72 sm:w-56"
        viewBox="0 0 220 300"
        fill="none"
      >
        <path
          d="M208 8C166 52 139 97 120 150C105 193 82 239 38 291"
          stroke="currentColor"
          strokeWidth="1.15"
        />

        <path
          d="M167 55C187 57 201 67 210 84M147 92C168 92 184 103 193 121M130 130C150 131 164 142 174 160M111 170C131 171 146 182 154 200"
          stroke="currentColor"
          strokeWidth="1.15"
        />

        <path
          d="M167 55C152 43 147 28 150 12M147 92C131 81 125 66 127 49M130 130C113 120 106 105 107 87M111 170C94 159 86 144 87 126"
          stroke="currentColor"
          strokeWidth="1.15"
        />
      </motion.svg>

      {/* DECORACIÓN INFERIOR */}
      <motion.svg
        variants={aparecerIzquierda}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -left-12 h-52 w-40 rotate-180 text-[#8E9880]/20 sm:h-72 sm:w-56"
        viewBox="0 0 220 300"
        fill="none"
      >
        <path
          d="M208 8C166 52 139 97 120 150C105 193 82 239 38 291"
          stroke="currentColor"
          strokeWidth="1.15"
        />

        <path
          d="M167 55C187 57 201 67 210 84M147 92C168 92 184 103 193 121M130 130C150 131 164 142 174 160M111 170C131 171 146 182 154 200"
          stroke="currentColor"
          strokeWidth="1.15"
        />

        <path
          d="M167 55C152 43 147 28 150 12M147 92C131 81 125 66 127 49M130 130C113 120 106 105 107 87M111 170C94 159 86 144 87 126"
          stroke="currentColor"
          strokeWidth="1.15"
        />
      </motion.svg>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* ENCABEZADO */}
        <motion.div
          variants={aparecer}
          className="mx-auto mb-14 max-w-3xl text-center md:mb-20"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#8E9880]/60 sm:w-16" />

            <Heart
              size={15}
              strokeWidth={1.25}
              className="text-[#8D78A3]"
            />

            <span className="h-px w-10 bg-[#8E9880]/60 sm:w-16" />
          </div>

          <p className="mt-6 text-[9px] uppercase tracking-[0.5em] text-[#8E9880] sm:text-[10px]">
            Fecha y ubicación
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl font-normal leading-tight text-[#8D78A3] sm:text-5xl md:text-6xl">
            El lugar donde comienza nuestra nueva historia
          </h2>
        </motion.div>

        {/* TARJETA PRINCIPAL */}
        <motion.div
          variants={aparecer}
          className="relative mx-auto max-w-5xl bg-[#F5F2ED] px-5 py-6 shadow-[0_30px_90px_rgba(79,83,72,0.14)] sm:px-7 sm:py-8"
        >
          {/* BORDE EXTERIOR */}
          <div className="pointer-events-none absolute inset-0 border border-[#8E9880]/30" />

          {/* BORDE INTERIOR */}
          <div className="pointer-events-none absolute inset-3 border border-[#8D78A3]/18 sm:inset-4" />

          <div className="relative grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr]">
            {/* FECHA */}
            <motion.div
              variants={aparecerIzquierda}
              className="relative flex min-h-[430px] flex-col items-center justify-center overflow-hidden bg-[#8E9880] px-7 py-12 text-center text-[#F5F2ED] sm:min-h-[500px] sm:px-10"
            >
              {/* CÍRCULOS DECORATIVOS */}
              <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full border border-[#F5F2ED]/15" />

              <div className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full border border-[#F5F2ED]/10" />

              <div className="pointer-events-none absolute -bottom-28 -right-20 h-64 w-64 rounded-full bg-[#F5F2ED]/[0.04]" />

              <div className="relative">
                <p className="text-[8px] uppercase tracking-[0.48em] text-[#F5F2ED]/65 sm:text-[9px]">
                  Guarda la fecha
                </p>

                <div className="mx-auto mt-6 h-px w-16 bg-[#F5F2ED]/50" />

                {/* SELLO DE FECHA */}
                <div className="relative mx-auto mt-10 flex h-56 w-56 flex-col items-center justify-center rounded-full border border-[#F5F2ED]/45 sm:h-64 sm:w-64">
                  <div className="absolute inset-2 rounded-full border border-[#F5F2ED]/18" />

                  <p className="font-serif text-[6rem] leading-none tracking-[-0.06em] sm:text-[7rem]">
                    29
                  </p>

                  <p className="mt-2 font-serif text-3xl italic sm:text-4xl">
                    Agosto
                  </p>

                  <span className="mt-5 h-px w-14 bg-[#F5F2ED]/45" />

                  <p className="mt-4 text-[8px] uppercase tracking-[0.42em] text-[#F5F2ED]/70">
                    Sábado
                  </p>
                </div>

                <div className="mt-9 flex items-center justify-center gap-4">
                  <span className="h-px w-10 bg-[#F5F2ED]/40" />

                  <CalendarDays
                    size={16}
                    strokeWidth={1.2}
                    className="text-[#F5F2ED]/85"
                  />

                  <span className="h-px w-10 bg-[#F5F2ED]/40" />
                </div>

                <p className="mt-5 font-serif text-3xl tracking-[0.16em] sm:text-4xl">
                  2026
                </p>
              </div>
            </motion.div>

            {/* INFORMACIÓN */}
            <motion.div
              variants={aparecerDerecha}
              className="relative flex flex-col justify-center px-7 py-12 sm:px-10 sm:py-14 md:px-14 lg:px-16 lg:py-16"
            >
              {/* ACENTO SUPERIOR */}
              <div className="absolute left-0 top-0 h-1 w-full bg-[#8D78A3]" />

              {/* HORA */}
              <motion.div
                variants={aparecer}
                className="grid grid-cols-[48px_1fr] gap-5 border-b border-[#8E9880]/25 pb-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#8D78A3]/35 text-[#8D78A3]">
                  <Clock3 size={19} strokeWidth={1.3} />
                </div>

                <div>
                  <p className="text-[8px] uppercase tracking-[0.4em] text-[#8E9880] sm:text-[9px]">
                    Hora de la celebración
                  </p>

                  <div className="mt-3 flex items-baseline gap-3">
                    <p className="font-serif text-4xl text-[#8D78A3] sm:text-5xl">
                      17:00
                    </p>

                    <span className="text-[9px] uppercase tracking-[0.3em] text-[#8E9880]">
                      Horas
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* LUGAR */}
              <motion.div
                variants={aparecer}
                className="mt-8 grid grid-cols-[48px_1fr] gap-5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#8E9880]/40 text-[#8E9880]">
                  <MapPin size={19} strokeWidth={1.3} />
                </div>

                <div>
                  <p className="text-[8px] uppercase tracking-[0.4em] text-[#8E9880] sm:text-[9px]">
                    Lugar
                  </p>

                  <h3 className="mt-3 font-serif text-2xl leading-tight text-[#8D78A3] sm:text-3xl md:text-4xl">
                    Hacienda de San Nicolás Tolentino
                  </h3>
                </div>
              </motion.div>

              {/* DIRECCIÓN */}
              <motion.div
                variants={aparecer}
                className="mt-9 border-l-2 border-[#8D78A3]/45 bg-[#8E9880]/[0.08] px-5 py-5 sm:px-6"
              >
                <div className="flex items-start gap-4">
                  <Navigation
                    size={18}
                    strokeWidth={1.25}
                    className="mt-0.5 shrink-0 text-[#8D78A3]"
                  />

                  <div>
                    <p className="text-[8px] uppercase tracking-[0.36em] text-[#8E9880]">
                      Dirección
                    </p>

                    <p className="mt-3 text-sm leading-7 text-[#8E9880] sm:text-base">
                      Técnicos y Manuales 45, Lomas Estrella,
                      Iztapalapa, 09890 Ciudad de México, CDMX.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* BOTÓN */}
              <motion.a
                variants={aparecer}
                href={enlaceMapa}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-9 inline-flex w-full items-center justify-between bg-[#8D78A3] px-6 py-4 text-[#F5F2ED] shadow-[0_14px_35px_rgba(141,120,163,0.22)] transition duration-300 hover:-translate-y-1 hover:bg-[#8E9880] sm:w-auto sm:min-w-[270px]"
              >
                <span className="text-[9px] uppercase tracking-[0.3em]">
                  Ver ubicación
                </span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.4}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </motion.a>

              {/* CIERRE */}
              <motion.div
                variants={aparecer}
                className="mt-10 flex items-center gap-4"
              >
                <span className="h-px flex-1 bg-[#8E9880]/40" />

                <span className="h-2 w-2 rotate-45 border border-[#8D78A3]" />

                <p className="text-[8px] uppercase tracking-[0.38em] text-[#8E9880]">
                  Te esperamos
                </p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}