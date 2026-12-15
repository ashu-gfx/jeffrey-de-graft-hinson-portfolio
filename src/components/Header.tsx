import React from "react";

interface HeaderProps {
  currentView: string;
  onViewChange: (view: string, slug?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onViewChange }) => {
  const navItems = [
    { id: "projects", label: "PROJECTS" },
    { id: "mystory", label: "MY STORY" },
    { id: "blog", label: "MY THOUGHTS" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-cream/80 backdrop-blur-md border-b border-ink/5">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10 py-5">
        {/* Brand Logo & Wordmark */}
        <button
          onClick={() => onViewChange("projects")}
          className="flex items-center gap-3 text-left focus:outline-none cursor-pointer group active:scale-[0.98] transition-transform"
        >
          {/* Stylized Handwritten JDH Logo */}
          <div className="w-10 h-10 rounded-full bg-[#2d0d01] flex items-center justify-center text-accent shadow-md border border-accent/10">
            <svg viewBox="0 0 100 100" className="w-6 h-6 fill-none stroke-current" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
              <path d="M 25 35 C 25 35, 45 15, 55 45 C 65 75, 45 85, 35 70 C 25 55, 65 35, 80 55" />
            </svg>
          </div>
          <div>
            <h1 className="font-display font-bold text-base leading-none text-ink tracking-tight flex items-center gap-1.5">
              JEFFREY DE-GRAFT HINSON
            </h1>
            <p className="font-mono text-[10px] text-brown-muted/70 tracking-widest mt-0.5 uppercase">
              Product Designer
            </p>
          </div>
        </button>

        {/* Global Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive =
              currentView === item.id ||
              (item.id === "projects" && currentView === "case-study") ||
              (item.id === "blog" && currentView === "blog-post");

            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`relative font-display text-xs font-semibold tracking-widest transition-colors duration-200 cursor-pointer focus:outline-none py-1
                  ${isActive ? "text-accent" : "text-ink hover:text-accent"}
                `}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile Navigation Trigger (handled dynamically via state in parent, fallback here) */}
        <div className="md:hidden flex items-center">
          <div className="flex gap-4">
            {navItems.map((item) => {
              const isActive =
                currentView === item.id ||
                (item.id === "projects" && currentView === "case-study") ||
                (item.id === "blog" && currentView === "blog-post");

              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`text-[10px] font-display font-medium tracking-widest focus:outline-none cursor-pointer
                    ${isActive ? "text-accent font-bold" : "text-brown-muted"}
                  `}
                >
                  {item.label.split(" ")[0]} {/* Shorten for mobile screen bounds */}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
