'use client';

import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, MessageCircle, Heart, Sparkles, ArrowRight } from 'lucide-react';

const contactMethods = [
  {
    id: 1,
    name: 'Email',
    icon: Mail,
    value: 'mamani.herrera6@gmail.com',
    href: 'mailto:mamani.herrera6@gmail.com',
    description: 'Envíame un correo',
    gradient: 'from-ocean to-mystic',
    color: 'text-ocean',
  },
  {
    id: 2,
    name: 'GitHub',
    icon: Github,
    value: '@MariaMamani6',
    href: 'https://github.com/MariaMamani6',
    description: 'Explora mi código',
    gradient: 'from-pearl to-ocean',
    color: 'text-pearl',
  },
  {
    id: 3,
    name: 'LinkedIn',
    icon: Linkedin,
    value: 'Maria Elena Mamani',
    href: 'https://www.linkedin.com/in/maria-elena-mamani-herrera/',
    description: 'Conectemos profesionalmente',
    gradient: 'from-mystic to-coral',
    color: 'text-mystic',
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-20 px-4 overflow-hidden">
      {/* Fondo con gradiente */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-light via-midnight to-midnight-light" />

      {/* Estrellas animadas */}
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-pearl"
            style={{
              width: Math.random() > 0.7 ? '2px' : '1px',
              height: Math.random() > 0.7 ? '2px' : '1px',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 1, 0.1],
              scale: [0.8, 1.5, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Orbes flotantes grandes */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-20 left-10 w-96 h-96 bg-ocean/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-20 right-10 w-96 h-96 bg-mystic/20 rounded-full blur-3xl"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header con avatar */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Avatar lado izquierdo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-end order-2 lg:order-1"
          >
            <div className="relative">
              {/* Glow detrás */}
              <motion.div
                className="absolute -inset-8 bg-gradient-to-r from-ocean via-mystic to-coral rounded-full blur-3xl opacity-30"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                }}
              />
              
              {/* Avatar */}
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 5, 0, -5, 0],
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative w-64 h-64 lg:w-80 lg:h-80"
              >
                <img
                  src="/trama.png"
                  alt="Mar"
                  className="w-full h-full object-contain drop-shadow-2xl"
                  style={{
                    filter: 'drop-shadow(0 0 30px rgba(20, 184, 166, 0.6))',
                  }}
                />
                
                {/* Efecto de escaneo */}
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
              </motion.div>

              {/* Emojis flotantes */}
              <motion.div
                className="absolute -top-6 -right-6 text-3xl"
                animate={{
                  rotate: 360,
                  y: [0, -10, 0],
                }}
                transition={{
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  y: { duration: 2, repeat: Infinity },
                }}
              >
                ✨
              </motion.div>
              <motion.div
                className="absolute -bottom-6 -left-6 text-3xl"
                animate={{
                  rotate: -360,
                  y: [0, 10, 0],
                }}
                transition={{
                  rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                  y: { duration: 2.5, repeat: Infinity },
                }}
              >
                ✨
              </motion.div>
            </div>
          </motion.div>

          {/* Texto lado derecho */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-coral/20 border border-coral/30 rounded-full mb-6"
            >
              <MessageCircle className="w-4 h-4 text-coral" />
              <span className="text-coral text-sm font-medium">Contacto</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Conectemos y Escribamos <span className="text-gradient">Nuevas Historias</span>
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-pearl/70 text-lg"
            >
              ¿Tienes un proyecto en mente? ¿Quieres colaborar? 
              <br />
              ¡Me encantaría saber de ti!
            </motion.p>
          </motion.div>
        </div>

        {/* Métodos de contacto */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.id}
              href={method.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              {/* Glow effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${method.gradient} rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`}
              />

              {/* Card */}
              <div className="relative h-full bg-midnight-light/80 backdrop-blur-sm border border-pearl/10 rounded-2xl p-6 hover:border-ocean/50 transition-all">
                {/* Icon */}
                <div className={`w-14 h-14 bg-gradient-to-r ${method.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <method.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-pearl mb-2 group-hover:text-gradient transition-all">
                  {method.name}
                </h3>
                <p className="text-sm text-pearl/60 mb-3">{method.description}</p>
                <p className={`text-sm font-mono ${method.color} break-all`}>
                  {method.value}
                </p>

                {/* Arrow */}
                <motion.div
                  className="absolute bottom-6 right-6 text-ocean opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* CTA Principal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.a
            href="mailto:mamani.herrera6@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-ocean to-mystic rounded-xl font-medium text-lg text-white shadow-2xl hover:shadow-ocean/50 transition-all overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-mystic to-coral opacity-0 group-hover:opacity-100 transition-opacity" />
            <Mail className="w-6 h-6 relative z-10" />
            <span className="relative z-10">Envíame un Mensaje</span>
            <Sparkles className="w-5 h-5 relative z-10 group-hover:rotate-12 transition-transform" />
          </motion.a>
        </motion.div>

        
      </div>
    </section>
  );
}