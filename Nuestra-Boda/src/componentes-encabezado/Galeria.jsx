// NuestraHistoria.jsx

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Sparkles,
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

export default function NuestraHistoria() {
  const imagenes = [
    {
      src: "/Carrusel01.JPG",
      alt: "Recuerdo de nuestra historia 1",
      posicionMovil: "center center",
      posicionEscritorio: "center 20%",
    },
    {
      src: "/Carrusel02.JPG",
      alt: "Recuerdo de nuestra historia 2",
      posicionMovil: "center center",
      posicionEscritorio: "center 30%",
    },
    {
      src: "/Carrusel03.JPG",
      alt: "Recuerdo de nuestra historia 3",
      posicionMovil: "center center",
      posicionEscritorio: "center 60%",
    },
    {
      src: "/Carrusel04.JPG",
      alt: "Recuerdo de nuestra historia 4",
      posicionMovil: "center center",
      posicionEscritorio: "center center",
    },
  ];

  const [indice, setIndice] = useState(0);
  const [direccion, setDireccion] = useState(1);
  const [esMovil, setEsMovil] = useState(false);

  /*
   * Precarga las imágenes para evitar que aparezca
   * un fondo blanco durante los cambios.
   */
  useEffect(() => {
    imagenes.forEach(({ src }) => {
      const imagen = new Image();
      imagen.src = src;
    });
  }, []);

  /*
   * Detecta si estamos en móvil para utilizar una
   * posición de imagen diferente.
   */
  useEffect(() => {
    const revisarPantalla = () => {
      setEsMovil(window.innerWidth < 768);
    };

    revisarPantalla();

    window.addEventListener("resize", revisarPantalla);

    return () => {
      window.removeEventListener("resize", revisarPantalla);
    };
  }, []);

  /*
   * Cambio automático.
   */
  useEffect(() => {
    const intervalo = setInterval(() => {
      setDireccion(1);

      setIndice((indiceActual) => {
        return (indiceActual + 1) % imagenes.length;
      });
    }, 4500);

    return () => clearInterval(intervalo);
  }, [imagenes.length]);

  const siguienteImagen = () => {
    setDireccion(1);

    setIndice((indiceActual) => {
      return (indiceActual + 1) % imagenes.length;
    });
  };

  const imagenAnterior = () => {
    setDireccion(-1);

    setIndice((indiceActual) => {
      return (indiceActual - 1 + imagenes.length) % imagenes.length;
    });
  };

  const seleccionarImagen = (nuevoIndice) => {
    setDireccion(nuevoIndice > indice ? 1 : -1);
    setIndice(nuevoIndice);
  };

  const numeroActual = String(indice + 1).padStart(2, "0");
  const totalImagenes = String(imagenes.length).padStart(2, "0");

  const posicionActual = esMovil
    ? imagenes[indice].posicionMovil
    : imagenes[indice].posicionEscritorio;

  return (
    <motion.section
      variants={contenedor}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.15,
      }}
      className="relative isolate w-full overflow-hidden bg-[#F3F0F1] px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      {/* FONDO PRINCIPAL */}
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(135deg,#F8F7F4_0%,#F3F0F1_48%,#E8ECE4_100%)]" />

      {/* FRANJA LAVANDA */}
      <div className="pointer-events-none absolute right-0 top-0 -z-20 hidden h-full w-[22%] bg-[#B8A3C8]/18 lg:block" />

      {/* LUZ SUPERIOR */}
      <div className="pointer-events-none absolute -left-40 -top-48 -z-20 h-[480px] w-[480px] rounded-full bg-white/75 blur-3xl" />

      {/* LUZ INFERIOR */}
      <div className="pointer-events-none absolute -bottom-56 right-[15%] -z-20 h-[480px] w-[480px] rounded-full bg-[#AAB39A]/20 blur-3xl" />

      {/* TEXTURA DE PAPEL */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.4'/%3E%3C/svg%3E\")",
        }}
      />

      {/* TEXTO DECORATIVO */}
      <motion.p
        variants={aparecerDerecha}
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 bottom-16 hidden rotate-90 font-serif text-[5rem] italic leading-none text-[#8971A1]/[0.07] xl:block"
      >
        recuerdos
      </motion.p>

      <div className="relative mx-auto w-full max-w-7xl">
        {/* ENCABEZADO */}
        <motion.div
          variants={aparecer}
          className="mb-12 flex flex-col gap-7 md:mb-16 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-[#8971A1]/70 sm:w-16" />

              <Heart
                size={16}
                strokeWidth={1.3}
                className="text-[#8971A1]"
              />

              <p className="text-[9px] uppercase tracking-[0.48em] text-[#75806E] sm:text-[10px]">
                Memorias compartidas
              </p>
            </div>

            <h2 className="mt-6 font-serif text-5xl font-normal leading-[0.95] text-[#4D4A47] sm:text-6xl md:text-7xl">
              Nuestra

              <span className="ml-3 font-cursiveDancing font-normal text-[#8971A1] sm:ml-4">
                historia
              </span>
            </h2>
          </div>

          <motion.p
            variants={aparecer}
            className="max-w-sm border-l border-[#AAB39A]/70 pl-5 font-serif text-base italic leading-7 text-[#6D6A68] sm:text-lg"
          >
            Cada fotografía guarda un instante que nos condujo hasta este
            momento.
          </motion.p>
        </motion.div>

        {/* COMPOSICIÓN PRINCIPAL */}
        <div className="items-center gap-10 l] lg:gap-0">
          {/* CARRUSEL */}
          <motion.div
            variants={aparecerIzquierda}
            className="relative z-20"
          >
            {/* SOMBRA INFERIOR */}
            <div className="pointer-events-none absolute bottom-[-24px] left-[8%] right-[8%] h-20 rounded-full bg-[#4D4A47]/15 blur-3xl" />

            {/* MARCO DE FOTOGRAFÍA */}
            <div className="relative bg-[#FCFBF8] p-3 shadow-[0_35px_95px_rgba(63,68,57,0.18)] sm:p-5">
              {/* LÍNEA SUPERIOR */}
              <div className="absolute left-3 right-3 top-3 z-30 flex items-center justify-between text-white sm:left-5 sm:right-5 sm:top-5">

                <div className="bg-[#4D4A47]/30 px-3 py-2 text-[9px] tracking-[0.22em] backdrop-blur-md">
                  {numeroActual} / {totalImagenes}
                </div>
              </div>

              {/* VENTANA DEL CARRUSEL */}
              <div className="relative h-[470px] overflow-hidden bg-[#DDE1D8] sm:h-[570px] md:h-[650px] lg:h-[680px]">
                <AnimatePresence initial={false} custom={direccion}>
                  <motion.img
                    key={imagenes[indice].src}
                    custom={direccion}
                    src={imagenes[indice].src}
                    alt={imagenes[indice].alt}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{
                      objectPosition: posicionActual,
                    }}
                    initial={{
                      opacity: 0,
                      scale: 1.06,
                      x: direccion > 0 ? 25 : -25,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: 0,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 1.02,
                      x: direccion > 0 ? -18 : 18,
                    }}
                    transition={{
                      opacity: {
                        duration: 0.65,
                      },
                      scale: {
                        duration: 1.1,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      x: {
                        duration: 0.75,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }}
                  />
                </AnimatePresence>

                {/* CAPAS SOBRE LA FOTO */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#34392F]/40 via-transparent to-black/5" />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-black/5" />

                {/* FRASE SOBRE LA FOTO */}
                <motion.div
                  key={`texto-${indice}`}
                  initial={{
                    opacity: 0,
                    y: 18,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.2,
                  }}
                  className="absolute bottom-7 left-6 right-6 z-20 text-white sm:bottom-9 sm:left-9 sm:right-9"
                >
                  <div className="flex items-end justify-between gap-5">
                    <div>

                      <p className="mt-3 max-w-md font-serif text-xl italic leading-relaxed drop-shadow-md sm:text-2xl">
                        “Georgina & Luis”
                      </p>
                    </div>

                    <Sparkles
                      size={20}
                      strokeWidth={1.2}
                      className="hidden shrink-0 text-white/80 sm:block"
                    />
                  </div>
                </motion.div>
              </div>

              {/* CONTROLES INFERIORES */}
              <div className="flex items-center justify-between gap-4 px-1 pb-1 pt-5 sm:px-2 sm:pt-6">
                <button
                  type="button"
                  onClick={imagenAnterior}
                  aria-label="Ver fotografía anterior"
                  className="group flex h-11 w-11 shrink-0 items-center justify-center border border-[#8B947C]/45 text-[#65705D] transition duration-300 hover:bg-[#8B947C] hover:text-white"
                >
                  <ArrowLeft
                    size={17}
                    strokeWidth={1.4}
                    className="transition-transform duration-300 group-hover:-translate-x-1"
                  />
                </button>

                {/* INDICADORES */}
                <div className="flex flex-1 items-center justify-center gap-2">
                  {imagenes.map((imagen, i) => (
                    <button
                      key={imagen.src}
                      type="button"
                      onClick={() => seleccionarImagen(i)}
                      aria-label={`Ver fotografía ${i + 1}`}
                      className={`h-[3px] transition-all duration-500 ${
                        indice === i
                          ? "w-9 bg-[#8971A1]"
                          : "w-4 bg-[#AAB39A]/45 hover:bg-[#AAB39A]"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={siguienteImagen}
                  aria-label="Ver siguiente fotografía"
                  className="group flex h-11 w-11 shrink-0 items-center justify-center border border-[#8B947C]/45 text-[#65705D] transition duration-300 hover:bg-[#8B947C] hover:text-white"
                >
                  <ArrowRight
                    size={17}
                    strokeWidth={1.4}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}