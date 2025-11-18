'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function MagicBook({ onBookOpen }: { onBookOpen: () => void }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleClick = () => {
    setIsOpening(true);
    setTimeout(() => {
      onBookOpen();
    }, 2000);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-magic flex items-center justify-center">
      {/* Estrellas de fondo */}
      <div className="absolute inset-0">
        {[...Array(150)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-pearl"
            style={{
              width: Math.random() > 0.5 ? '2px' : '1px',
              height: Math.random() > 0.5 ? '2px' : '1px',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.8, 0.1],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Contenedor del libro */}
      <AnimatePresence>
        {!isOpening && (
          <motion.div
            className="relative z-10 flex flex-col items-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 4, opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          >
            {/* Glow effect más intenso */}
            <motion.div
              className="absolute -inset-20 bg-gradient-to-r from-ocean via-mystic to-gold rounded-full blur-3xl opacity-20"
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            {/* Libro abierto estilo ilustración */}
            <motion.div
              className="relative cursor-pointer"
              onClick={handleClick}
              whileHover={{ scale: 1.02 }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                y: {
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
            >
              {/* Sombra del libro */}
              <motion.div
                className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[500px] h-12 bg-black/30 rounded-full blur-2xl"
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
              />

              {/* Libro abierto con grosor de páginas */}
              <div className="relative w-[600px] h-[400px] flex" style={{ perspective: '1200px' }}>
                {/* Stack de páginas izquierdas (grosor) */}
                <div className="absolute left-0 top-0 w-1/2 h-full" style={{ transformStyle: 'preserve-3d' }}>
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={`left-page-${i}`}
                      className="absolute inset-0 bg-gradient-to-br from-cream via-amber-100 to-amber-200 rounded-l-3xl border-r border-amber-900/10"
                      style={{
                        transform: `rotateY(${5 + i * 0.3}deg) translateZ(-${i * 2}px)`,
                        transformOrigin: 'right center',
                        opacity: 1 - (i * 0.05),
                        boxShadow: i === 0 ? '-10px 20px 60px rgba(0,0,0,0.3)' : 'none',
                      }}
                    />
                  ))}
                </div>

                {/* Página izquierda principal (la que se ve) */}
                <motion.div
                  className="relative w-1/2 h-full bg-gradient-to-br from-amber-50 via-amber-100 to-amber-200 rounded-l-3xl shadow-2xl border-r-4 border-amber-900/20"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: 'rotateY(5deg)',
                    transformOrigin: 'right center',
                    zIndex: 10,
                  }}
                  animate={{
                    boxShadow: [
                      '-10px 20px 60px rgba(0,0,0,0.3)',
                      '-15px 25px 70px rgba(0,0,0,0.4)',
                      '-10px 20px 60px rgba(0,0,0,0.3)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {/* Textura de papel */}
                  <div className="absolute inset-0 opacity-5 rounded-l-3xl overflow-hidden">
                    <div className="w-full h-full" style={{
                      backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(139, 69, 19, 0.1) 35px, rgba(139, 69, 19, 0.1) 36px)`
                    }} />
                  </div>

                  {/* Curvatura interna de la página */}
                  <div className="absolute right-0 inset-y-0 w-12 bg-gradient-to-r from-transparent via-amber-900/5 to-amber-900/10 pointer-events-none" />

                  {/* Contenido de la página izquierda */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                    {/* Título decorativo */}
                    <motion.div
                      className="text-center mb-4"
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      <div className="text-4xl font-bold text-amber-900 mb-2" style={{ fontFamily: 'serif' }}>
                        Érase
                      </div>
                      <div className="text-3xl font-bold text-amber-900" style={{ fontFamily: 'serif' }}>
                        una vez...
                      </div>
                    </motion.div>

                    {/* Decoración */}
                    <div className="w-32 h-px bg-gold/50 my-4" />
                    
                    <p className="text-amber-800/70 text-sm text-center leading-relaxed" style={{ fontFamily: 'serif' }}>
                      Una historia de código,
                      <br />
                      magia y transformación
                    </p>
                  </div>

                  {/* Borde decorativo */}
                  <div className="absolute inset-4 border border-amber-900/10 rounded-l-2xl pointer-events-none" />
                </motion.div>

                {/* Stack de páginas derechas (grosor) */}
                <div className="absolute right-0 top-0 w-1/2 h-full" style={{ transformStyle: 'preserve-3d' }}>
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={`right-page-${i}`}
                      className="absolute inset-0 bg-gradient-to-bl from-cream via-amber-100 to-amber-200 rounded-r-3xl border-l border-amber-900/10"
                      style={{
                        transform: `rotateY(-${5 + i * 0.3}deg) translateZ(-${i * 2}px)`,
                        transformOrigin: 'left center',
                        opacity: 1 - (i * 0.05),
                        boxShadow: i === 0 ? '10px 20px 60px rgba(0,0,0,0.3)' : 'none',
                      }}
                    />
                  ))}
                </div>

                {/* Página derecha principal */}
                <motion.div
                  className="relative w-1/2 h-full bg-gradient-to-bl from-amber-50 via-amber-100 to-amber-200 rounded-r-3xl shadow-2xl border-l-4 border-amber-900/20"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: 'rotateY(-5deg)',
                    transformOrigin: 'left center',
                    zIndex: 10,
                  }}
                  animate={{
                    boxShadow: [
                      '10px 20px 60px rgba(0,0,0,0.3)',
                      '15px 25px 70px rgba(0,0,0,0.4)',
                      '10px 20px 60px rgba(0,0,0,0.3)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {/* Textura de papel */}
                  <div className="absolute inset-0 opacity-5 rounded-r-3xl overflow-hidden">
                    <div className="w-full h-full" style={{
                      backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(139, 69, 19, 0.1) 35px, rgba(139, 69, 19, 0.1) 36px)`
                    }} />
                  </div>

                  {/* Curvatura interna de la página */}
                  <div className="absolute left-0 inset-y-0 w-12 bg-gradient-to-l from-transparent via-amber-900/5 to-amber-900/10 pointer-events-none" />

                  {/* Avatar flotante - COMPLETO sin círculo */}
                  <motion.div
                    className="absolute -top-16 left-1/2 -translate-x-1/2 z-20"
                    animate={{ 
                      y: [0, -15, 0],
                      rotate: [0, 5, 0, -5, 0],
                    }}
                    transition={{ 
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    {/* Glow holográfico detrás */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-ocean via-mystic to-coral blur-3xl opacity-40"
                      animate={{
                        scale: [1, 1.4, 1],
                        rotate: [0, 360],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                      }}
                    />
                    
                    {/* Avatar COMPLETO */}
                    <div className="relative w-48 h-48">
                      <img
                        src="/sit.png"
                        alt="Mar"
                        className="w-full h-full object-contain drop-shadow-2xl"
                        style={{
                          filter: 'drop-shadow(0 0 20px rgba(20, 184, 166, 0.6))',
                        }}
                      />
                      
                      {/* Efecto de escaneo holográfico */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-b from-transparent via-ocean/20 to-transparent pointer-events-none"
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
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: ['#14b8a6', '#a78bfa', '#fbbf24', '#fb7185'][i % 4],
                          left: '50%',
                          top: '50%',
                        }}
                        animate={{
                          x: [
                            Math.cos((i * 45 * Math.PI) / 180) * 100,
                            Math.cos(((i * 45 + 180) * Math.PI) / 180) * 100,
                            Math.cos((i * 45 * Math.PI) / 180) * 100,
                          ],
                          y: [
                            Math.sin((i * 45 * Math.PI) / 180) * 100,
                            Math.sin(((i * 45 + 180) * Math.PI) / 180) * 100,
                            Math.sin((i * 45 * Math.PI) / 180) * 100,
                          ],
                          scale: [0.5, 1.5, 0.5],
                          opacity: [0.2, 1, 0.2],
                        }}
                        transition={{
                          duration: 5,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </motion.div>

                  {/* Título en la página derecha */}
                  <div className="absolute bottom-8 left-0 right-0 text-center px-8">
                    <motion.h1 
                      className="text-5xl font-bold text-gold mb-3 tracking-wider"
                      style={{ 
                        fontFamily: 'serif',
                        textShadow: '0 0 20px rgba(251, 191, 36, 0.5)',
                      }}
                      animate={{
                        textShadow: [
                          '0 0 20px rgba(251, 191, 36, 0.5)',
                          '0 0 30px rgba(251, 191, 36, 0.8)',
                          '0 0 20px rgba(251, 191, 36, 0.5)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      mar-ia
                    </motion.h1>
                    
                    <div className="w-40 h-px bg-gold/50 mx-auto mb-3" />
                    
                    <p className="text-amber-800/80 text-sm" style={{ fontFamily: 'serif' }}>
                      Un cuento de código y magia
                    </p>
                  </div>

                  {/* Borde decorativo */}
                  <div className="absolute inset-4 border border-amber-900/10 rounded-r-2xl pointer-events-none" />
                </motion.div>

                {/* Lomo del libro (centro) con bordes de páginas */}
                <div className="absolute left-1/2 top-0 bottom-0 w-8 -translate-x-1/2 z-20" style={{ transformStyle: 'preserve-3d' }}>
                  {/* Lomo principal */}
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 shadow-2xl" style={{
                    boxShadow: 'inset 0 0 30px rgba(0,0,0,0.6), 0 0 40px rgba(0,0,0,0.4)',
                  }}>
                    {/* Detalles del lomo */}
                    <div className="absolute inset-y-0 left-1 w-px bg-gold/30" />
                    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gold/50" />
                    <div className="absolute inset-y-0 right-1 w-px bg-gold/30" />
                  </div>

                  {/* Bordes de páginas visibles (izquierda) */}
                  <div className="absolute -left-3 top-4 bottom-4 w-3">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={`page-edge-left-${i}`}
                        className="absolute left-0 right-0 h-px bg-amber-200"
                        style={{
                          top: `${(i / 20) * 100}%`,
                          boxShadow: '1px 0 2px rgba(0,0,0,0.2)',
                        }}
                      />
                    ))}
                  </div>

                  {/* Bordes de páginas visibles (derecha) */}
                  <div className="absolute -right-3 top-4 bottom-4 w-3">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={`page-edge-right-${i}`}
                        className="absolute left-0 right-0 h-px bg-amber-200"
                        style={{
                          top: `${(i / 20) * 100}%`,
                          boxShadow: '-1px 0 2px rgba(0,0,0,0.2)',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Emojis mágicos flotantes */}
              <motion.div
                className="absolute -top-20 -right-16 text-5xl"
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
                className="absolute -bottom-16 -left-16 text-4xl"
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
              <motion.div
                className="absolute top-1/3 -left-20 text-3xl"
                animate={{
                  x: [0, 15, 0],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
              >
                💫
              </motion.div>
            </motion.div>

            {/* Mensaje CENTRADO */}
            <motion.div
              className="mt-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <motion.div
                className="relative"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Glow detrás del botón */}
                <div className="absolute inset-0 bg-ocean/30 blur-xl rounded-full" />
                
                {/* Botón */}
                <div className="relative bg-midnight/90 backdrop-blur-md px-8 py-4 rounded-full border-2 border-ocean/50 shadow-2xl flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-ocean animate-pulse" />
                  <p className="text-pearl text-lg font-medium whitespace-nowrap">
                    Haz click en el libro para comenzar
                  </p>
                  <Sparkles className="w-5 h-5 text-ocean animate-pulse" />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Partículas flotantes sutiles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: [
                'rgba(20, 184, 166, 0.6)',
                'rgba(167, 139, 250, 0.6)',
                'rgba(251, 191, 36, 0.6)',
              ][Math.floor(Math.random() * 3)],
            }}
            animate={{
              y: [0, -100],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Animación de apertura */}
      {isOpening && (
        <motion.div
          className="absolute inset-0 bg-midnight z-20 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3 }}
            className="text-ocean text-2xl flex items-center gap-3"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-8 h-8" />
            </motion.div>
            Abriendo el cuento mágico...
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}