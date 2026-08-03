// Regalos.jsx

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gift,
  Landmark,
  Copy,
  Check,
  ExternalLink,
  CreditCard,
  Heart,
} from "lucide-react";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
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

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.97,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const DATOS_REGALOS = {
  liverpool: {
    numeroEvento: "52032413",
    enlace:
      "https://mesaderegalos.liverpool.com.mx/milistaderegalos/52032413",
  },

  bbva: {
    banco: "BBVA",
    titular: "Georgina Stivaleit Guerrero Guevara",
    clabe: "012180015353785962",
  },
};

export default function Regalos() {
  const [copiado, setCopiado] = useState("");

  const copiarTexto = async (texto, tipo) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(tipo);

      window.setTimeout(() => {
        setCopiado("");
      }, 2200);
    } catch (error) {
      console.error("No fue posible copiar:", error);
    }
  };

  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      className="relative isolate overflow-hidden bg-[#F5F2ED] px-5 py-24 sm:px-8 md:py-32"
    >
      {/* FONDO PRINCIPAL */}
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(145deg,#F5F2ED_0%,#F1EDEE_42%,#E9E5DF_100%)]" />

      {/* MANCHA LAVANDA */}
      <div className="pointer-events-none absolute -right-32 -top-36 -z-20 h-[420px] w-[420px] rounded-full bg-[#8D78A3]/10 blur-3xl sm:h-[520px] sm:w-[520px]" />

      {/* MANCHA SALVIA */}
      <div className="pointer-events-none absolute -bottom-44 -left-32 -z-20 h-[440px] w-[440px] rounded-full bg-[#8E9880]/15 blur-3xl sm:h-[560px] sm:w-[560px]" />

      {/* TEXTURA */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.35'/%3E%3C/svg%3E\")",
        }}
      />

      {/* ADORNO BOTÁNICO IZQUIERDO */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 350"
        fill="none"
        className="pointer-events-none absolute -bottom-16 -left-20 -z-10 h-80 w-64 text-[#8E9880]/20 sm:h-[430px] sm:w-[330px]"
      >
        <path
          d="M32 342C77 274 104 202 122 117C132 70 151 35 186 10"
          stroke="currentColor"
          strokeWidth="1.2"
        />

        <path
          d="M103 207C72 186 47 193 25 225M116 160C88 134 61 137 39 164M127 112C105 84 83 78 59 89M92 250C123 240 148 251 165 279M119 176C149 171 171 185 184 210M141 84C166 84 184 98 197 121"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      {/* ADORNO BOTÁNICO DERECHO */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 320"
        fill="none"
        className="pointer-events-none absolute -right-20 -top-12 -z-10 h-72 w-56 rotate-180 text-[#8D78A3]/15 sm:h-96 sm:w-72"
      >
        <path
          d="M28 310C73 242 96 177 113 97C121 59 137 30 164 8"
          stroke="currentColor"
          strokeWidth="1.1"
        />

        <path
          d="M96 176C67 159 43 167 25 194M107 133C81 112 58 116 39 140M117 92C98 70 81 65 60 74M86 216C114 208 135 219 149 244M108 146C135 144 153 157 165 180M128 67C149 69 164 81 174 101"
          stroke="currentColor"
          strokeWidth="1.1"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* ENCABEZADO */}
        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.9,
          }}
          className="mx-auto flex max-w-2xl flex-col items-center text-center"
        >
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#8D78A3]/30 bg-[#F5F2ED]/80 shadow-[0_12px_35px_rgba(70,62,76,0.08)] backdrop-blur-sm">
            <div className="absolute inset-1 rounded-full border border-[#8E9880]/20" />

            <Gift
              size={24}
              strokeWidth={1.25}
              className="relative text-[#8D78A3]"
            />
          </div>

          <p className="mt-7 text-[9px] uppercase tracking-[0.5em] text-[#8E9880] sm:text-[10px]">
            Un detalle para nuestro futuro
          </p>

          <h2 className="mt-4 font-serif text-4xl font-normal text-[#49434D] sm:text-5xl md:text-6xl">
            Mesa de regalos
          </h2>

          <div className="mt-6 flex items-center gap-4">
            <span className="h-px w-12 bg-[#8E9880]/55 sm:w-20" />

            <span className="h-2.5 w-2.5 rotate-45 border border-[#8D78A3]/70" />

            <span className="h-px w-12 bg-[#8E9880]/55 sm:w-20" />
          </div>

          <p className="mt-7 max-w-xl font-serif text-lg italic leading-relaxed text-[#68616D] sm:text-xl">
            Tu presencia es nuestro regalo más importante. Si deseas
            acompañarnos con un detalle, puedes hacerlo a través de
            cualquiera de estas opciones.
          </p>
        </motion.div>

        {/* TARJETAS */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          className="mx-auto mt-14 grid w-full max-w-5xl grid-cols-1 gap-7 lg:grid-cols-2"
        >
          {/* TARJETA LIVERPOOL */}
          <motion.article
            variants={cardVariants}
            className="group relative flex min-h-[520px] flex-col overflow-hidden border border-[#8D78A3]/25 bg-[#F5F2ED]/75 shadow-[0_24px_70px_rgba(73,67,77,0.1)] backdrop-blur-sm"
          >
            {/* FONDO DECORATIVO */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(141,120,163,0.14)_0%,rgba(245,242,237,0.75)_44%,rgba(142,152,128,0.1)_100%)]" />

            <div className="pointer-events-none absolute -right-24 -top-24 h-60 w-60 rounded-full border border-[#8D78A3]/15" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border border-[#8D78A3]/15" />

            {/* MARCO INTERIOR */}
            <div className="pointer-events-none absolute inset-3 border border-[#8D78A3]/12" />

            <div className="relative z-10 flex h-full flex-col items-center px-7 py-12 text-center sm:px-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#8D78A3]/35 bg-[#F5F2ED]/80 shadow-[0_10px_30px_rgba(141,120,163,0.12)]">
                <Gift
                  size={26}
                  strokeWidth={1.2}
                  className="text-[#8D78A3]"
                />
              </div>

              <p className="mt-7 text-[9px] uppercase tracking-[0.42em] text-[#8E9880]">
                Opción uno
              </p>

              <h3 className="mt-4 font-serif text-4xl font-normal text-[#49434D] sm:text-5xl">
                Liverpool
              </h3>

              <div className="mt-6 flex items-center gap-3">
                <span className="h-px w-10 bg-[#8D78A3]/45" />
                <Heart
                  size={13}
                  strokeWidth={1.3}
                  className="text-[#8D78A3]"
                />
                <span className="h-px w-10 bg-[#8D78A3]/45" />
              </div>

              <p className="mt-7 max-w-sm text-sm leading-7 text-[#68616D] sm:text-base">
                Hemos preparado una mesa de regalos en Liverpool con
                algunas opciones que nos ayudarán a comenzar esta nueva
                etapa.
              </p>

              {/* NÚMERO DE EVENTO */}
              <div className="mt-9 w-full max-w-sm border border-[#8D78A3]/25 bg-white/35 px-5 py-5">
                <p className="text-[9px] uppercase tracking-[0.35em] text-[#8E9880]">
                  Número de evento
                </p>

                <p className="mt-3 font-serif text-2xl tracking-[0.12em] text-[#49434D]">
                  {DATOS_REGALOS.liverpool.numeroEvento}
                </p>
              </div>

              <a
                href={DATOS_REGALOS.liverpool.enlace}
                target="_blank"
                rel="noopener noreferrer"
                className="group/button mt-auto inline-flex w-full max-w-sm items-center justify-center gap-3 border border-[#8D78A3] bg-[#8D78A3] px-6 py-4 text-[9px] uppercase tracking-[0.3em] text-white shadow-[0_14px_35px_rgba(141,120,163,0.2)] transition duration-300 hover:-translate-y-1 hover:bg-[#77658B]"
              >
                Ver mesa de regalos

                <ExternalLink
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                />
              </a>
            </div>
          </motion.article>

          {/* TARJETA BBVA */}
          <motion.article
            variants={cardVariants}
            className="group relative flex min-h-[520px] flex-col overflow-hidden border border-[#8E9880]/30 bg-[#F5F2ED]/75 shadow-[0_24px_70px_rgba(73,67,77,0.1)] backdrop-blur-sm"
          >
            {/* FONDO DECORATIVO */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(155deg,rgba(142,152,128,0.16)_0%,rgba(245,242,237,0.8)_46%,rgba(141,120,163,0.09)_100%)]" />

            <div className="pointer-events-none absolute -bottom-24 -left-24 h-60 w-60 rounded-full border border-[#8E9880]/20" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full border border-[#8E9880]/20" />

            {/* MARCO INTERIOR */}
            <div className="pointer-events-none absolute inset-3 border border-[#8E9880]/14" />

            <div className="relative z-10 flex h-full flex-col items-center px-7 py-12 text-center sm:px-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#8E9880]/40 bg-[#F5F2ED]/80 shadow-[0_10px_30px_rgba(142,152,128,0.15)]">
                <Landmark
                  size={26}
                  strokeWidth={1.2}
                  className="text-[#8E9880]"
                />
              </div>

              <p className="mt-7 text-[9px] uppercase tracking-[0.42em] text-[#8D78A3]">
                Opción dos
              </p>

              <h3 className="mt-4 font-serif text-4xl font-normal text-[#49434D] sm:text-5xl">
                Transferencia
              </h3>

              <div className="mt-6 flex items-center gap-3">
                <span className="h-px w-10 bg-[#8E9880]/55" />

                <CreditCard
                  size={14}
                  strokeWidth={1.3}
                  className="text-[#8E9880]"
                />

                <span className="h-px w-10 bg-[#8E9880]/55" />
              </div>

              <p className="mt-7 max-w-sm text-sm leading-7 text-[#68616D] sm:text-base">
                También puedes realizar una transferencia bancaria
                directamente a nuestra cuenta BBVA.
              </p>

              {/* DATOS BANCARIOS */}
              <div className="mt-8 w-full max-w-sm overflow-hidden border border-[#8E9880]/30 bg-[#8E9880] text-left text-white shadow-[0_18px_45px_rgba(73,67,77,0.16)]">
                <div className="relative overflow-hidden px-6 py-6">
                  <div className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border border-white/10" />
                  <div className="pointer-events-none absolute -bottom-20 -left-20 h-52 w-52 rounded-full border border-white/10" />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.32em] text-white/65">
                          Banco
                        </p>

                        <p className="mt-2 font-serif text-2xl">
                          {DATOS_REGALOS.bbva.banco}
                        </p>
                      </div>

                      <Landmark
                        size={22}
                        strokeWidth={1.2}
                        className="text-[#F5F2ED]"
                      />
                    </div>

                    <div className="mt-6">
                      <p className="text-[9px] uppercase tracking-[0.3em] text-white/60">
                        Titular
                      </p>

                      <p className="mt-2 text-sm uppercase tracking-[0.12em]">
                        {DATOS_REGALOS.bbva.titular}
                      </p>
                    </div>

       

                    <div className="mt-5">
                      <p className="text-[9px] uppercase tracking-[0.3em] text-white/60">
                        CLABE
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-4">
                        <p className="break-all font-mono text-sm tracking-[0.1em]">
                          {DATOS_REGALOS.bbva.clabe}
                        </p>

                        <button
                          type="button"
                          onClick={() =>
                            copiarTexto(
                              DATOS_REGALOS.bbva.clabe,
                              "clabe"
                            )
                          }
                          aria-label="Copiar CLABE"
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 transition hover:bg-white/20"
                        >
                          {copiado === "clabe" ? (
                            <Check
                              size={16}
                              strokeWidth={1.7}
                            />
                          ) : (
                            <Copy
                              size={16}
                              strokeWidth={1.5}
                            />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* MENSAJE COPIADO */}
              <div className="mt-auto min-h-[44px] pt-5">
                <AnimatePresence mode="wait">
                  {copiado && (
                    <motion.div
                      key={copiado}
                      initial={{
                        opacity: 0,
                        y: 8,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: -8,
                      }}
                      className="flex items-center justify-center gap-2 text-sm text-[#68616D]"
                    >
                      <Check
                        size={15}
                        strokeWidth={1.7}
                        className="text-[#8E9880]"
                      />

                      {copiado === "cuenta"
                        ? "Número de cuenta copiado"
                        : "CLABE copiada"}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.article>
        </motion.div>

        {/* MENSAJE FINAL */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="mx-auto mt-14 flex max-w-xl flex-col items-center text-center"
        >
          <Heart
            size={19}
            strokeWidth={1.25}
            className="text-[#8D78A3]"
          />

          <p className="mt-5 font-serif text-lg italic leading-8 text-[#68616D]">
            Gracias por acompañarnos y ser parte de este nuevo capítulo
            de nuestras vidas.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
