// Portada.jsx

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Music2,
  Volume2,
  VolumeX,
} from "lucide-react";

const FECHA_EVENTO = "2026-08-29T00:00:00";

const obtenerTiempoRestante = () => {
  const diferencia =
    new Date(FECHA_EVENTO).getTime() - new Date().getTime();

  if (diferencia <= 0) {
    return {
      dias: 0,
      horas: 0,
      minutos: 0,
      segundos: 0,
    };
  }

  return {
    dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
    horas: Math.floor(
      (diferencia / (1000 * 60 * 60)) % 24
    ),
    minutos: Math.floor(
      (diferencia / (1000 * 60)) % 60
    ),
    segundos: Math.floor(
      (diferencia / 1000) % 60
    ),
  };
};

const sombraTexto = {
  textShadow: `
    0 2px 3px rgba(0, 0, 0, 0.95),
    0 5px 16px rgba(0, 0, 0, 0.8),
    0 10px 35px rgba(0, 0, 0, 0.55)
  `,
};

const sombraTextoSuave = {
  textShadow: `
    0 2px 4px rgba(0, 0, 0, 0.95),
    0 4px 12px rgba(0, 0, 0, 0.8)
  `,
};

const Contador = () => {
  const [tiempo, setTiempo] = useState(
    obtenerTiempoRestante()
  );

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempo(obtenerTiempoRestante());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  const datos = [
    {
      valor: tiempo.dias,
      etiqueta: "Días",
    },
    {
      valor: tiempo.horas,
      etiqueta: "Horas",
    },
    {
      valor: tiempo.minutos,
      etiqueta: "Minutos",
    },
    {
      valor: tiempo.segundos,
      etiqueta: "Segundos",
    },
  ];

  return (
    <div className="grid w-full grid-cols-4">
      {datos.map((dato, index) => (
        <div
          key={dato.etiqueta}
          className={`relative flex flex-col items-center px-1 sm:px-4 ${
            index !== datos.length - 1
              ? "after:absolute after:right-0 after:top-1/2 after:h-8 after:w-px after:-translate-y-1/2 after:bg-white/55 md:after:h-10"
              : ""
          }`}
        >
          <span
            className="font-serif text-2xl leading-none text-white sm:text-3xl md:text-4xl lg:text-[2.7rem] xl:text-5xl"
            style={sombraTexto}
          >
            {String(dato.valor).padStart(2, "0")}
          </span>

          <span
            className="mt-2 text-[6px] uppercase tracking-[0.2em] text-white sm:text-[8px] sm:tracking-[0.32em] lg:text-[9px]"
            style={sombraTextoSuave}
          >
            {dato.etiqueta}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function Portada() {
  const audioRef = useRef(null);

  const [mostrarModal, setMostrarModal] =
    useState(true);

  const [mostrarContenido, setMostrarContenido] =
    useState(false);

  const [audioSilenciado, setAudioSilenciado] =
    useState(false);

  /*
   * AJUSTE DE LA FOTOGRAFÍA
   *
   * Puedes mover la imagen por separado
   * en celular y computadora.
   */
  const posicionImagen = {
    movil: "center 20%",
    escritorio: "center 32%",
  };

  const iniciarExperiencia = async (conSonido) => {
    if (audioRef.current) {
      audioRef.current.volume = 0.45;
      audioRef.current.muted = !conSonido;

      setAudioSilenciado(!conSonido);

      try {
        await audioRef.current.play();
      } catch (error) {
        console.warn(
          "No fue posible reproducir el audio:",
          error
        );
      }
    }

    setMostrarModal(false);

    setTimeout(() => {
      setMostrarContenido(true);
    }, 250);
  };

  const alternarSonido = async () => {
    if (!audioRef.current) return;

    const nuevoEstado = !audioSilenciado;

    audioRef.current.muted = nuevoEstado;
    setAudioSilenciado(nuevoEstado);

    if (!nuevoEstado && audioRef.current.paused) {
      try {
        await audioRef.current.play();
      } catch (error) {
        console.warn(
          "No fue posible reanudar el audio:",
          error
        );
      }
    }
  };

  const bajarContenido = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative  min-h-[100svh] w-full overflow-hidden bg-black">
      {/* AUDIO */}
      <audio ref={audioRef} loop preload="auto">
        <source
          src="/musica.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* FOTOGRAFÍA PARA CELULAR */}
      <motion.img
        src="/portada02.jpg"
        alt="Fotografía de Georgina y Luis"
        className="absolute inset-0 h-full w-full object-cover md:hidden"
        style={{
          objectPosition: posicionImagen.movil,
        }}
        initial={{
          opacity: 0,
          scale: 1.05,
        }}
        animate={
          mostrarContenido
            ? {
                opacity: 1,
                scale: 1,
              }
            : {
                opacity: 0,
                scale: 1.05,
              }
        }
        transition={{
          duration: 1.7,
          ease: [0.22, 1, 0.36, 1],
        }}
      />

      {/* FOTOGRAFÍA PARA TABLET Y MONITOR */}
      <motion.img
        src="/portada02.jpg"
        alt="Fotografía de Georgina y Luis"
        className="absolute inset-0 hidden h-full w-full object-contain md:block bg-[#8E9880]"
        style={{
          objectPosition: posicionImagen.escritorio,
        }}
        initial={{
          opacity: 0,
          scale: 1.04,
        }}
        animate={
          mostrarContenido
            ? {
                opacity: 1,
                scale: 1,
              }
            : {
                opacity: 0,
                scale: 1.04,
              }
        }
        transition={{
          duration: 1.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      />

      {/* CONTROL DE AUDIO */}
      <motion.button
        type="button"
        onClick={alternarSonido}
        aria-label={
          audioSilenciado
            ? "Activar sonido"
            : "Silenciar música"
        }
        className="absolute right-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/75 bg-black/10 text-white shadow-[0_5px_20px_rgba(0,0,0,0.55)] backdrop-blur-[3px] transition duration-300 hover:scale-105 hover:bg-black/20 sm:right-8 sm:top-8 lg:right-10 lg:top-10"
        initial={{
          opacity: 0,
          y: -15,
        }}
        animate={
          mostrarContenido
            ? {
                opacity: 1,
                y: 0,
              }
            : {
                opacity: 0,
                y: -15,
              }
        }
        transition={{
          duration: 0.8,
          delay: 0.8,
        }}
      >
        {audioSilenciado ? (
          <VolumeX size={18} strokeWidth={1.5} />
        ) : (
          <Volume2 size={18} strokeWidth={1.5} />
        )}
      </motion.button>

      {/* CONTENIDO INFERIOR CENTRADO */}
      <motion.div
        className="absolute inset-x-0 bottom-4 z-20 flex justify-center px-5 pb-[env(safe-area-inset-bottom)] sm:bottom-7 md:bottom-8 lg:bottom-10 xl:bottom-12 2xl:bottom-16"
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={
          mostrarContenido
            ? {
                opacity: 1,
                y: 0,
              }
            : {
                opacity: 0,
                y: 40,
              }
        }
        transition={{
          duration: 1.2,
          delay: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="relative flex w-full max-w-2xl flex-col items-center text-center text-white xl:max-w-3xl 2xl:max-w-4xl">
          {/* SOMBRA LOCALIZADA DETRÁS DEL TEXTO */}
          <div className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 rounded-[50%] bg-black/25 blur-3xl sm:-inset-x-16 sm:-inset-y-8 md:bg-black/30 lg:-inset-x-24 lg:-inset-y-10" />

          {/* TEXTO SUPERIOR */}
          <motion.p
            className="text-[7px] uppercase tracking-[0.42em] text-white sm:text-[9px] sm:tracking-[0.5em] lg:text-[10px]"
            style={sombraTextoSuave}
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={
              mostrarContenido
                ? {
                    opacity: 1,
                    y: 0,
                  }
                : {}
            }
            transition={{
              duration: 0.8,
              delay: 0.7,
            }}
          >
            Nos casamos
          </motion.p>

          {/* NOMBRES */}
          <motion.h1
            className="mt-3 text-center font-serif text-[3.2rem] font-normal leading-[0.82] tracking-[-0.045em] text-white sm:text-[2.5rem] md:text-[3.7rem] lg:text-[4rem] xl:text-[5rem] 2xl:text-[5rem]"
            style={sombraTexto}
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={
              mostrarContenido
                ? {
                    opacity: 1,
                    y: 0,
                  }
                : {}
            }
            transition={{
              duration: 1,
              delay: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Georgina

            <span className="mx-2 inline-block font-cursiveDancing text-[2.6rem] font-normal tracking-normal sm:mx-3 sm:text-[3.7rem] md:text-[4.5rem] lg:text-[5rem] xl:text-[5.6rem] 2xl:text-[6.2rem]">
              &
            </span>

            Luis
          </motion.h1>

          {/* FECHA */}
          <motion.div
            className="mt-4 flex items-center justify-center gap-3 text-white sm:mt-5 sm:gap-5 lg:mt-6"
            style={sombraTextoSuave}
            initial={{
              opacity: 0,
              y: 16,
            }}
            animate={
              mostrarContenido
                ? {
                    opacity: 1,
                    y: 0,
                  }
                : {}
            }
            transition={{
              duration: 0.9,
              delay: 1,
            }}
          >
            <span className="font-serif text-sm tracking-[0.16em] sm:text-base lg:text-lg">
              29
            </span>

            <span className="h-4 w-px bg-white/80 lg:h-5" />

            <span className="font-serif text-sm uppercase tracking-[0.2em] sm:text-base lg:text-lg">
              Agosto
            </span>

            <span className="h-4 w-px bg-white/80 lg:h-5" />

            <span className="font-serif text-sm tracking-[0.16em] sm:text-base lg:text-lg">
              2026
            </span>
          </motion.div>

          {/* SEPARADOR */}
          <motion.div
            className="mt-4 flex items-center justify-center gap-3 sm:mt-5 lg:mt-6"
            initial={{
              opacity: 0,
              scaleX: 0.5,
            }}
            animate={
              mostrarContenido
                ? {
                    opacity: 1,
                    scaleX: 1,
                  }
                : {}
            }
            transition={{
              duration: 0.9,
              delay: 1.1,
            }}
          >
            <span className="h-px w-10 bg-white/75 sm:w-16 lg:w-20" />

            <span className="h-1.5 w-1.5 rotate-45 border border-white/90" />

            <span className="h-px w-10 bg-white/75 sm:w-16 lg:w-20" />
          </motion.div>

          {/* CONTADOR */}
          <motion.div
            className="mt-4 w-full max-w-md sm:mt-5 lg:mt-6 lg:max-w-lg xl:max-w-xl"
            initial={{
              opacity: 0,
              y: 18,
            }}
            animate={
              mostrarContenido
                ? {
                    opacity: 1,
                    y: 0,
                  }
                : {}
            }
            transition={{
              duration: 0.9,
              delay: 1.2,
            }}
          >
            <p
              className="mb-3 text-[7px] uppercase tracking-[0.4em] text-white sm:text-[8px] lg:text-[9px]"
              style={sombraTextoSuave}
            >
              Faltan
            </p>

            <Contador />
          </motion.div>

          {/* FLECHA */}
          <motion.button
            type="button"
            onClick={bajarContenido}
            aria-label="Continuar hacia la invitación"
            className="mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-black/10 text-white shadow-[0_5px_18px_rgba(0,0,0,0.6)] backdrop-blur-[2px] transition duration-300 hover:scale-105 hover:bg-black/25 sm:mt-6 lg:mt-7 lg:h-11 lg:w-11"
            initial={{
              opacity: 0,
            }}
            animate={
              mostrarContenido
                ? {
                    opacity: 1,
                    y: [0, 5, 0],
                  }
                : {
                    opacity: 0,
                  }
            }
            transition={{
              opacity: {
                duration: 0.8,
                delay: 1.35,
              },
              y: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <ChevronDown size={17} strokeWidth={1.5} />
          </motion.button>
        </div>
      </motion.div>

      {/* MODAL DE MÚSICA */}
      <AnimatePresence>
        {mostrarModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-5 backdrop-blur-md"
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
              duration: 0.4,
            }}
          >
            <motion.div
              className="relative w-full max-w-[390px] overflow-hidden bg-[#F8F6F2] px-7 py-10 text-center shadow-[0_30px_100px_rgba(0,0,0,0.4)] sm:px-10"
              initial={{
                opacity: 0,
                y: 30,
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
                scale: 0.97,
              }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* MARCO INTERIOR */}
              <div className="pointer-events-none absolute inset-2 border border-[#4D4A47]/15" />

              <div className="relative">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#4D4A47]/25 text-[#4D4A47]">
                  <Music2 size={21} strokeWidth={1.4} />
                </div>

                <p className="mt-6 text-[8px] uppercase tracking-[0.45em] text-[#77716C]">
                  Bienvenidos
                </p>

                <h2 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#373431]">
                  Nuestra invitación
                </h2>

                <p className="mx-auto mt-5 max-w-[270px] text-sm leading-6 text-[#6C6762]">
                  Elige cómo deseas disfrutar esta
                  experiencia.
                </p>

                <div className="mt-8 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      iniciarExperiencia(true)
                    }
                    className="group flex w-full items-center justify-center gap-3 bg-[#3F3B37] px-5 py-4 text-[9px] uppercase tracking-[0.25em] text-white transition duration-300 hover:bg-black"
                  >
                    <Volume2
                      size={15}
                      strokeWidth={1.5}
                    />

                    Activar sonido
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      iniciarExperiencia(false)
                    }
                    className="group flex w-full items-center justify-center gap-3 border border-[#4D4A47]/35 px-5 py-4 text-[9px] uppercase tracking-[0.25em] text-[#4D4A47] transition duration-300 hover:bg-[#EDE9E3]"
                  >
                    <VolumeX
                      size={15}
                      strokeWidth={1.5}
                    />

                    Continuar en silencio
                  </button>
                </div>

                <p className="mt-6 font-serif text-sm italic text-[#68625D]">
                  Georgina & Luis
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}