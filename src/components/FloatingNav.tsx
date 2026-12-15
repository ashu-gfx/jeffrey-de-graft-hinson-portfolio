import React from "react";
import { motion } from "motion/react";

interface FloatingNavProps {
  currentView: string;
  onViewChange: (view: string, slug?: string) => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: "projects", label: "Projects" },
    { id: "mystory", label: "My Story" },
    { id: "blog", label: "My Thoughts" },
  ];

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0, x: "-50%" }}
      animate={{ y: 0, opacity: 1, x: "-50%" }}
      transition={{ duration: 0.5, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className="fixed bottom-4 sm:bottom-6 left-1/2 z-50 flex items-center gap-1.5 rounded-full bg-brown-dark px-2.5 py-2 shadow-2xl border border-white/5 backdrop-blur-md"
    >
      {/* Brand Monogram Icon */}
      <button
        onClick={() => onViewChange("projects")}
        className="flex items-center justify-center w-9 h-9 rounded-full bg-[#ff6700]/10 border border-[#ff6700]/40 text-accent overflow-hidden shrink-0 transition-transform active:scale-[0.9] cursor-pointer"
        title="Go Home"
      >
        <svg viewBox="0 0 100 100" className="w-5 h-5 fill-none stroke-current" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 25 35 C 25 35, 45 15, 55 45 C 65 75, 45 85, 35 70 C 25 55, 65 35, 80 55" />
        </svg>
      </button>

      {/* Nav Link Indicators */}
      {navItems.map((item) => {
        const isActive =
          currentView === item.id ||
          (item.id === "projects" && currentView === "case-study") ||
          (item.id === "blog" && currentView === "blog-post");

        return (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className="relative rounded-full px-4 py-2 text-xs font-body font-semibold tracking-wide whitespace-nowrap transition-colors duration-300 active:scale-[0.97] cursor-pointer"
          >
            {/* Smooth transition pill indicator */}
            {isActive && (
              <motion.span
                layoutId="floating-nav-pill"
                className="absolute inset-0 rounded-full bg-[#fffbeb]/15 border border-white/10"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <span className={`relative z-10 ${isActive ? "text-cream" : "text-cream/60 hover:text-cream"}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </motion.nav>
  );
};
