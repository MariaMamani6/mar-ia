'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import ContactSection from '@/components/ContactSection';

// Cargar el libro 3D solo en el cliente
const MagicBook = dynamic(() => import('@/components/MagicBook'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-magic">
      <div className="text-pearl text-2xl animate-pulse">
        Cargando la magia... ✨
      </div>
    </div>
  ),
});

export default function Home() {
  const [showContent, setShowContent] = useState(false);

  return (
    <main className="relative">
      {/* Pantalla inicial: Libro 3D */}
      {!showContent && (
        <div className="fixed inset-0 z-50">
          <MagicBook onBookOpen={() => setShowContent(true)} />
        </div>
      )}

      {/* Contenido principal después de abrir el libro */}
      {showContent && (
        <div className="animate-fadeIn">
          <HeroSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <ContactSection />
        </div>
      )}
    </main>
  );
}