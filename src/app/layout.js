import { Space_Grotesk, Outfit } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Kaushik | Premium Futuristic Portfolio",
  description: "Portfolio of Kaushik: Python & Full Stack Developer, AI Enthusiast, and Creative Tech Innovator. Built with cutting-edge visual design and smooth interactions.",
  keywords: ["Kaushik", "Python Developer", "Full Stack Developer", "AI Enthusiast", "Software Portfolio", "Three.js Portfolio", "Framer Motion Portfolio"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${outfit.variable} scroll-smooth`}
    >
      <body className="bg-[#050505] text-white min-h-screen selection:bg-[#00E5FF] selection:text-[#050505] antialiased">
        {children}
      </body>
    </html>
  );
}
