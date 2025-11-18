'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Sparkles } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: 'Full Stack Developer Trainee',
    company: 'Trigono Invest',
    period: '07/2025 - Actualidad',
    location: 'Lima, Perú',
    type: 'Tiempo Completo',
    description: 'Desarrollo de sistemas de reportes contables y comerciales con stack moderno.',
    highlights: [
      'Desarrollo frontend con React.js, TypeScript y Tailwind CSS',
      'Backend con Python y Django REST Framework',
      'Integración con Odoo para reportes contables',
      'Trabajo ágil con Scrum: ClickUp, dailys, sprints',
      'Diseño UX/UI en Figma y documentación técnica con Bizagi',
    ],
    tags: ['React', 'TypeScript', 'Python', 'Django', 'Odoo', 'PostgreSQL'],
    gradient: 'from-ocean to-mystic',
    icon: '💼',
    current: true,
  },
  {
    id: 2,
    role: 'Practicante Pre Profesional de TI',
    company: 'Mont Group',
    period: '03/2025 - 06/2025',
    location: 'Lima, Perú',
    type: 'Prácticas',
    description: 'Análisis funcional, testing y desarrollo en migración de sistema legacy.',
    highlights: [
      'Levantamiento de requerimientos con stakeholders',
      'Testing QA y documentación de casos de prueba',
      'Análisis de datos con MySQL (stored procedures)',
      'Desarrollo con C#, ASP.NET y Bootstrap',
      'Metodología ágil: Scrum',
    ],
    tags: ['C#', 'ASP.NET', 'MySQL', 'Bootstrap', 'Bizagi'],
    gradient: 'from-mystic to-coral',
    icon: '🔧',
    current: false,
  },
  {
    id: 3,
    role: 'Frontend Developer Trainee',
    company: 'TGH Technology Solution',
    period: '12/2024 - 02/2025',
    location: 'Remoto',
    type: '🤝 Voluntariado',
    description: 'Desarrollo de interfaces dinámicas e integración con APIs.',
    highlights: [
      'Interfaces responsivas con React y TypeScript',
      'Tablas interactivas con paginación y filtros',
      'Integración de APIs con Node.js y Express.js',
      'Testing con Postman y gestión de BD con Prisma',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'Express', 'MySQL'],
    gradient: 'from-coral to-gold',
    icon: '🎨',
    current: false,
  },
  {
    id: 4,
    role: 'Pasante Ingeniería de Sistemas',
    company: 'Simarra y Asociados',
    period: '08/2024 - 11/2024',
    location: 'Remoto',
    type: '🤝 Voluntariado',
    description: 'Optimización web y documentación de procesos internos.',
    highlights: [
      'Análisis y mejora del sitio web corporativo',
      'Optimización de procesos internos',
      'Documentación técnica',
      'Diseño en Figma',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Figma'],
    gradient: 'from-gold to-ocean',
    icon: '🌐',
    current: false,
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 px-4 overflow-hidden">
      {/* Fondo */}
      <div className="absolute inset-0 bg-gradient-to-b from-midnight via-midnight-light to-midnight" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-coral/20 border border-coral/30 rounded-full mb-6"
          >
            <Briefcase className="w-4 h-4 text-coral" />
            <span className="text-coral text-sm font-medium">Experiencia</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Las <span className="text-gradient">Aventuras</span> y Misiones
          </h2>
          <p className="text-pearl/70 text-lg max-w-2xl mx-auto">
            Mi viaje profesional, desde prácticas hasta proyectos reales
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Línea vertical */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-ocean to-transparent" />

          {/* Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Punto en la línea */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10"
                >
                  <div className="relative">
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className={`absolute inset-0 rounded-full bg-gradient-to-r ${exp.gradient} blur-lg`}
                    />
                    <div className="relative w-8 h-8 rounded-full bg-midnight border-4 border-ocean flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-ocean" />
                    </div>
                  </div>
                </motion.div>

                {/* Contenido */}
                <div
                  className={`w-full md:w-[calc(50%-4rem)] ml-20 md:ml-0 ${
                    index % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="group relative"
                  >
                    {/* Glow effect */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${exp.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
                    />

                    {/* Card */}
                    <div className="relative bg-midnight-light/80 backdrop-blur-sm border border-pearl/10 rounded-2xl p-6 hover:border-ocean/50 transition-all">
                      {/* Badge de "Actualidad" */}
                      {exp.current && (
                        <motion.div
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute -top-3 -right-3 px-3 py-1 bg-gradient-to-r from-ocean to-mystic rounded-full text-xs font-medium text-white shadow-lg"
                        >
                          <span className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                            Actualidad
                          </span>
                        </motion.div>
                      )}

                      {/* Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="text-4xl">{exp.icon}</div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-pearl group-hover:text-gradient transition-all mb-1">
                            {exp.role}
                          </h3>
                          <p className="text-ocean font-medium mb-2">{exp.company}</p>
                          <div className="flex flex-wrap gap-3 text-sm text-pearl/60">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {exp.period}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {exp.location}
                            </span>
                            <span className="px-2 py-0.5 bg-pearl/10 rounded-full text-xs">
                              {exp.type}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Descripción */}
                      <p className="text-pearl/70 text-sm mb-4">{exp.description}</p>

                      {/* Highlights */}
                      <ul className="space-y-2 mb-4">
                        {exp.highlights.map((highlight, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 + i * 0.05 }}
                            className="flex items-start gap-2 text-sm text-pearl/60"
                          >
                            <span className="text-ocean mt-1">▹</span>
                            <span>{highlight}</span>
                          </motion.li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-pearl/5 border border-pearl/10 rounded-full text-xs text-pearl/60 hover:text-ocean hover:border-ocean/30 transition-all"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decoración final */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-ocean via-mystic to-coral rounded-full blur-2xl opacity-30"
            />
            <div className="relative px-6 py-3 bg-midnight-light border border-ocean/30 rounded-full flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-ocean" />
              <span className="text-pearl/70 text-sm">Y la aventura continúa...</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}