'use client';

import { motion } from 'framer-motion';
import { Code2, Database, Cloud, Wrench, BarChart3, Sparkles } from 'lucide-react';

const skillCategories = [
  {
    id: 1,
    title: 'Frontend',
    icon: Code2,
    gradient: 'from-ocean to-mystic',
    skills: ['React', 'Next.js', 'Angular', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'HTML/CSS'],
  },
  {
    id: 2,
    title: 'Backend',
    icon: Database,
    gradient: 'from-mystic to-coral',
    skills: ['Python (Django)', 'Node.js (Express)', 'Java (Spring Boot)', 'C# (.NET)', 'ASP.NET', 'REST APIs'],
  },
  {
    id: 3,
    title: 'Bases de Datos',
    icon: Database,
    gradient: 'from-coral to-gold',
    skills: ['MySQL', 'PostgreSQL', 'SQL Server', 'SQLite', 'SQL / T-SQL', 'Prisma'],
  },
  {
    id: 4,
    title: 'Cloud & DevOps',
    icon: Cloud,
    gradient: 'from-gold to-ocean',
    skills: ['AWS (EC2, S3, Aurora)', 'GCP', 'Git', 'GitHub', 'Docker'],
  },
  {
    id: 5,
    title: 'Herramientas',
    icon: Wrench,
    gradient: 'from-mystic to-ocean',
    skills: ['Figma', 'Postman', 'ClickUp', 'Bizagi', 'WordPress'],
  },
  {
    id: 6,
    title: 'Análisis de Datos',
    icon: BarChart3,
    gradient: 'from-ocean to-coral',
    skills: ['Power BI', 'Looker Studio', 'Excel', 'PySpark'],
  },
];

const additionalSkills = [
  { name: 'Odoo', category: 'ERP' },
  { name: 'Teachable Machine', category: 'AI/ML' },
  { name: 'TensorFlow.js', category: 'AI/ML' },
  { name: 'Scrum', category: 'Metodologías' },
  { name: 'RUP', category: 'Metodologías' },
  { name: 'Inglés (Intermedio)', category: 'Idiomas' },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 px-4 overflow-hidden">
      {/* Fondo */}
      <div className="absolute inset-0 bg-midnight" />

      {/* Partículas flotantes */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() > 0.5 ? '4px' : '2px',
              height: Math.random() > 0.5 ? '4px' : '2px',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: ['#14b8a6', '#a78bfa', '#fbbf24'][Math.floor(Math.random() * 3)],
            }}
            animate={{
              y: [0, -40, 0],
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
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-gold/20 border border-gold/30 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-gold" />
            <span className="text-gold text-sm font-medium">Habilidades</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Poderes</span> y Habilidades
          </h2>
          <p className="text-pearl/70 text-lg max-w-2xl mx-auto">
            Las herramientas mágicas que uso para crear experiencias increíbles
          </p>
        </motion.div>

        {/* Grid de categorías */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="group relative"
            >
              {/* Glow effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${category.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}
              />

              {/* Card */}
              <div className="relative h-full bg-midnight-light/80 backdrop-blur-sm border border-pearl/10 rounded-2xl p-6 hover:border-ocean/50 transition-all">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`p-3 bg-gradient-to-r ${category.gradient} rounded-xl`}
                  >
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-pearl group-hover:text-gradient transition-all">
                    {category.title}
                  </h3>
                </div>

                {/* Skills como badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                    >
                      <span className="px-3 py-2 bg-pearl/5 border border-pearl/10 hover:border-ocean rounded-lg text-sm text-pearl/80 hover:text-ocean transition-all cursor-default">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Habilidades adicionales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold text-pearl mb-6">
            Otras <span className="text-ocean">Herramientas</span> Mágicas
          </h3>
          
          <div className="flex flex-wrap justify-center gap-3">
            {additionalSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="group relative"
              >
                {/* Glow en hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-ocean to-mystic rounded-xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity" />
                
                {/* Badge */}
                <div className="relative px-4 py-2 bg-midnight-light border border-pearl/20 hover:border-ocean rounded-xl transition-all">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-sm text-pearl group-hover:text-ocean transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-xs text-pearl/40">{skill.category}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certificaciones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-pearl mb-6">
            <span className="text-gradient">Certificaciones</span> y Logros
          </h3>
          
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 bg-midnight-light/80 border border-pearl/10 rounded-xl hover:border-ocean/50 transition-all"
            >
              <div className="text-3xl mb-3">🏆</div>
              <h4 className="text-lg font-semibold text-pearl mb-2">
                Oracle Next Education
              </h4>
              <p className="text-sm text-pearl/60">
                Especialidad en Front-End
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="p-6 bg-midnight-light/80 border border-pearl/10 rounded-xl hover:border-ocean/50 transition-all"
            >
              <div className="text-3xl mb-3">📜</div>
              <h4 className="text-lg font-semibold text-pearl mb-2">
                Git y GitHub
              </h4>
              <p className="text-sm text-pearl/60">
                Repositorio, commit y versiones
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}