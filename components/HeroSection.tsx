'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Fondo con efectos de partículas mejorado */}
      <div className="absolute inset-0">
        {/* Gradientes de colores flotantes */}
        <motion.div
          className="absolute top-20 -left-20 w-96 h-96 bg-ocean/30 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-40 -right-20 w-96 h-96 bg-mystic/30 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 50, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-20 left-1/2 w-96 h-96 bg-coral/20 rounded-full mix-blend-multiply filter blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1.2, 1, 1.2],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          
          {/* Columna izquierda - Avatar (2 columnas) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2 flex justify-center lg:justify-end order-2 lg:order-1"
          >
            <div className="relative">
              {/* Anillos mágicos detrás del avatar */}
              <motion.div
                className="absolute inset-0 -m-8"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-full h-full rounded-full border-2 border-ocean/20 border-dashed" />
              </motion.div>
              <motion.div
                className="absolute inset-0 -m-16"
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-full h-full rounded-full border-2 border-mystic/20 border-dashed" />
              </motion.div>

              {/* Glow holográfico detrás del avatar */}
              <motion.div
                className="absolute -inset-12 bg-gradient-to-r from-ocean via-mystic to-coral rounded-full blur-3xl opacity-30"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                }}
              />
              
              {/* Avatar COMPLETO sin círculo */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative z-10"
              >
                <div className="relative w-64 h-64 lg:w-72 lg:h-72">
                  <img
                    src="/maria.png"
                    alt="Mar"
                    className="w-full h-full object-contain drop-shadow-2xl"
                    style={{
                      filter: 'drop-shadow(0 0 30px rgba(20, 184, 166, 0.6)) drop-shadow(0 0 60px rgba(167, 139, 250, 0.4))',
                    }}
                  />
                  
                  {/* Efecto de escaneo holográfico */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-b from-transparent via-ocean/15 to-transparent pointer-events-none"
                    animate={{
                      y: ['-100%', '200%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </div>

                {/* Partículas orbitando */}
                {[...Array(8)].map((_, i) => (
                  <motion.div
                    key={`orbit-${i}`}
                    className="absolute w-3 h-3 rounded-full"
                    style={{
                      backgroundColor: ['#14b8a6', '#a78bfa', '#fbbf24', '#fb7185'][i % 4],
                      left: '50%',
                      top: '50%',
                    }}
                    animate={{
                      x: [
                        Math.cos((i * 45 * Math.PI) / 180) * 200,
                        Math.cos(((i * 45 + 180) * Math.PI) / 180) * 200,
                        Math.cos((i * 45 * Math.PI) / 180) * 200,
                      ],
                      y: [
                        Math.sin((i * 45 * Math.PI) / 180) * 200,
                        Math.sin(((i * 45 + 180) * Math.PI) / 180) * 200,
                        Math.sin((i * 45 * Math.PI) / 180) * 200,
                      ],
                      scale: [1, 1.5, 1],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </motion.div>

              {/* Emojis flotantes */}
              <motion.div
                className="absolute -top-8 -right-8 text-4xl"
                animate={{
                  rotate: 360,
                  y: [0, -15, 0],
                }}
                transition={{
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  y: { duration: 3, repeat: Infinity },
                }}
              >
                ✨
              </motion.div>
              <motion.div
                className="absolute -bottom-8 -left-8 text-3xl"
                animate={{
                  rotate: -360,
                  y: [0, 15, 0],
                }}
                transition={{
                  rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                  y: { duration: 2.5, repeat: Infinity },
                }}
              >
                🌟
              </motion.div>
            </div>
          </motion.div>

          {/* Columna derecha - Contenido (3 columnas) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3 space-y-6 lg:space-y-8 order-1 lg:order-2"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="inline-block"
            >
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-ocean to-mystic rounded-full blur opacity-50 group-hover:opacity-75 transition-opacity" />
                <span className="relative px-6 py-2 bg-ocean/20 border-2 border-ocean rounded-full text-ocean text-sm font-medium flex items-center gap-2 backdrop-blur-sm">
                  <span className="w-2 h-2 bg-ocean rounded-full animate-pulse" />
                  Full Stack Developer 🚀
                </span>
              </div>
            </motion.div>

            {/* Título con efecto de degradado */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Hola, soy{' '}
                <span className="relative inline-block">
                  <span className="text-gradient">Mar</span>
                  <motion.div
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-ocean via-mystic to-coral rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                  />
                </span>
              </h1>
            </motion.div>

            {/* Subtítulo */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-xl sm:text-2xl text-pearl/90 font-light"
            >
              De la idea al código,{' '}
              <span className="text-ocean font-medium">construyendo experiencias</span> que conectan
            </motion.p>

            {/* Descripción */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="text-pearl/70 text-lg leading-relaxed max-w-xl"
            >
              Desarrollo aplicaciones full stack con <strong className="text-pearl">React, TypeScript y Python</strong>. 
              Mi background en psicología me ayuda a entender mejor a los usuarios 
              y crear soluciones que realmente importen.
            </motion.p>

            {/* Motto */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="relative"
            >
              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-gold via-gold/50 to-transparent rounded-full" />
              <p className="pl-6 text-gold italic text-xl font-light">
                "El mayor desafío es el primer paso. Lo demás es persistencia."
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-gradient-to-r from-ocean to-ocean-light rounded-xl font-medium text-lg shadow-lg hover:shadow-ocean/50 transition-all overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-ocean-light to-mystic opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center gap-2">
                  Ver Proyectos
                  <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                </span>
              </motion.a>
              
              <motion.a
                href="/MariaMamaniDev.pdf"
                download
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-coral text-coral hover:bg-coral hover:text-midnight rounded-xl font-medium text-lg transition-all flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Descargar CV
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex gap-4 pt-4"
            >
              <motion.a
                href="https://github.com/MariaMamani6"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 bg-pearl/10 hover:bg-pearl/20 rounded-lg border border-pearl/20 hover:border-ocean transition-all group"
              >
                <Github className="w-6 h-6 text-pearl group-hover:text-ocean transition-colors" />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/maria-elena-mamani-herrera/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 bg-pearl/10 hover:bg-pearl/20 rounded-lg border border-pearl/20 hover:border-ocean transition-all group"
              >
                <Linkedin className="w-6 h-6 text-pearl group-hover:text-ocean transition-colors" />
              </motion.a>
              <motion.a
                href="mailto:mamani.herrera6@gmail.com"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-3 bg-pearl/10 hover:bg-pearl/20 rounded-lg border border-pearl/20 hover:border-ocean transition-all group"
              >
                <Mail className="w-6 h-6 text-pearl group-hover:text-ocean transition-colors" />
              </motion.a>
            </motion.div>

            {/* Tech Stack Tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="flex flex-wrap gap-3 pt-6"
            >
              {['React', 'Next.js', 'TypeScript', 'Python', 'Django', 'Node.js', 'PostgreSQL', 'AWS'].map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.3 + (i * 0.1) }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="px-4 py-2 bg-midnight-light/50 border border-ocean/30 hover:border-ocean rounded-lg text-sm text-pearl/80 hover:text-ocean transition-all cursor-default backdrop-blur-sm"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-pearl/50"
        >
          <span className="text-sm">Scroll para explorar</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}