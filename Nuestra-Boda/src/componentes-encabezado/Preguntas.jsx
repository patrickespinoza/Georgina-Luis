// Preguntas.jsx

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Camera,
  Check,
  ChevronRight,
  Crown,
  RotateCcw,
  Sparkles,
  Trophy,
  UserRound,
} from "lucide-react";
import Confetti from "react-confetti";
import html2canvas from "html2canvas";

const API_URL =
  "https://script.google.com/macros/s/AKfycbxfwjdv8LiAL0wQEombK5P0ksnUj30jD9S40zajo9T48V9YvtKJHDxg-E_M5jT2dRst8Q/exec"
const preguntas = [
  {
    pregunta: "¿Dónde se conocieron los novios?",
    opciones: [
      "En la universidad",
      "En SOGEM, Escuela de Escritores de México",
      "En una presentación de libros",
      "En una fiesta de amigos",
      "En un taller de baile",
    ],
    correcta: 1,
  },
  {
    pregunta: "¿Cuánto tiempo fueron amigos antes de ser novios?",
    opciones: [
      "2 años",
      "4 años",
      "8 años",
      "7 años",
      "10 años",
    ],
    correcta: 3,
  },
  {
    pregunta: "¿Cuánto tiempo ha durado su noviazgo?",
    opciones: [
      "5 años",
      "3 años",
      "1 año",
      "4 años",
      "2 años",
    ],
    correcta: 1,
  },
  {
    pregunta:
      "¿Qué evento fue clave para que ambos admitieran sus sentimientos?",
    opciones: [
      "Un viaje con amigos",
      "Una cena de Navidad",
      "Una fiesta de Halloween por el cumpleaños de ella",
      "Una presentación literaria",
      "Una boda a la que asistieron juntos",
    ],
    correcta: 2,
  },
  {
    pregunta: "¿Qué signo es la novia y qué signo es el novio?",
    opciones: [
      "Ella Libra y él Géminis",
      "Ella Géminis y él Libra",
      "Ella Virgo y él Acuario",
      "Ella Escorpio y él Tauro",
      "Ella Leo y él Sagitario",
    ],
    correcta: 0,
  },
  {
    pregunta: "¿Qué pasiones comparten ambos?",
    opciones: [
      "La fotografía, los viajes y el cine",
      "La música, la pintura y el teatro",
      "La cocina, el deporte y los videojuegos",
      "La escritura, la lectura y el baile",
      "El senderismo, la arquitectura y la moda",
    ],
    correcta: 3,
  },
];

const letras = ["A", "B", "C", "D", "E"];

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

