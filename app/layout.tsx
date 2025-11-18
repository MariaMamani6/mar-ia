import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: "mar-ia | Full Stack Developer",
  description: "Portafolio mágico de Mar - De la psicología al código, construyendo experiencias que conectan",
  keywords: ["Full Stack", "React", "TypeScript", "Python", "Django", "AI", "ML"],
  icons: {
    icon: '/sit.png',
    shortcut: '/sit.png',
    apple: '/sit.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}