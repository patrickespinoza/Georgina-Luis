// ItinerarioPremium.jsx

import React from "react";
import { motion } from "framer-motion";
import {
  Gem,
  Wine,
  UtensilsCrossed,
  Music2,
  Clock3,
  MoonStar,
} from "lucide-react";

const eventos = [
  {
    time: "17:00",
    period: "HRS",
    title: "Recepción",
    description:
      "Cóctel de bienvenida y un momento para compartir juntos.",
    icon: Wine,
    background: "#F0EAF3",
    accent: "#8971A1",
  },
  {
    time: "17:30",
    period: "HRS",
    title: "Ceremonia",
    description:
      "Ceremonia religiosa acompañados de nuestras familias y seres queridos.",
    icon: Gem,
    background: "#EEF1EA",
    accent: "#8B947C",
  },
  {
    time: "18:40",
    period: "HRS",
    title: "Cena",
    description:
      "Banquete preparado especialmente para celebrar este gran día.",
    icon: UtensilsCrossed,
    background: "#EDE7F0",
  accent: "#8971A1",
  },
{
  time: "19:40",
  period: "HRS",
  title: "Brindis",
  description:
    "Levantemos nuestras copas para celebrar el amor de una nueva historia juntos.",
  icon: Wine,
  background: "#EEF1EA",
    accent: "#8B947C",
},
  {
    time: "20:00",
    period: "HRS",
    title: "Fiesta",
    description:
      "Música, baile y una noche llena de recuerdos inolvidables.",
    icon: Music2,
     background: "#EDE7F0",
  accent: "#8971A1",
  },
{
  time: "01:10",
  period: "HRS",
  title: "Fin de la celebración",
  description:
    "Gracias por acompañarnos en este día tan especial. Esperamos que hayas disfrutado cada momento y te lleves un hermoso recuerdo de nuestra boda.",
   icon: MoonStar,
  background: "#EEF1EA",
    accent: "#8B947C",
},
];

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
    x: -45,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.95,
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
      duration: 0.95,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const ItinerarioPremium = () => {
  return (
    <motion.section
      variants={contenedor}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.12,
      }}
      className="relative isolate w-full overflow-hidden bg-[#F8F7F4] px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      {/* FONDO */}
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(180deg,#FAF9F7_0%,#F4F2F2_48%,#EDF0E9_100%)]" />

      {/* MANCHA LAVANDA SUPERIOR */}
      <div className="pointer-events-none absolute -right-44 -top-48 -z-20 h-[430px] w-[430px] rounded-full bg-[#B8A3C8]/24 blur-sm sm:h-[560px] sm:w-[560px]" />

      {/* MANCHA SALVIA INFERIOR */}
      <div className="pointer-events-none absolute -bottom-52 -left-44 -z-20 h-[470px] w-[470px] rounded-full bg-[#AAB39A]/24 blur-sm sm:h-[620px] sm:w-[620px]" />

      {/* LUCES */}
      <div className="pointer-events-none absolute left-[20%] top-[10%] -z-20 h-[360px] w-[360px] rounded-full bg-white/80 blur-3xl" />

      <div className="pointer-events-none absolute bottom-[20%] right-[16%] -z-20 h-[360px] w-[360px] rounded-full bg-white/60 blur-3xl" />

      {/* TEXTURA */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.4'/%3E%3C/svg%3E\")",
        }}
      />

      {/* PALABRA DECORATIVA */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-1/2 hidden -translate-y-1/2 rotate-90 font-serif text-[7rem] italic text-[#8971A1]/[0.045] xl:block"
      >
        celebración
      </p>

      <div className="relative mx-auto w-full max-w-6xl">
        {/* ENCABEZADO */}
        <motion.div
          variants={aparecer}
          className="mx-auto mb-16 max-w-3xl text-center md:mb-24"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#8B947C]/60 sm:w-20" />

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8971A1]/35 bg-white/40 text-[#8971A1]">
              <Clock3 size={17} strokeWidth={1.3} />
            </div>

            <span className="h-px w-12 bg-[#8B947C]/60 sm:w-20" />
          </div>

          <p className="mt-7 text-[9px] uppercase tracking-[0.5em] text-[#75806E] sm:text-[10px]">
            Programa de celebración
          </p>

          <h2 className="mt-4 font-serif text-5xl font-normal leading-none text-[#4D4A47] sm:text-6xl md:text-7xl">
            Itinerario
          </h2>

          <p className="mx-auto mt-7 max-w-xl font-serif text-lg italic leading-8 text-[#6D6A68] sm:text-xl">
            Cada momento ha sido preparado para compartirlo contigo.
          </p>
        </motion.div>

        {/* TIMELINE */}
        <div className="relative">
          {/* LÍNEA CENTRAL ESCRITORIO */}
          <div className="pointer-events-none absolute bottom-10 left-1/2 top-10 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#8B947C]/50 to-transparent md:block" />

          {/* LÍNEA MÓVIL */}
          <div className="pointer-events-none absolute bottom-8 left-[25px] top-8 w-px bg-gradient-to-b from-transparent via-[#8B947C]/45 to-transparent md:hidden" />

          <div className="space-y-10 md:space-y-16">
            {eventos.map((evento, index) => {
              const Icon = evento.icon;
              const esIzquierda = index % 2 === 0;

              return (
                <motion.article
                  key={evento.title}
                  variants={
                    esIzquierda ? aparecerIzquierda : aparecerDerecha
                  }
                  className={`relative grid grid-cols-[52px_1fr] items-center gap-5 md:grid-cols-[1fr_110px_1fr] md:gap-8 ${
                    esIzquierda ? "" : "md:text-right"
                  }`}
                >
                  {/* PUNTO MÓVIL */}
                  <div className="relative z-20 flex h-[52px] w-[52px] items-center justify-center md:hidden">
                    <div
                      className="absolute inset-0 rounded-full opacity-20"
                      style={{
                        backgroundColor: evento.accent,
                      }}
                    />

                    <div
                      className="relative flex h-10 w-10 items-center justify-center rounded-full border bg-[#FAF9F7]"
                      style={{
                        borderColor: `${evento.accent}70`,
                        color: evento.accent,
                      }}
                    >
                      <Icon size={17} strokeWidth={1.3} />
                    </div>
                  </div>

                  {/* TARJETA IZQUIERDA */}
                  <div
                    className={`${
                      esIzquierda
                        ? "md:col-start-1"
                        : "md:col-start-3 md:row-start-1"
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden px-6 py-8 shadow-[0_18px_55px_rgba(75,78,68,0.08)] sm:px-8 sm:py-9 ${
                        esIzquierda
                          ? "md:text-right"
                          : "md:text-left"
                      }`}
                      style={{
                        backgroundColor: evento.background,
                      }}
                    >
                      {/* NÚMERO GRANDE */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -top-5 font-serif text-[7rem] leading-none opacity-[0.06] ${
                          esIzquierda ? "-right-1" : "-left-1"
                        }`}
                        style={{
                          color: evento.accent,
                        }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* ACENTO SUPERIOR */}
                      <div
                        className={`absolute top-0 h-1 w-24 ${
                          esIzquierda ? "right-0" : "left-0"
                        }`}
                        style={{
                          backgroundColor: evento.accent,
                        }}
                      />

                      <div className="relative">
                        {/* HORA MÓVIL */}
                        <div className="flex items-baseline gap-2 md:hidden">
                          <span
                            className="font-serif text-3xl"
                            style={{
                              color: evento.accent,
                            }}
                          >
                            {evento.time}
                          </span>

                          <span className="text-[8px] uppercase tracking-[0.32em] text-[#75806E]">
                            {evento.period}
                          </span>
                        </div>

                        <p className="mt-4 text-[8px] uppercase tracking-[0.4em] text-[#75806E] md:mt-0">
                          Momento {String(index + 1).padStart(2, "0")}
                        </p>

                        <h3 className="mt-3 font-serif text-3xl font-normal text-[#4D4A47] sm:text-4xl">
                          {evento.title}
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-[#66625F] sm:text-base">
                          {evento.description}
                        </p>

                        <div
                          className={`mt-6 flex items-center gap-3 ${
                            esIzquierda
                              ? "md:justify-end"
                              : "md:justify-start"
                          }`}
                        >
                          <span
                            className="h-1.5 w-1.5 rotate-45"
                            style={{
                              backgroundColor: evento.accent,
                            }}
                          />

                          <span className="h-px w-12 bg-[#8B947C]/40" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CENTRO ESCRITORIO */}
                  <div className="relative z-20 hidden flex-col items-center md:col-start-2 md:row-start-1 md:flex">
                    <span
                      className="mb-3 font-serif text-2xl"
                      style={{
                        color: evento.accent,
                      }}
                    >
                      {evento.time}
                    </span>

                    <span className="mb-4 text-[7px] uppercase tracking-[0.35em] text-[#75806E]">
                      {evento.period}
                    </span>

                    <div
                      className="relative flex h-[66px] w-[66px] items-center justify-center rounded-full"
                      style={{
                        backgroundColor: `${evento.accent}20`,
                      }}
                    >
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-full border bg-[#FAF9F7]"
                        style={{
                          borderColor: `${evento.accent}75`,
                          color: evento.accent,
                        }}
                      >
                        <Icon size={20} strokeWidth={1.25} />
                      </div>
                    </div>
                  </div>

                  {/* ESPACIO OPUESTO */}
                  <div
                    className={`hidden md:block ${
                      esIzquierda
                        ? "md:col-start-3 md:row-start-1"
                        : "md:col-start-1 md:row-start-1"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-4 ${
                        esIzquierda
                          ? "justify-start"
                          : "justify-end"
                      }`}
                    >
                      <span className="h-px w-16 bg-[#8B947C]/25 lg:w-24" />

                      <span
                        className="h-2 w-2 rotate-45 border"
                        style={{
                          borderColor: evento.accent,
                        }}
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* CIERRE */}
        <motion.div
          variants={aparecer}
          className="mx-auto mt-20 flex max-w-xl flex-col items-center text-center md:mt-28"
        >
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-[#8B947C]/45 sm:w-20" />

            <span className="h-2 w-2 rotate-45 bg-[#8971A1]" />

            <span className="h-px w-12 bg-[#8B947C]/45 sm:w-20" />
          </div>

          <p className="mt-6 text-[9px] uppercase tracking-[0.45em] text-[#75806E]">
            Te esperamos
          </p>

          <p className="mt-3 font-serif text-2xl italic text-[#4D4A47] sm:text-3xl">
            para celebrar juntos cada instante
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ItinerarioPremium;