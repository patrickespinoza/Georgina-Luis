// Confirmacion.jsx

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  HeartHandshake,
  LoaderCircle,
  MessageSquareText,
  Send,
  UserRound,
  UsersRound,
  X,
} from "lucide-react";

/* =========================================================
   CONFIGURACIÓN
========================================================= */

// URL del Apps Script que contiene:
// - pestaña Ranking
// - pestaña Asistencia
const API_URL =
  "https://script.google.com/macros/s/AKfycbxfwjdv8LiAL0wQEombK5P0ksnUj30jD9S40zajo9T48V9YvtKJHDxg-E_M5jT2dRst8Q/exec";

// Número de WhatsApp con código de país.
// México: 52 + número a 10 dígitos.
// No agregues espacios, guiones ni símbolo +.
const WHATSAPP_NUMBER = "525618355950";

/* =========================================================
   ANIMACIONES
========================================================= */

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

const formAnimation = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.98,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/* =========================================================
   COMPONENTE
========================================================= */

export default function Confirmacion() {
  const [nombreInvitado, setNombreInvitado] = useState("");
  const [mensajeInvitado, setMensajeInvitado] = useState("");
  const [asistencia, setAsistencia] = useState("");

  // Se guarda como texto para permitir que el invitado borre el 0.
  const [invitados, setInvitados] = useState("0");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [enviado, setEnviado] = useState(false);

  /* =========================================================
     SELECCIONAR ASISTENCIA
  ========================================================= */

  const seleccionarAsistencia = (opcion) => {
    setAsistencia(opcion);
    setError("");
    setEnviado(false);

    if (opcion === "No podré asistir") {
      setInvitados("0");
    }
  };

  /* =========================================================
     CAMBIAR NÚMERO DE INVITADOS
  ========================================================= */

  const cambiarInvitados = (event) => {
    // Permite únicamente números y también permite dejarlo vacío.
    const valor = event.target.value.replace(/\D/g, "");

    setInvitados(valor);
    setError("");
  };

  /* =========================================================
     CREAR MENSAJE DE WHATSAPP
  ========================================================= */

  const crearMensajeWhatsApp = ({
    nombre,
    asistenciaSeleccionada,
    numeroInvitados,
    mensaje,
  }) => {
    const confirmaAsistencia =
      asistenciaSeleccionada === "Sí asistiré";

    const textoAsistencia = confirmaAsistencia
      ? `Confirmo que sí asistiré.\n\nNúmero de personas: ${numeroInvitados}`
      : "Lamentablemente no podré asistir.";

    const textoMensaje = mensaje
      ? `\n\nMensaje:\n${mensaje}`
      : "";

    return [
      "Hola, queremos confirmar nuestra asistencia.",
      "",
      `Nombre: ${nombre}`,
      "",
      textoAsistencia,
      textoMensaje,
    ]
      .join("\n")
      .trim();
  };

  /* =========================================================
     ENVIAR CONFIRMACIÓN
  ========================================================= */

  const enviarConfirmacion = async () => {
    if (loading) return;

    const nombreLimpio = nombreInvitado.trim();
    const mensajeLimpio = mensajeInvitado.trim();

    const numeroInvitados =
      invitados === "" ? 0 : Number(invitados);

    if (!nombreLimpio) {
      setError("Por favor, escribe tu nombre y apellido.");
      return;
    }

    if (!asistencia) {
      setError("Selecciona si podrás acompañarnos.");
      return;
    }

    if (
      asistencia === "Sí asistiré" &&
      (!Number.isInteger(numeroInvitados) || numeroInvitados < 1)
    ) {
      setError(
        "Escribe cuántas personas asistirán. Debe ser al menos una."
      );
      return;
    }

    setError("");
    setEnviado(false);
    setLoading(true);

    const cantidadFinal =
      asistencia === "Sí asistiré" ? numeroInvitados : 0;

    const data = {
      tipo: "asistencia",
      nombre: nombreLimpio,
      asistencia,
      invitados: cantidadFinal,
      mensaje: mensajeLimpio,
      lado: "General",
    };

    try {
      /*
       * Se usa text/plain para evitar una solicitud preflight
       * que normalmente genera problemas con Google Apps Script.
       *
       * no-cors permite que la información llegue al Apps Script,
       * aunque el navegador no pueda leer directamente su respuesta.
       */
      await fetch(API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(data),
      });

      setEnviado(true);

      const mensajeWhatsApp = crearMensajeWhatsApp({
        nombre: nombreLimpio,
        asistenciaSeleccionada: asistencia,
        numeroInvitados: cantidadFinal,
        mensaje: mensajeLimpio,
      });

      const enlaceWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        mensajeWhatsApp
      )}`;

      /*
       * Esperamos un momento para mostrar el mensaje de éxito
       * y después abrimos WhatsApp.
       */
      window.setTimeout(() => {
        window.location.href = enlaceWhatsApp;
      }, 750);

      // Limpiar formulario
      setNombreInvitado("");
      setMensajeInvitado("");
      setAsistencia("");
      setInvitados("0");
    } catch (err) {
      console.error("Error al enviar la confirmación:", err);

      setError(
        "No fue posible enviar tu confirmación. Inténtalo nuevamente."
      );
    } finally {
      setLoading(false);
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
      <div className="pointer-events-none absolute inset-0 -z-30 bg-[linear-gradient(145deg,#F5F2ED_0%,#F0EDEE_48%,#E8E5DF_100%)]" />

      {/* LUZ LAVANDA */}
      <div className="pointer-events-none absolute -right-40 -top-44 -z-20 h-[480px] w-[480px] rounded-full bg-[#8D78A3]/12 blur-3xl sm:h-[580px] sm:w-[580px]" />

      {/* LUZ SALVIA */}
      <div className="pointer-events-none absolute -bottom-48 -left-40 -z-20 h-[500px] w-[500px] rounded-full bg-[#8E9880]/16 blur-3xl sm:h-[600px] sm:w-[600px]" />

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
        viewBox="0 0 250 320"
        fill="none"
        className="pointer-events-none absolute -bottom-16 -left-20 -z-10 h-80 w-64 text-[#8E9880]/20 sm:h-[430px] sm:w-[330px]"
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

      {/* ADORNO BOTÁNICO DERECHO */}
      <svg
        aria-hidden="true"
        viewBox="0 0 250 320"
        fill="none"
        className="pointer-events-none absolute -right-20 top-10 -z-10 h-72 w-56 rotate-180 text-[#8D78A3]/16 sm:h-96 sm:w-72"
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
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[#8D78A3]/30 bg-[#F5F2ED]/80 shadow-[0_15px_40px_rgba(73,67,77,0.08)] backdrop-blur-sm">
            <div className="absolute inset-1 rounded-full border border-[#8E9880]/25" />

            <HeartHandshake
              size={25}
              strokeWidth={1.2}
              className="relative text-[#8D78A3]"
            />
          </div>

          <p className="mt-7 text-[9px] uppercase tracking-[0.5em] text-[#8E9880] sm:text-[10px]">
            Nos encantará contar contigo
          </p>

          <h2 className="mt-4 font-serif text-4xl font-normal text-[#4E4852] sm:text-5xl md:text-6xl">
            Confirma tu asistencia
          </h2>

          <div className="mt-6 flex items-center gap-4">
            <span className="h-px w-12 bg-[#8E9880]/60 sm:w-20" />

            <span className="h-2.5 w-2.5 rotate-45 border border-[#8D78A3]/75" />

            <span className="h-px w-12 bg-[#8E9880]/60 sm:w-20" />
          </div>

          <p className="mt-7 max-w-xl font-serif text-lg italic leading-relaxed text-[#68616D] sm:text-xl">
            Tu respuesta nos ayudará a preparar cada detalle de este día
            tan especial.
          </p>
        </motion.div>

        {/* FORMULARIO */}
        <motion.div
          variants={formAnimation}
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="relative mx-auto mt-14 w-full max-w-3xl overflow-hidden border border-[#8D78A3]/25 bg-[#F5F2ED]/75 px-6 py-10 shadow-[0_30px_90px_rgba(73,67,77,0.11)] backdrop-blur-md sm:px-10 sm:py-12 md:px-14"
        >
          {/* FONDO DE LA TARJETA */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.5)_0%,rgba(141,120,163,0.04)_50%,rgba(142,152,128,0.08)_100%)]" />

          {/* MARCO INTERIOR */}
          <div className="pointer-events-none absolute inset-3 border border-[#8E9880]/15" />

          {/* CÍRCULOS DECORATIVOS */}
          <div className="pointer-events-none absolute -right-28 -top-28 h-64 w-64 rounded-full border border-[#8D78A3]/10" />

          <div className="pointer-events-none absolute -bottom-32 -left-28 h-72 w-72 rounded-full border border-[#8E9880]/10" />

          <div className="relative z-10">
            {/* NOMBRE */}
            <div>
              <label
                htmlFor="nombre-invitado"
                className="text-[9px] uppercase tracking-[0.38em] text-[#8E9880]"
              >
                Nombre y apellido
              </label>

              <div className="relative mt-3">
                <UserRound
                  size={17}
                  strokeWidth={1.4}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8D78A3]"
                />

                <input
                  id="nombre-invitado"
                  type="text"
                  placeholder="Escribe tu nombre"
                  value={nombreInvitado}
                  maxLength={80}
                  autoComplete="name"
                  disabled={loading}
                  onChange={(event) => {
                    setNombreInvitado(event.target.value);
                    setError("");
                    setEnviado(false);
                  }}
                  className="w-full border border-[#8D78A3]/25 bg-[#F5F2ED]/75 py-4 pl-12 pr-4 font-serif text-lg text-[#4E4852] outline-none transition duration-300 placeholder:text-[#9C95A0] focus:border-[#8D78A3] focus:bg-white/55 disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>
            </div>

            {/* ASISTENCIA */}
            <fieldset className="mt-9">
              <legend className="text-[9px] uppercase tracking-[0.38em] text-[#8E9880]">
                ¿Podrás acompañarnos?
              </legend>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* SÍ ASISTIRÉ */}
                <button
                  type="button"
                  disabled={loading}
                  onClick={() =>
                    seleccionarAsistencia("Sí asistiré")
                  }
                  className={`group flex min-h-[82px] items-center gap-4 border px-5 py-4 text-left transition duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${
                    asistencia === "Sí asistiré"
                      ? "border-[#8E9880] bg-[#8E9880] text-white shadow-[0_14px_35px_rgba(142,152,128,0.2)]"
                      : "border-[#8E9880]/30 bg-white/25 text-[#4E4852] hover:-translate-y-0.5 hover:border-[#8E9880]/70 hover:bg-[#8E9880]/8"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition ${
                      asistencia === "Sí asistiré"
                        ? "border-white/40 bg-white/10"
                        : "border-[#8E9880]/40 bg-[#F5F2ED]/60 text-[#8E9880]"
                    }`}
                  >
                    <Check size={18} strokeWidth={1.7} />
                  </span>

                  <span>
                    <span className="block font-serif text-lg">
                      Sí asistiré
                    </span>

                    <span
                      className={`mt-1 block text-xs ${
                        asistencia === "Sí asistiré"
                          ? "text-white/75"
                          : "text-[#77716F]"
                      }`}
                    >
                      Será un gusto acompañarlos
                    </span>
                  </span>
                </button>

                {/* NO ASISTIRÉ */}
                <button
                  type="button"
                  disabled={loading}
                  onClick={() =>
                    seleccionarAsistencia("No podré asistir")
                  }
                  className={`group flex min-h-[82px] items-center gap-4 border px-5 py-4 text-left transition duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${
                    asistencia === "No podré asistir"
                      ? "border-[#8D78A3] bg-[#8D78A3] text-white shadow-[0_14px_35px_rgba(141,120,163,0.2)]"
                      : "border-[#8D78A3]/30 bg-white/25 text-[#4E4852] hover:-translate-y-0.5 hover:border-[#8D78A3]/70 hover:bg-[#8D78A3]/8"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition ${
                      asistencia === "No podré asistir"
                        ? "border-white/40 bg-white/10"
                        : "border-[#8D78A3]/40 bg-[#F5F2ED]/60 text-[#8D78A3]"
                    }`}
                  >
                    <X size={18} strokeWidth={1.6} />
                  </span>

                  <span>
                    <span className="block font-serif text-lg">
                      No podré asistir
                    </span>

                    <span
                      className={`mt-1 block text-xs ${
                        asistencia === "No podré asistir"
                          ? "text-white/75"
                          : "text-[#77716F]"
                      }`}
                    >
                      Estaré presente de corazón
                    </span>
                  </span>
                </button>
              </div>
            </fieldset>

            {/* NÚMERO DE INVITADOS */}
            <AnimatePresence initial={false}>
              {asistencia === "Sí asistiré" && (
                <motion.div
                  initial={{
                    opacity: 0,
                    height: 0,
                    y: -10,
                  }}
                  animate={{
                    opacity: 1,
                    height: "auto",
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    height: 0,
                    y: -10,
                  }}
                  transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden"
                >
                  <div className="mt-9">
                    <label
                      htmlFor="numero-invitados"
                      className="text-[9px] uppercase tracking-[0.38em] text-[#8E9880]"
                    >
                      Número de personas que asistirán
                    </label>

                    <div className="relative mt-3">
                      <UsersRound
                        size={18}
                        strokeWidth={1.4}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8D78A3]"
                      />

                      <input
                        id="numero-invitados"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        placeholder="0"
                        value={invitados}
                        maxLength={3}
                        disabled={loading}
                        onChange={cambiarInvitados}
                        onFocus={(event) => {
                          if (event.target.value === "0") {
                            event.target.select();
                          }
                        }}
                        onBlur={() => {
                          if (invitados === "") {
                            setInvitados("0");
                          }
                        }}
                        className="w-full border border-[#8D78A3]/25 bg-[#F5F2ED]/75 py-4 pl-12 pr-4 font-serif text-lg text-[#4E4852] outline-none transition duration-300 placeholder:text-[#9C95A0] focus:border-[#8D78A3] focus:bg-white/55 disabled:cursor-not-allowed disabled:opacity-60"
                      />
                    </div>

                    <p className="mt-2 text-xs leading-5 text-[#817A84]">
                      Borra el cero y escribe la cantidad total de
                      personas que asistirán.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* MENSAJE */}
            <div className="mt-9">
              <label
                htmlFor="mensaje-invitado"
                className="text-[9px] uppercase tracking-[0.38em] text-[#8E9880]"
              >
                Mensaje para los novios
              </label>

              <div className="relative mt-3">
                <MessageSquareText
                  size={18}
                  strokeWidth={1.4}
                  className="pointer-events-none absolute left-4 top-5 text-[#8D78A3]"
                />

                <textarea
                  id="mensaje-invitado"
                  placeholder="Escribe un mensaje especial (opcional)"
                  value={mensajeInvitado}
                  maxLength={300}
                  rows={5}
                  disabled={loading}
                  onChange={(event) => {
                    setMensajeInvitado(event.target.value);
                    setError("");
                    setEnviado(false);
                  }}
                  className="w-full resize-none border border-[#8D78A3]/25 bg-[#F5F2ED]/75 py-4 pl-12 pr-4 text-sm leading-7 text-[#4E4852] outline-none transition duration-300 placeholder:text-[#9C95A0] focus:border-[#8D78A3] focus:bg-white/55 disabled:cursor-not-allowed disabled:opacity-60"
                />
              </div>

              <p className="mt-2 text-right text-[10px] text-[#918A95]">
                {mensajeInvitado.length}/300
              </p>
            </div>

            {/* MENSAJES DE ESTADO */}
            <div
              className="mt-6 min-h-[30px]"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div
                    key="error"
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
                    className="flex items-center justify-center gap-2 text-center text-sm text-[#9A5C67]"
                  >
                    <X size={16} strokeWidth={1.7} />
                    <span>{error}</span>
                  </motion.div>
                )}

                {!error && enviado && (
                  <motion.div
                    key="success"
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
                    className="flex items-center justify-center gap-2 text-center text-sm text-[#6F7A68]"
                  >
                    <Check size={16} strokeWidth={1.8} />

                    <span>
                      Confirmación registrada. Abriendo WhatsApp...
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* BOTÓN DE ENVÍO */}
            <button
              type="button"
              onClick={enviarConfirmacion}
              disabled={loading}
              className={`mx-auto mt-5 flex min-h-[56px] w-full max-w-sm items-center justify-center gap-3 border px-7 py-4 text-[9px] uppercase tracking-[0.28em] text-white shadow-[0_15px_38px_rgba(141,120,163,0.18)] transition duration-300 ${
                loading
                  ? "cursor-not-allowed border-[#AAA3AD] bg-[#AAA3AD]"
                  : "border-[#8D78A3] bg-[#8D78A3] hover:-translate-y-1 hover:bg-[#77658B]"
              }`}
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={17}
                    strokeWidth={1.7}
                    className="animate-spin"
                  />

                  <span>Enviando</span>
                </>
              ) : (
                <>
                  <Send size={16} strokeWidth={1.5} />

                  <span>Enviar confirmación</span>
                </>
              )}
            </button>

            <p className="mx-auto mt-7 max-w-md text-center font-serif text-sm italic leading-6 text-[#767078]">
              Al enviar tu respuesta, la confirmación se registrará y
              se abrirá WhatsApp para compartirla con los novios.
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}