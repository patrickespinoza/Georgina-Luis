// ImagenSeparacion.jsx

import React from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

const PALETA = {
  salvia: "#8E9880",
  lavanda: "#8D78A3",
  ivory: "#F5F2ED",
  texto: "#4E4852",
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ImagenSeparacion() {
  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="relative isolate w-full overflow-hidden bg-[#F5F2ED]"
    >
      <div className="relative min-h-[650px] w-full overflow-hidden sm:min-h-[760px] md:min-h-[860px]">
        {/* IMAGEN */}
        <motion.img
          src="/IFinal.JPG"
          alt="María y Jonathan celebrando su boda"
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 2,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* MANCHAS DECORATIVAS */}
        <div className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-[#8E9880]/20 blur-3xl" />

        <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#8D78A3]/20 blur-3xl" />


        {/* CORTINA SUPERIOR */}
        <div className="pointer-events-none absolute left-0 top-0 z-20 w-full overflow-hidden leading-none">
          <svg
            className="block h-[92px] w-full sm:h-[125px]"
            viewBox="0 0 1440 170"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="
                M0,0
                L1440,0
                L1440,62
                C1260,118 1100,42 905,78
                C725,112 545,40 350,86
                C210,119 95,67 0,102
                Z
              "
              fill={PALETA.ivory}
            />

            <path
              d="
                M0,102
                C95,67 210,119 350,86
                C545,40 725,112 905,78
                C1100,42 1260,118 1440,62
              "
              fill="none"
              stroke={PALETA.salvia}
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* ADORNO BOTÁNICO IZQUIERDO */}
        <svg
          aria-hidden="true"
          viewBox="0 0 250 320"
          fill="none"
          className="pointer-events-none absolute -bottom-8 -left-14 z-10 h-72 w-56 text-[#8E9880]/35 sm:h-96 sm:w-72"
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
          className="pointer-events-none absolute -right-14 top-5 z-10 h-64 w-52 rotate-180 text-[#8D78A3]/30 sm:h-80 sm:w-64"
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
      </div>
    </motion.section>
  );
}