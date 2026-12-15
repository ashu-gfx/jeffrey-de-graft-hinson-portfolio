import React from "react";
import { projects } from "../data";
import { ThumbnailMockup } from "./ThumbnailMockup";
import { ArrowLeft, ArrowRight, BookOpen, Layers, Briefcase, Calendar } from "lucide-react";
import { motion } from "motion/react";

interface CaseStudyDetailProps {
  slug: string;
  onBack: () => void;
  onNavigateCaseStudy: (slug: string) => void;
}

export const CaseStudyDetail: React.FC<CaseStudyDetailProps> = ({
  slug,
  onBack,
  onNavigateCaseStudy,
}) => {
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="text-large font-display text-ink">Project not found.</p>
        <button onClick={onBack} className="mt-4 text-accent hover:underline">
          Go back to projects
        </button>
      </div>
    );
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="mx-auto max-w-5xl px-6 lg:px-10 pb-20"
    >
      {/* Sticky Header Back Navigation */}
      <div className="sticky top-[var(--nav-height)] z-40 bg-cream/80 backdrop-blur-md -mx-6 lg:-mx-10 px-6 lg:px-10 py-5 flex items-center justify-between border-b border-ink/5 mb-10">
        <button
          onClick={onBack}
          className="group relative inline-flex items-center gap-1 pl-3 pr-4 py-2.5 rounded-full border border-ink/30 text-xs font-semibold uppercase text-ink overflow-hidden before:absolute before:inset-0 before:rounded-full before:bg-brown-dark before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.25,0.1,0.25,1)] before:scale-x-0 before:origin-right hover:before:scale-x-100 hover:before:origin-left hover:text-cream hover:border-brown-dark transition-colors duration-500 active:scale-[0.97] cursor-pointer"
        >
          <span className="relative z-10 inline-flex transition-transform duration-300 group-hover:-translate-x-0.5">
            <ArrowLeft size={12} strokeWidth={2.5} />
          </span>
          <span className="relative z-10">Back to projects</span>
        </button>
        <div className="font-mono text-[10px] text-brown-muted/70 tracking-widest uppercase">
          Case Study
        </div>
      </div>

      {/* Hero Header Meta columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16 mb-12">
        <div className="lg:col-span-2 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-[#ff6700] uppercase block">
            {project.company}
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
            {project.title}
          </h1>
          <p className="font-body text-base sm:text-lg text-brown-muted/90 leading-relaxed pt-2">
            {project.overview}
          </p>
        </div>

        {/* Roles, deliverables, metadata rail */}
        <div className="w-full shrink-0 flex flex-col gap-6 bg-brown-dark/5 p-6 rounded-2xl border border-ink/5">
          <div className="flex gap-3 items-start">
            <Briefcase size={16} className="text-accent mt-0.5 shrink-0" />
            <div>
              <span className="text-[10px] font-mono font-bold tracking-wider text-brown-muted uppercase block">
                My Role
              </span>
              <span className="font-body text-sm font-semibold text-ink">
                {project.role}
              </span>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <Layers size={16} className="text-accent mt-0.5 shrink-0" />
            <div>
              <span className="text-[10px] font-mono font-bold tracking-wider text-brown-muted uppercase block">
                Deliverables
              </span>
              <span className="font-body text-sm font-semibold text-ink">
                {project.deliverables.join(", ")}
              </span>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <Calendar size={16} className="text-accent mt-0.5 shrink-0" />
            <div>
              <span className="text-[10px] font-mono font-bold tracking-wider text-brown-muted uppercase block">
                Project Year
              </span>
              <span className="font-body text-sm font-semibold text-ink">
                2026
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Massive Project Mockup Preview */}
      <div className="relative aspect-[2/1] rounded-2xl overflow-hidden shadow-xl border border-ink/5 mb-16">
        <ThumbnailMockup type={project.thumbnail} className="w-full h-full" />
      </div>

      {/* Editorial Content Chapters of the case study */}
      <div className="max-w-3xl mx-auto space-y-16">
        {project.sections.map((sec, idx) => (
          <div key={idx} className="space-y-4">
            <h2 className="font-display font-semibold text-2xl text-ink">
              {sec.title}
            </h2>
            <p className="font-body text-base text-brown-muted/90 leading-relaxed">
              {sec.content}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Cycling Navigation trigger */}
      <div className="mt-20 border-t border-brown-muted/15 pt-8 flex items-center justify-between">
        {prevProject ? (
          <button
            onClick={() => onNavigateCaseStudy(prevProject.slug)}
            className="group flex items-center gap-3 rounded-xl px-5 py-3 text-left focus:outline-none hover:bg-brown-dark hover:text-cream transition-all duration-300 active:scale-[0.97] cursor-pointer"
          >
            <ArrowLeft size={16} strokeWidth={2.5} className="transition-transform duration-300 group-hover:-translate-x-1 shrink-0" />
            <div>
              <span className="text-[10px] font-mono font-bold tracking-wider text-brown-muted group-hover:text-cream/70 uppercase block transition-colors duration-300">
                Previous Project
              </span>
              <span className="text-sm font-bold font-display leading-tight block">
                {prevProject.title}
              </span>
            </div>
          </button>
        ) : (
          <div />
        )}

        {nextProject ? (
          <button
            onClick={() => onNavigateCaseStudy(nextProject.slug)}
            className="group flex items-center gap-3 rounded-xl px-5 py-3 text-right focus:outline-none hover:bg-brown-dark hover:text-cream transition-all duration-300 active:scale-[0.97] cursor-pointer"
          >
            <div>
              <span className="text-[10px] font-mono font-bold tracking-wider text-brown-muted group-hover:text-cream/70 uppercase block transition-colors duration-300">
                Next Project
              </span>
              <span className="text-sm font-bold font-display leading-tight block">
                {nextProject.title}
              </span>
            </div>
            <ArrowRight size={16} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
          </button>
        ) : (
          <div />
        )}
      </div>
    </motion.div>
  );
};
