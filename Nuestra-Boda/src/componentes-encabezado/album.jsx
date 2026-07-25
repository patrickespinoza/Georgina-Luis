// AlbumCompartido.jsx

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  Download,
  Images,
  QrCode,
  Sparkles,
  X,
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

export default function AlbumCompartido() {
  const [open, setOpen] = useState(false);

  const codigoAlbum = "ES5dfda38c";

  const enlaceAplicacion =
    "https://apps.apple.com/mx/app/wedshoots/id660256196";

  /*
   * Cierra el modal al presionar Escape
   * y bloquea el scroll mientras está abierto.
   */
  useEffect(() => {
    if (!open) return undefined;

    const cerrarConEscape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const overflowAnterior = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", cerrarConEscape);

    return () => {
      document.body.style.overflow = overflowAnterior;
      window.removeEventListener("keydown", cerrarConEscape);
    };
  }, [open]);

  return (
    <>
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
        {/* FONDO */}
        <div className="pointer-events-none absolute inset-0 -z-30 bg-[#F5F2ED]" />

        {/* BLOQUE LAVANDA */}
        <div className="pointer-events-none absolute right-0 top-0 -z-20 h-[250px] w-[58%] bg-[#8D78A3]/10 sm:h-[340px] lg:w-[38%]" />

        {/* BLOQUE SALVIA */}
        <div className="pointer-events-none absolute bottom-0 left-0 -z-20 h-[280px] w-[62%] bg-[#8E9880]/12 sm:h-[380px] lg:w-[42%]" />

        {/* LÍNEAS VERTICALES */}
        <div className="pointer-events-none absolute left-[7%] top-0 -z-10 hidden h-full w-px bg-[#8E9880]/14 md:block" />

        <div className="pointer-events-none absolute right-[7%] top-0 -z-10 hidden h-full w-px bg-[#8D78A3]/14 md:block" />

        {/* TEXTURA */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04] mix-blend-multiply"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.4'/%3E%3C/svg%3E\")",
          }}
        />

        {/* NÚMERO DECORATIVO */}
        <motion.span
          variants={aparecerIzquierda}
          aria-hidden="true"
          className="pointer-events-none absolute -left-3 top-10 -z-10 font-serif text-[8rem] leading-none text-[#8E9880]/[0.06] sm:left-5 sm:text-[11rem] md:left-[8%] md:text-[15rem]"
        >
          05
        </motion.span>

        {/* CÁMARA DECORATIVA */}
        <motion.div
          variants={aparecerDerecha}
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 bottom-12 -z-10 hidden text-[#8D78A3]/[0.07] lg:block"
        >
          <Camera size={220} strokeWidth={0.65} />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-7xl">
          {/* ENCABEZADO */}
          <motion.div
            variants={aparecer}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-10 bg-[#8E9880]/55 sm:w-16" />

              <Images
                size={17}
                strokeWidth={1.25}
                className="text-[#8D78A3]"
              />

              <span className="h-px w-10 bg-[#8E9880]/55 sm:w-16" />
            </div>

            <p className="mt-6 text-[9px] uppercase tracking-[0.5em] text-[#8E9880] sm:text-[10px]">
              Comparte tus recuerdos
            </p>

            <h2 className="mt-5 font-serif text-5xl font-normal leading-[0.95] text-[#8D78A3] sm:text-6xl md:text-7xl">
              Álbum compartido
            </h2>

            <p className="mx-auto mt-7 max-w-xl font-serif text-lg italic leading-8 text-[#8E9880] sm:text-xl">
              Cada fotografía será parte de los recuerdos que guardaremos de
              este día.
            </p>
          </motion.div>

          {/* FOTOGRAFÍA PRINCIPAL */}
          <motion.div
            variants={aparecer}
            className="relative mx-auto mt-14 w-full max-w-5xl md:mt-20"
          >
            {/* MARCO DESPLAZADO */}
            <div className="pointer-events-none absolute -left-3 top-5 h-full w-full border border-[#8D78A3]/25 sm:-left-7 sm:top-8" />

            <div className="pointer-events-none absolute -right-3 -top-4 h-full w-full border border-[#8E9880]/22 sm:-right-6 sm:-top-7" />

            {/* SOMBRA */}
            <div className="pointer-events-none absolute bottom-[-28px] left-[10%] right-[10%] h-24 rounded-full bg-[#8E9880]/20 blur-3xl" />

            <div className="relative bg-[#F5F2ED] p-3 shadow-[0_35px_95px_rgba(92,95,82,0.17)] sm:p-5">
              <div className="relative h-[430px] overflow-hidden bg-[#8E9880]/10 sm:h-[560px] md:h-[660px] lg:h-[720px]">
                <img
                  src="/albun.png"
                  alt="Fotografías del álbum compartido"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />

                {/* ETIQUETA SUPERIOR */}
                <div className="absolute left-5 top-5 border border-[#F5F2ED]/65 bg-[#8E9880]/45 px-4 py-3 text-[#F5F2ED] shadow-lg backdrop-blur-md sm:left-8 sm:top-8">
                  <p className="text-[7px] uppercase tracking-[0.4em]">
                    Georgina & Luis
                  </p>
                </div>

                {/* CONTADOR DECORATIVO */}
                <div className="absolute right-5 top-5 border border-[#F5F2ED]/65 bg-[#8D78A3]/45 px-4 py-3 text-[#F5F2ED] shadow-lg backdrop-blur-md sm:right-8 sm:top-8">
                  <p className="font-serif text-lg">
                    29 · 08 · 26
                  </p>
                </div>

                {/* TEXTO SOBRE IMAGEN */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-center px-5 py-7 sm:px-8 sm:py-10">
                  <div className="max-w-xl border border-[#F5F2ED]/65 bg-[#8D78A3]/50 px-6 py-5 text-center text-[#F5F2ED] shadow-xl backdrop-blur-md sm:px-9">
                    <p className="text-[7px] uppercase tracking-[0.45em] text-[#F5F2ED]/80">
                      Un día para recordar
                    </p>

                    <p className="mt-3 font-serif text-xl italic leading-7 sm:text-3xl">
                      Captura cada instante y compártelo con nosotros
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* SELLO FLOTANTE */}
            <motion.div
              variants={aparecerDerecha}
              className="absolute -bottom-10 right-3 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#F5F2ED]/75 bg-[#8D78A3] text-center text-[#F5F2ED] shadow-[0_18px_45px_rgba(141,120,163,0.28)] sm:-right-8 sm:bottom-12 sm:h-28 sm:w-28"
            >
              <Camera size={20} strokeWidth={1.2} />

              <p className="mt-2 text-[6px] uppercase tracking-[0.35em]">
                Comparte
              </p>
            </motion.div>
          </motion.div>

          {/* INFORMACIÓN INFERIOR */}
          <div className="mx-auto mt-24 grid max-w-5xl grid-cols-1 items-center gap-10 md:mt-28 md:grid-cols-[1fr_auto_1fr] md:gap-12">
            {/* TEXTO */}
            <motion.div
              variants={aparecerIzquierda}
              className="text-center md:text-right"
            >
              <p className="text-[8px] uppercase tracking-[0.45em] text-[#8E9880]">
                Nuestros recuerdos
              </p>

              <h3 className="mt-4 font-serif text-3xl leading-tight text-[#8D78A3] sm:text-4xl">
                Tus fotografías también contarán nuestra historia
              </h3>

              <p className="mt-5 text-sm leading-8 text-[#8E9880] sm:text-base">
                Sube las imágenes que captures durante la celebración y
                ayúdanos a reunir cada sonrisa, abrazo y momento especial.
              </p>
            </motion.div>

            {/* SELLO CENTRAL */}
            <motion.div
              variants={aparecer}
              className="mx-auto flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border border-[#8D78A3]/35 bg-[#F5F2ED] shadow-[0_15px_45px_rgba(92,95,82,0.1)] sm:h-28 sm:w-28"
            >
              <Sparkles
                size={19}
                strokeWidth={1.2}
                className="text-[#8D78A3]"
              />

              <span className="mt-3 h-px w-8 bg-[#8E9880]/45" />

              <p className="mt-3 text-[6px] uppercase tracking-[0.35em] text-[#8E9880]">
                Recuerdos
              </p>
            </motion.div>

            {/* ACCIÓN */}
            <motion.div
              variants={aparecerDerecha}
              className="flex flex-col items-center md:items-start"
            >
              <div className="flex items-center gap-4">
                <QrCode
                  size={19}
                  strokeWidth={1.25}
                  className="text-[#8D78A3]"
                />

                <p className="text-[8px] uppercase tracking-[0.42em] text-[#8E9880]">
                  Acceso al álbum
                </p>
              </div>

              <p className="mt-5 max-w-sm text-center text-sm leading-7 text-[#8E9880] md:text-left sm:text-base">
                Consulta el código, escanea el QR o descarga la aplicación para
                comenzar a compartir.
              </p>

              <button
                type="button"
                onClick={() => setOpen(true)}
                className="group mt-7 inline-flex min-w-[250px] items-center justify-between bg-[#8D78A3] px-6 py-4 text-[#F5F2ED] shadow-[0_14px_35px_rgba(141,120,163,0.22)] transition duration-300 hover:-translate-y-1 hover:bg-[#8E9880]"
              >
                <span className="text-[9px] uppercase tracking-[0.3em]">
                  Abrir álbum
                </span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.4}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </motion.div>
          </div>

          {/* CIERRE */}
          <motion.div
            variants={aparecer}
            className="mx-auto mt-16 flex max-w-2xl items-center justify-center gap-4 md:mt-20"
          >
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#8E9880]/45" />

            <span className="h-2 w-2 rotate-45 bg-[#8D78A3]" />

            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#8E9880]/45" />
          </motion.div>
        </div>
      </motion.section>

      {/* MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#8E9880]/65 px-4 py-8 backdrop-blur-md"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.35,
            }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="album-modal-title"
              className="relative my-auto w-full max-w-[460px] overflow-hidden bg-[#F5F2ED] shadow-[0_35px_110px_rgba(50,52,45,0.35)]"
              initial={{
                opacity: 0,
                y: 35,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 20,
                scale: 0.96,
              }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(event) => event.stopPropagation()}
            >
              {/* FRANJA SUPERIOR */}
              <div className="h-2 w-full bg-[#8D78A3]" />

              {/* TEXTURA */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-multiply"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.4'/%3E%3C/svg%3E\")",
                }}
              />

              {/* MARCOS */}
              <div className="pointer-events-none absolute inset-3 border border-[#8E9880]/25" />

              <div className="pointer-events-none absolute inset-5 border border-[#8D78A3]/12" />

              {/* CERRAR */}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar álbum compartido"
                className="absolute right-5 top-6 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#8D78A3]/30 bg-[#F5F2ED]/85 text-[#8D78A3] backdrop-blur-sm transition duration-300 hover:bg-[#8D78A3] hover:text-[#F5F2ED]"
              >
                <X size={18} strokeWidth={1.5} />
              </button>

              <div className="relative z-20 max-h-[88vh] overflow-y-auto px-7 py-12 text-center sm:px-10">
                {/* SELLO */}
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#8D78A3]/35 text-[#8D78A3]">
                  <Images size={23} strokeWidth={1.25} />
                </div>

                <p className="mt-6 text-[8px] uppercase tracking-[0.48em] text-[#8E9880]">
                  Comparte tus recuerdos
                </p>

                <h2
                  id="album-modal-title"
                  className="mt-4 font-serif text-4xl font-normal leading-tight text-[#8D78A3] sm:text-5xl"
                >
                  Álbum compartido
                </h2>

                <div className="mx-auto mt-6 flex items-center justify-center gap-4">
                  <span className="h-px w-10 bg-[#8E9880]/50" />

                  <span className="h-2 w-2 rotate-45 border border-[#8D78A3]" />

                  <span className="h-px w-10 bg-[#8E9880]/50" />
                </div>

                {/* APLICACIÓN */}
                <div className="mt-9 border-y border-[#8E9880]/20 py-7">
                  <p className="text-[8px] uppercase tracking-[0.4em] text-[#8E9880]">
                    Aplicación
                  </p>

                  <p className="mt-3 font-serif text-3xl text-[#8D78A3]">
                    Wedshoots
                  </p>

                  <a
                    href={enlaceAplicacion}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 inline-flex min-w-[230px] items-center justify-between border border-[#8D78A3] px-5 py-3.5 text-[#8D78A3] transition duration-300 hover:-translate-y-0.5 hover:bg-[#8D78A3] hover:text-[#F5F2ED]"
                  >
                    <span className="text-[8px] uppercase tracking-[0.28em]">
                      Descargar aplicación
                    </span>

                    <Download size={15} strokeWidth={1.4} />
                  </a>
                </div>

                {/* CÓDIGO */}
                <div className="mt-8">
                  <p className="text-[8px] uppercase tracking-[0.4em] text-[#8E9880]">
                    Código del álbum
                  </p>

                  <div className="mt-4 border border-[#8E9880]/30 bg-[#8E9880]/[0.07] px-4 py-4 font-mono text-lg tracking-[0.2em] text-[#8D78A3] sm:text-2xl sm:tracking-[0.28em]">
                    {codigoAlbum}
                  </div>
                </div>

                {/* QR */}
                <div className="mt-8 flex justify-center">
                  <div className="relative bg-[#F5F2ED] p-3 shadow-[0_18px_50px_rgba(92,95,82,0.14)]">
                    <div className="pointer-events-none absolute -inset-2 border border-[#8D78A3]/20" />

                    <img
                      src="/QR.jpg"
                      alt="Código QR del álbum compartido"
                      className="relative h-40 w-40 object-contain sm:h-44 sm:w-44"
                    />
                  </div>
                </div>

                <p className="mx-auto mt-8 max-w-xs font-serif text-base italic leading-7 text-[#8E9880]">
                  Escanea el código QR o utiliza la aplicación para compartir
                  tus fotografías con nosotros.
                </p>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-8 text-[8px] uppercase tracking-[0.38em] text-[#8D78A3] underline decoration-[#8E9880]/40 underline-offset-8 transition hover:text-[#8E9880]"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}