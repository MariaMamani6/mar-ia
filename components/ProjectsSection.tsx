'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Sistema de Gestión de Citas',
    company: 'Proyecto Académico',
    description: 'Aplicación web completa para gestionar citas en salón de belleza con sistema de roles y permisos (4 roles).',
    longDescription: 'Sistema full stack con autenticación, gestión de clientes, servicios, reservas en tiempo real y panel administrativo. Implementa 4 roles de usuario con permisos diferenciados.',
    tags: ['React', 'Python', 'FastAPI', 'TypeScript', 'Tailwind CSS', 'MySQL'],
    gradient: 'from-ocean to-mystic',
    icon: '💇‍♀️',
    link: null,
    github: 'https://github.com/MariaMamani6',
  },
  {
    id: 2,
    title: 'NutriApp',
    company: 'Proyecto Académico',
    description: 'App móvil nativa Android para seguimiento nutricional con funcionalidades CRUD y almacenamiento local.',
    longDescription: 'Aplicación Android desarrollada en Java con SQLite, implementando patrones MVVM y Material Design para una experiencia de usuario fluida.',
    tags: ['Java', 'Android', 'SQLite', 'Material Design', 'MVVM'],
    gradient: 'from-mystic to-coral',
    icon: '📱',
    link: null,
    github: 'https://github.com/MariaMamani6',
  },
  {
    id: 3,
    title: 'Clasificación con ML',
    company: 'Proyecto Personal',
    description: 'Modelo de clasificación de imágenes en el navegador utilizando Teachable Machine.',
    longDescription: 'Implementación de clasificación de imágenes client-side usando Teachable Machine y JavaScript vanilla para clasificación en tiempo real sin backend.',
    tags: ['JavaScript', 'Teachable Machine', 'ML', 'Computer Vision'],
    gradient: 'from-coral to-gold',
    icon: '🤖',
    link: null,
    github: 'https://github.com/MariaMamani6',
  },
  {
    id: 4,
    title: 'Data Mart para Minimarket',
    company: 'Proyecto Académico',
    description: 'Proceso ETL completo con PySpark, Cubo OLAP (SSAS) y Dashboards en Power BI.',
    longDescription: 'Pipeline ETL procesando 7 fuentes de datos (+300 transacciones). Diseño de Modelo Galaxia con 2 tablas de Hechos y 6 Dimensiones. Cubo OLAP con métricas calculadas y dashboards interactivos para análisis de ventas, inventario y rentabilidad.',
    tags: ['PySpark', 'SQL Server', 'SSAS', 'Power BI', 'ETL', 'OLAP'],
    gradient: 'from-gold to-mystic',
    icon: '📊',
    link: null,
    github: 'https://github.com/MariaMamani6',
  },
  {
    id: 5,
    title: 'Diseños UI/UX en Figma',
    company: 'Proyecto Personal',
    description: 'Diseños de interfaces de usuario y prototipos interactivos para diversos proyectos.',
    longDescription: 'Colección de diseños UI/UX incluyendo sistemas de notificaciones, dashboards y aplicaciones web con enfoque en experiencia de usuario.',
    tags: ['Figma', 'UI/UX', 'Prototyping', 'Design Systems'],
    gradient: 'from-mystic to-coral',
    icon: '🎨',
    link: 'https://www.figma.com/design/ifB0jaDCboP5BkQeHyagAL/Untitled?node-id=2-2&p=f&t=g8UO3VWctahXTT9o-0',
    github: null,
  },
  {
    id: 6,
    title: 'Portfolio Interactivo',
    company: 'Proyecto Personal',
    description: 'Portafolio web interactivo con diseño de cuento de hadas, animaciones y experiencia inmersiva.',
    longDescription: 'Sitio web personal desarrollado con Next.js, TypeScript y Framer Motion, con libro 3D animado, secciones interactivas y efectos visuales mágicos.',
    tags: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    gradient: 'from-coral to-ocean',
    icon: '✨',
    link: null,
    github: 'https://github.com/MariaMamani6',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 px-4 overflow-hidden">
      {/* Fondo con efecto */}
      <div className="absolute inset-0 bg-midnight-light/30" />
      
      {/* Partículas de fondo */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-ocean rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-mystic/20 border border-mystic/30 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-mystic" />
            <span className="text-mystic text-sm font-medium">Proyectos</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Creaciones Mágicas</span>
          </h2>
          <p className="text-pearl/70 text-lg max-w-2xl mx-auto">
            Cada proyecto es una historia de aprendizaje
          </p>
        </motion.div>

        {/* Grid de proyectos */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={item}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              {/* Glow effect en hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
              
              {/* Card */}
              <div className="relative h-full bg-midnight-light/80 backdrop-blur-sm border border-pearl/10 rounded-2xl p-6 transition-all duration-300 hover:border-ocean/50 overflow-hidden">
                {/* Brillo superior */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pearl/20 to-transparent" />
                
                {/* Icon y empresa */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{project.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-pearl group-hover:text-gradient transition-all">
                        {project.title}
                      </h3>
                      <p className="text-sm text-ocean font-medium">{project.company}</p>
                    </div>
                  </div>
                </div>

                {/* Descripción */}
                <p className="text-pearl/70 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-pearl/5 border border-pearl/10 rounded-full text-xs text-pearl/60 hover:text-ocean hover:border-ocean/30 transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-3 py-1 text-xs text-pearl/40">
                      +{project.tags.length - 4}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-auto pt-4 border-t border-pearl/5">
                  {project.link && (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-ocean/10 hover:bg-ocean/20 border border-ocean/30 hover:border-ocean rounded-lg text-sm text-ocean transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Ver Demo
                    </motion.a>
                  )}
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-pearl/5 hover:bg-pearl/10 border border-pearl/10 hover:border-pearl/30 rounded-lg text-sm text-pearl/70 hover:text-pearl transition-all"
                    >
                      <Github className="w-4 h-4" />
                      Código
                    </motion.a>
                  )}
                  {!project.link && !project.github && (
                    <div className="flex items-center gap-2 px-4 py-2 text-sm text-pearl/40">
                      <span className="w-2 h-2 bg-coral/50 rounded-full" />
                      Proyecto privado
                    </div>
                  )}
                </div>

                {/* Efecto de brillo en hover */}
                <motion.div
                  className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-r ${project.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA para ver más */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/MariaMamani6"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-pearl/5 hover:bg-pearl/10 border border-pearl/20 hover:border-ocean rounded-xl text-pearl hover:text-ocean transition-all"
          >
            <Github className="w-5 h-5" />
            Ver más en GitHub
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}