export default function Preguntas() {
  const [nombre, setNombre] = useState("");
  const [mostrarNombre, setMostrarNombre] = useState(true);
  const [paso, setPaso] = useState(0);
  const [seleccion, setSeleccion] = useState(null);
  const [score, setScore] = useState(0);
  const [terminado, setTerminado] = useState(false);
  const [ranking, setRanking] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [errorNombre, setErrorNombre] = useState("");
  const [guardando, setGuardando] = useState(false);

  const [windowSize, setWindowSize] = useState({
    width: 0,
    height: 0,
  });

  const resultadoRef = useRef(null);
  const respuestaBloqueadaRef = useRef(false);

  useEffect(() => {
    const actualizarTamano = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    actualizarTamano();

    window.addEventListener("resize", actualizarTamano);

    return () => {
      window.removeEventListener("resize", actualizarTamano);
    };
  }, []);

  const enviarResultado = async (resultadoFinal) => {
  try {
    setEnviando(true);

    await fetch(API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify({
        tipo: "ranking",
        nombre: nombre.trim(),
        score: Number(resultadoFinal),
      }),
    });

    console.log("Resultado enviado:", {
      tipo: "ranking",
      nombre: nombre.trim(),
      score: Number(resultadoFinal),
    });
  } catch (error) {
    console.error("Error enviando el resultado:", error);
  } finally {
    setEnviando(false);
  }
};

  const obtenerRanking = async () => {
  try {
    const urlRanking = `${API_URL}?accion=ranking&t=${Date.now()}`;

    const response = await fetch(urlRanking, {
      method: "GET",
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(
        `No fue posible obtener el ranking. Código: ${response.status}`
      );
    }

    const data = await response.json();

    console.log("Respuesta completa del ranking:", data);

    if (!Array.isArray(data)) {
      console.error(
        "El servidor no devolvió un arreglo de participantes:",
        data
      );

      setRanking([]);
      return;
    }

    const rankingOrdenado = data
      .map((participante) => ({
        nombre: participante.nombre || "Invitado",
        score: Number(participante.score) || 0,
      }))
      .filter((participante) => participante.nombre)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    console.log("Ranking procesado:", rankingOrdenado);

    setRanking(rankingOrdenado);
  } catch (error) {
    console.error("Error obteniendo el ranking:", error);
    setRanking([]);
  }
};

  const finalizarJuego = async (resultadoFinal) => {
  setScore(resultadoFinal);
  setTerminado(true);
  setShowConfetti(true);

  await enviarResultado(resultadoFinal);

  window.setTimeout(() => {
    obtenerRanking();
  }, 1800);

  window.setTimeout(() => {
    obtenerRanking();
  }, 3500);

  window.setTimeout(() => {
    setShowConfetti(false);
  }, 6000);
};

  const manejarRespuesta = (index) => {
    if (respuestaBloqueadaRef.current) return;

    if (mostrarNombre && !nombre.trim()) {
      setErrorNombre(
        "Escribe tu nombre para comenzar."
      );
      return;
    }

    setErrorNombre("");
    respuestaBloqueadaRef.current = true;
    setSeleccion(index);

    const esCorrecta =
      index === preguntas[paso].correcta;

    const siguienteScore = esCorrecta
      ? score + 1
      : score;

    window.setTimeout(() => {
      setSeleccion(null);

      if (mostrarNombre) {
        setMostrarNombre(false);
      }

      if (paso + 1 < preguntas.length) {
        setScore(siguienteScore);
        setPaso((actual) => actual + 1);
        respuestaBloqueadaRef.current = false;
      } else {
        finalizarJuego(siguienteScore);
        respuestaBloqueadaRef.current = false;
      }
    }, 750);
  };

  const guardarResultado = async () => {
    if (!resultadoRef.current || guardando) return;

    try {
      setGuardando(true);

      const canvas = await html2canvas(
        resultadoRef.current,
        {
          backgroundColor: "#F5F2ED",
          scale: 2,
          useCORS: true,
        }
      );

      const enlace = document.createElement("a");

      enlace.download = `resultado-${
        nombre.trim() || "invitado"
      }.png`;

      enlace.href = canvas.toDataURL("image/png");
      enlace.click();
    } catch (error) {
      console.error(
        "No fue posible guardar el resultado:",
        error
      );
    } finally {
      setGuardando(false);
    }
  };

  const reiniciar = () => {
    setNombre("");
    setMostrarNombre(true);
    setPaso(0);
    setSeleccion(null);
    setScore(0);
    setTerminado(false);
    setRanking([]);
    setShowConfetti(false);
    setErrorNombre("");
    respuestaBloqueadaRef.current = false;
  };

  const progreso =
    ((paso + 1) / preguntas.length) * 100;

  return (
    <motion.section
      variants={contenedor}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
        amount: 0.12,
      }}
      className="relative isolate w-full overflow-hidden bg-[#F5F2ED] px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      {/* CONFETI */}
      {showConfetti && windowSize.width > 0 && (
        <div className="pointer-events-none fixed inset-0 z-[70]">
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            numberOfPieces={240}
            recycle={false}
            gravity={0.16}
            colors={[
              "#8E9880",
              "#8D78A3",
              "#F5F2ED",
            ]}
          />
        </div>
      )}

      {/* FONDO */}
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[#F5F2ED]" />

      {/* BLOQUE SALVIA */}
      <div className="pointer-events-none absolute left-0 top-0 -z-20 h-[280px] w-[55%] bg-[#8E9880]/12 sm:h-[370px] lg:w-[38%]" />

      {/* BLOQUE LAVANDA */}
      <div className="pointer-events-none absolute bottom-0 right-0 -z-20 h-[300px] w-[60%] bg-[#8D78A3]/10 sm:h-[390px] lg:w-[42%]" />

      {/* TEXTURA */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='.4'/%3E%3C/svg%3E\")",
        }}
      />


      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* ENCABEZADO */}
        <motion.div
          variants={aparecer}
          className="mx-auto mb-14 max-w-3xl text-center md:mb-20"
        >
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#8E9880]/55 sm:w-16" />

            <Sparkles
              size={17}
              strokeWidth={1.25}
              className="text-[#8D78A3]"
            />

            <span className="h-px w-10 bg-[#8E9880]/55 sm:w-16" />
          </div>

          <p className="mt-6 text-[9px] uppercase tracking-[0.5em] text-[#8E9880] sm:text-[10px]">
            Un reto para nuestros invitados
          </p>

          <h2 className="mt-5 font-serif text-5xl font-normal leading-[0.98] text-[#8D78A3] sm:text-6xl md:text-7xl">
            ¿Cuánto nos conoces?
          </h2>

          <p className="mx-auto mt-7 max-w-xl font-serif text-lg italic leading-8 text-[#8E9880] sm:text-xl">
            Pon a prueba cuánto sabes de nuestra
            historia.
          </p>
        </motion.div>

        {/* JUEGO */}
        <div className="relative mx-auto w-full max-w-5xl">
          <AnimatePresence mode="wait">
            {!terminado ? (
              <motion.div
                key={`pregunta-${paso}`}
                className="relative overflow-hidden bg-[#F5F2ED] shadow-[0_35px_100px_rgba(92,95,82,0.16)]"
                initial={{
                  opacity: 0,
                  y: 30,
                  scale: 0.98,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: -25,
                }}
                transition={{
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* BORDES */}
                <div className="pointer-events-none absolute inset-0 border border-[#8E9880]/30" />

                <div className="pointer-events-none absolute inset-3 border border-[#8D78A3]/14 sm:inset-4" />

                <div className="grid grid-cols-1 lg:grid-cols-[0.34fr_0.66fr]">
                  {/* PANEL LATERAL */}
                  <div className="relative overflow-hidden bg-[#8E9880] px-7 py-10 text-[#F5F2ED] sm:px-10 lg:min-h-[680px] lg:px-11 lg:py-14">
                    <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full border border-[#F5F2ED]/15" />

                    <div className="pointer-events-none absolute -bottom-24 -right-20 h-60 w-60 rounded-full bg-[#F5F2ED]/[0.04]" />

                    <div className="relative flex h-full flex-col justify-between">
                      <div>
                        <p className="text-[8px] uppercase tracking-[0.46em] text-[#F5F2ED]/65">
                          Juego de invitados
                        </p>

                        <div className="mt-6 h-px w-14 bg-[#F5F2ED]/45" />
                      </div>

                      <div className="py-10 lg:py-0">
                        <span className="font-serif text-[7rem] leading-none tracking-[-0.06em] sm:text-[9rem] lg:text-[10rem]">
                          {String(paso + 1).padStart(
                            2,
                            "0"
                          )}
                        </span>

                        <p className="mt-4 text-[8px] uppercase tracking-[0.4em] text-[#F5F2ED]/65">
                          De {preguntas.length} preguntas
                        </p>
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <p className="text-[8px] uppercase tracking-[0.35em] text-[#F5F2ED]/65">
                            Progreso
                          </p>

                          <p className="font-serif text-lg italic">
                            {Math.round(progreso)}%
                          </p>
                        </div>

                        <div className="mt-4 h-px overflow-hidden bg-[#F5F2ED]/25">
                          <motion.div
                            className="h-full bg-[#F5F2ED]"
                            initial={{ width: 0 }}
                            animate={{
                              width: `${progreso}%`,
                            }}
                            transition={{
                              duration: 0.6,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* PREGUNTA */}
                  <div className="relative px-6 py-10 sm:px-10 sm:py-12 md:px-14 lg:flex lg:min-h-[680px] lg:flex-col lg:justify-center lg:px-16">
                    {/* NOMBRE */}
                    <AnimatePresence>
                      {mostrarNombre && (
                        <motion.div
                          className="mx-auto w-full max-w-md"
                          initial={{
                            opacity: 0,
                            height: 0,
                          }}
                          animate={{
                            opacity: 1,
                            height: "auto",
                          }}
                          exit={{
                            opacity: 0,
                            height: 0,
                          }}
                        >
                          <label
                            htmlFor="nombre-jugador"
                            className="block text-center text-[8px] uppercase tracking-[0.42em] text-[#8E9880]"
                          >
                            Antes de comenzar
                          </label>

                          <div className="relative mt-4">
                            <UserRound
                              size={17}
                              strokeWidth={1.35}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8D78A3]"
                            />

                            <input
                              id="nombre-jugador"
                              type="text"
                              value={nombre}
                              onChange={(event) => {
                                setNombre(
                                  event.target.value
                                );

                                setErrorNombre("");
                              }}
                              placeholder="Escribe tu nombre"
                              maxLength={40}
                              className="w-full border border-[#8E9880]/35 bg-[#8E9880]/[0.06] py-4 pl-12 pr-4 text-center font-serif text-lg text-[#8D78A3] outline-none transition placeholder:text-[#8E9880]/60 focus:border-[#8D78A3]"
                            />
                          </div>

                          {errorNombre && (
                            <p className="mt-3 text-center text-xs text-[#8D78A3]">
                              {errorNombre}
                            </p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* ENUNCIADO */}
                    <motion.div
                      className={
                        mostrarNombre
                          ? "mt-10 text-center"
                          : "text-center"
                      }
                      initial={{
                        opacity: 0,
                        y: 15,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: 0.12,
                      }}
                    >
                      <p className="text-[8px] uppercase tracking-[0.42em] text-[#8E9880]">
                        Selecciona una respuesta
                      </p>

                      <h3 className="mx-auto mt-5 max-w-xl font-serif text-2xl font-normal leading-snug text-[#8D78A3] sm:text-3xl md:text-4xl">
                        {preguntas[paso].pregunta}
                      </h3>

                      <div className="mx-auto mt-6 flex items-center justify-center gap-3">
                        <span className="h-px w-12 bg-[#8E9880]/45" />

                        <span className="h-2 w-2 rotate-45 border border-[#8D78A3]" />

                        <span className="h-px w-12 bg-[#8E9880]/45" />
                      </div>
                    </motion.div>

                    {/* OPCIONES */}
                    <div className="mx-auto mt-9 grid w-full max-w-xl grid-cols-1 gap-3">
                      {preguntas[paso].opciones.map(
                        (opcion, index) => {
                          const seleccionada =
                            seleccion === index;

                          return (
                            <motion.button
                              key={opcion}
                              type="button"
                              onClick={() =>
                                manejarRespuesta(index)
                              }
                              disabled={
                                seleccion !== null
                              }
                              className={`group relative flex min-h-[60px] w-full items-center gap-4 overflow-hidden border px-4 py-3 text-left transition duration-300 sm:px-5 ${
                                seleccionada
                                  ? "border-[#8D78A3] bg-[#8D78A3] text-[#F5F2ED]"
                                  : "border-[#8E9880]/30 bg-[#F5F2ED] text-[#8E9880] hover:-translate-y-0.5 hover:border-[#8D78A3]/55 hover:bg-[#8E9880]/[0.07]"
                              } disabled:cursor-default`}
                              whileTap={{
                                scale:
                                  seleccion === null
                                    ? 0.99
                                    : 1,
                              }}
                            >
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-serif text-sm transition ${
                                  seleccionada
                                    ? "border-[#F5F2ED]/45 text-[#F5F2ED]"
                                    : "border-[#8D78A3]/35 text-[#8D78A3]"
                                }`}
                              >
                                {seleccionada ? (
                                  <Check
                                    size={15}
                                    strokeWidth={1.7}
                                  />
                                ) : (
                                  letras[index]
                                )}
                              </span>

                              <span className="flex-1 text-sm sm:text-base">
                                {opcion}
                              </span>

                              <ChevronRight
                                size={16}
                                strokeWidth={1.4}
                                className={`transition-transform ${
                                  seleccionada
                                    ? "text-[#F5F2ED]"
                                    : "text-[#8D78A3] group-hover:translate-x-1"
                                }`}
                              />
                            </motion.button>
                          );
                        }
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <Resultado
                resultadoRef={resultadoRef}
                nombre={nombre}
                score={score}
                ranking={ranking}
                enviando={enviando}
                guardando={guardando}
                guardarResultado={guardarResultado}
                reiniciar={reiniciar}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}

function Resultado({
  resultadoRef,
  nombre,
  score,
  ranking,
  enviando,
  guardando,
  guardarResultado,
  reiniciar,
}) {
  return (
    <motion.div
      ref={resultadoRef}
      key="resultado"
      className="relative overflow-hidden bg-[#F5F2ED] px-6 py-12 text-center shadow-[0_35px_100px_rgba(92,95,82,0.16)] sm:px-10 md:px-14 md:py-16"
      initial={{
        opacity: 0,
        y: 30,
        scale: 0.97,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* BORDES */}
      <div className="pointer-events-none absolute inset-0 border border-[#8E9880]/30" />

      <div className="pointer-events-none absolute inset-3 border border-[#8D78A3]/15 sm:inset-4" />

      {/* FONDOS */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#8E9880]/10" />

      <div className="pointer-events-none absolute -bottom-28 -right-24 h-72 w-72 rounded-full bg-[#8D78A3]/8" />

      <div className="relative z-10">
        {/* SELLO */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#8D78A3] text-[#F5F2ED] shadow-[0_16px_40px_rgba(141,120,163,0.25)]">
          <Award size={31} strokeWidth={1.2} />
        </div>

        <p className="mt-7 text-[8px] uppercase tracking-[0.48em] text-[#8E9880]">
          Resultado final
        </p>

        <h3 className="mt-4 font-serif text-4xl font-normal text-[#8D78A3] sm:text-5xl md:text-6xl">
          ¡Muy bien, {nombre}!
        </h3>

        <p className="mx-auto mt-5 max-w-lg font-serif text-lg italic leading-relaxed text-[#8E9880] sm:text-xl">
          Acertaste
          <span className="mx-2 not-italic text-[#8D78A3]">
            {score}
          </span>
          de {preguntas.length} preguntas.
        </p>

        {/* PUNTUACIÓN */}
        <div className="relative mx-auto mt-9 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-[#8D78A3]/40">
          <div className="absolute inset-2 rounded-full border border-[#8E9880]/25" />

          <span className="relative font-serif text-6xl leading-none text-[#8D78A3]">
            {score}
          </span>

          <span className="relative mt-2 text-[8px] uppercase tracking-[0.32em] text-[#8E9880]">
            Aciertos
          </span>
        </div>

        {/* RANKING */}
        <div className="mt-12 border-t border-[#8E9880]/25 pt-10">
          <div className="flex items-center justify-center gap-3">
            <Trophy
              size={19}
              strokeWidth={1.25}
              className="text-[#8D78A3]"
            />

            <p className="text-[9px] uppercase tracking-[0.4em] text-[#8E9880]">
              Ranking de invitados
            </p>
          </div>

          {ranking.length > 0 ? (
            <div className="mt-10 flex items-end justify-center gap-2 sm:gap-5">
              {ranking[1] && (
                <Podio
                  posicion={2}
                  participante={ranking[1]}
                  altura="h-20 sm:h-24"
                  delay={0.15}
                />
              )}

              {ranking[0] && (
                <Podio
                  posicion={1}
                  participante={ranking[0]}
                  altura="h-28 sm:h-32"
                  principal
                  delay={0.05}
                />
              )}

              {ranking[2] && (
                <Podio
                  posicion={3}
                  participante={ranking[2]}
                  altura="h-16 sm:h-20"
                  delay={0.25}
                />
              )}
            </div>
          ) : (
            <p className="mt-8 font-serif text-base italic text-[#8E9880]">
              {enviando
                ? "Guardando tu resultado…"
                : "Actualizando el ranking…"}
            </p>
          )}
        </div>

        {/* BOTONES */}
        <div className="mx-auto mt-12 flex max-w-lg flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={guardarResultado}
            disabled={guardando}
            className="group flex flex-1 items-center justify-center gap-3 bg-[#8D78A3] px-6 py-4 text-[8px] uppercase tracking-[0.27em] text-[#F5F2ED] transition duration-300 hover:-translate-y-0.5 hover:bg-[#8E9880] disabled:opacity-60"
          >
            <Camera size={15} strokeWidth={1.5} />

            {guardando
              ? "Guardando…"
              : "Guardar resultado"}
          </button>

          <button
            type="button"
            onClick={reiniciar}
            className="flex flex-1 items-center justify-center gap-3 border border-[#8D78A3] px-6 py-4 text-[8px] uppercase tracking-[0.27em] text-[#8D78A3] transition duration-300 hover:bg-[#8D78A3] hover:text-[#F5F2ED]"
          >
            <RotateCcw size={15} strokeWidth={1.5} />

            Jugar de nuevo
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function Podio({
  posicion,
  participante,
  altura,
  principal = false,
  delay = 0,
}) {
  return (
    <motion.div
      className="flex min-w-0 flex-1 flex-col items-center"
      initial={{
        opacity: 0,
        y: 45,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {principal && (
        <Crown
          size={23}
          strokeWidth={1.2}
          className="mb-3 text-[#8D78A3]"
        />
      )}

      <p className="mb-3 max-w-full truncate font-serif text-sm text-[#8D78A3] sm:text-base">
        {participante.nombre}
      </p>

      <div
        className={`flex w-full max-w-[110px] flex-col items-center justify-center border ${
          principal
            ? "border-[#8D78A3] bg-[#8D78A3] text-[#F5F2ED]"
            : "border-[#8E9880]/35 bg-[#8E9880]/[0.08] text-[#8D78A3]"
        } ${altura}`}
      >
        <span className="font-serif text-2xl">
          {posicion}
        </span>

        <span
          className={`mt-1 text-[7px] uppercase tracking-[0.25em] ${
            principal
              ? "text-[#F5F2ED]/75"
              : "text-[#8E9880]"
          }`}
        >
          {participante.score} pts
        </span>
      </div>
    </motion.div>
  );
}