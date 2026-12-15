import React from "react";
import { ThumbnailMockup } from "./ThumbnailMockup";
import { ArrowRight, List, LayoutGrid, Monitor } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Assuming these match your project data structure
interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  tags: string[];
}

interface ProjectsSectionProps {
  view: string;
  projectsViewMode: "list" | "grid" | "presentation";
  setProjectsViewMode: (mode: "list" | "grid" | "presentation") => void;
  projectsData: ProjectItem[];
  triggerModal: (type: "project", project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  view,
  projectsViewMode,
  setProjectsViewMode,
  projectsData,
  triggerModal,
}) => {
  return (
    <section id="projects" className="mx-auto max-w-[1200px] px-6 lg:px-10 py-16 border-t border-brown-muted/10" aria-labelledby="projects-heading">
      {/* Sticky Section Header */}
      <div className="sticky top-[74px] z-40 bg-cream/90 backdrop-blur-md -mx-6 lg:-mx-10 px-6 lg:px-10 py-5 flex items-center justify-between border-b border-brown-muted/10 transition-all select-none">
        <div className="flex items-baseline gap-2.5 sm:gap-4 select-none">
          <span className="text-sm font-display text-accent font-bold" aria-hidden="true">01</span>
          <h2 id="projects-heading" className="text-2xl sm:text-2xl font-display tracking-widest text-ink uppercase text-3xl font-black">
            Projects
          </h2>
        </div>

        {/* View Mode Toggle Controls */}
        <div 
          className="flex items-center gap-1 bg-brown-dark/5 p-1 rounded-full border border-brown-muted/15 shadow-2xs"
          role="tablist"
          aria-label="Project view modes"
        >
          {[
            { mode: "list", icon: List, label: "List view" },
            { mode: "grid", icon: LayoutGrid, label: "Grid view" },
            { mode: "presentation", icon: Monitor, label: "Presentation" },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = projectsViewMode === item.mode;
            return (
              <button
                key={item.mode}
                role="tab"
                aria-selected={isActive}
                aria-label={item.label}
                onClick={() => setProjectsViewMode(item.mode as any)}
                className="relative p-1.5 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-all group"
                title={item.label}
              >
                {isActive && (
                  <motion.span
                    layoutId="view-mode-indicator"
                    className="absolute inset-0 rounded-full bg-brown-dark"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
                <Icon
                  size={14}
                  strokeWidth={2.5}
                  className={`relative z-10 transition-colors duration-300 ${
                    isActive ? "text-cream" : "text-brown-muted hover:text-ink"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid, List, and Presentation Feed container */}
      <div className="mt-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">
          
          {/* Left: Section Sub-Header (Only visible for 'list' view mode on desktop for layout rhythm) */}
          <div
            className={`hidden lg:block shrink-0 self-start transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              projectsViewMode === "list" ? "w-[30%] opacity-100" : "w-0 opacity-0 pointer-events-none select-none"
            }`}
          >
            <div className="sticky top-[160px] pl-6 border-l-2 border-accent">
              <h3 className="text-xs font-display font-bold text-brown-muted tracking-[0.1em] uppercase">
                Featured Case Studies
              </h3>
              <p className="text-[11px] font-display text-brown-muted/60 mt-2 uppercase tracking-wider">
                Full Systems Audits &amp; UI Redesigns
              </p>
            </div>
          </div>

          {/* Right: Actual List of Projects */}
          <div className="flex-1 min-w-0">
            {view === "projects" && (
              <AnimatePresence mode="popLayout" initial={false}>
                
                {/* 1. LIST VIEW */}
                {projectsViewMode === "list" && (
                  <motion.div
                    key="list-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="flex flex-col divide-y divide-brown-muted/15"
                  >
                    {projectsData.map((project) => (
                      <button
                        key={project.slug}
                        onClick={() => triggerModal('project', project)}
                        className="group flex flex-col md:flex-row gap-6 md:gap-10 py-10 text-left focus:outline-none focus-visible:bg-brown-dark/5 rounded-xl transition-all active:scale-[0.995] first:pt-0"
                      >
                        {/* Left Block Image Mockup */}
                        <div className="w-full md:w-[280px] h-[185px] shrink-0 rounded-xl overflow-hidden shadow-xs border border-brown-muted/15 relative transition-all duration-500 bg-cream-light">
                          <ThumbnailMockup type={project.slug} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.3,1)]" />
                        </div>

                        {/* Right Block Detail */}
                        <div className="flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-3">
                            <div className="flex flex-wrap gap-2 text-[10px] font-display font-bold tracking-wider text-brown-muted">
                              {project.tags.map((tag) => (
                                <span key={tag}>[{tag}]</span>
                              ))}
                            </div>
                            <h3 className="font-display font-bold text-lg sm:text-xl text-ink group-hover:text-accent transition-colors duration-300">
                              {project.title}
                            </h3>
                            <p className="font-body text-[13px] text-brown-muted/80 leading-relaxed max-w-prose">
                              {project.description}
                            </p>
                          </div>

                          {/* View case study trigger */}
                          <div className="inline-flex items-center gap-2 self-start rounded-full border border-ink/30 px-5 py-2 text-xs font-semibold uppercase text-ink relative overflow-hidden before:absolute before:inset-0 before:rounded-full before:bg-brown-dark before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.25,0.1,0.25,1)] before:scale-x-0 before:origin-right group-hover:before:scale-x-100 group-hover:before:origin-left group-hover:text-cream group-hover:border-brown-dark transition-colors duration-500">
                            <span className="relative z-10">View project</span>
                            <span className="relative z-10 inline-flex transition-transform duration-300 group-hover:translate-x-1">
                              <ArrowRight size={12} strokeWidth={2.5} />
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}

                {/* 2. GRID VIEW */}
                {projectsViewMode === "grid" && (
                  <motion.div
                    key="grid-view"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.35 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-8"
                  >
                    {projectsData.map((project) => (
                      <button
                        key={project.slug}
                        onClick={() => triggerModal('project', project)}
                        className="group flex flex-col gap-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl p-2 -m-2 transition-all active:scale-[0.995]"
                      >
                        {/* Grid Thumbnail */}
                        <div className="w-full aspect-[16/10] rounded-xl overflow-hidden shadow-xs border border-brown-muted/15 relative transition-all duration-500 bg-cream-light">
                          <ThumbnailMockup type={project.slug} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.3,1)]" />
                        </div>

                        {/* Grid Metadata */}
                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-2 text-xs font-display font-bold tracking-wider text-brown-muted/70">
                            {project.tags.map((tag) => (
                              <span key={tag}>[{tag}]</span>
                            ))}
                          </div>
                          <h3 className="font-display font-semibold text-lg text-ink group-hover:text-accent transition-colors duration-300">
                            {project.title}
                          </h3>
                          <p className="font-body text-sm text-brown-muted/70 leading-relaxed line-clamp-2">
                            {project.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}

                {/* 3. PRESENTATION VIEW */}
                {projectsViewMode === "presentation" && (
                  <motion.div
                    key="presentation-view"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.4 }}
                    className="grid grid-cols-1 gap-8"
                  >
                    {projectsData.map((project) => (
                      <button
                        key={project.slug}
                        onClick={() => triggerModal('project', project)}
                        className="group relative aspect-[14/10] md:aspect-[2/1] w-full rounded-2xl overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent shadow-sm active:scale-[0.995] transition-transform duration-500 border border-brown-muted/15 bg-cream-light"
                      >
                        {/* Image underlay */}
                        <ThumbnailMockup type={project.slug} className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />

                        {/* Text slide-up content card overlay */}
                        <div className="absolute inset-x-4 bottom-4 md:translate-y-[calc(100%+1.5rem)] group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.33,1,0.68,1)] z-10">
                          <div className="bg-ink/95 rounded-xl p-4 border border-white/5 backdrop-blur-xs shadow-xl">
                            <div className="space-y-2 text-left">
                              <div className="flex flex-wrap gap-2 text-[9px] font-display font-bold tracking-wider text-cream/60">
                                {project.tags.map((tag) => (
                                  <span key={tag}>[{tag}]</span>
                                ))}
                              </div>
                              <h3 className="font-display font-bold text-sm sm:text-base text-cream line-clamp-2">
                                {project.title}
                              </h3>
                              <p className="font-body text-xs text-cream/70 leading-relaxed max-w-2xl line-clamp-2">
                                {project.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};