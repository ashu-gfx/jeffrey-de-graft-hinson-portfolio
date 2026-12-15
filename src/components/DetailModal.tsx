import React from "react";
import { ThumbnailMockup } from "./ThumbnailMockup";
import { X, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

interface DetailModalProps {
  item: any; // Can be a SideQuest or an Initiative
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      {/* Dark blur overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#070200]/80 backdrop-blur-sm"
      />

      {/* Main dialog card container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#fffdfa] border border-white/5 shadow-2xl z-10 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Absolute floating close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 flex items-center justify-center w-8 h-8 rounded-full bg-white text-ink border border-ink/5 hover:bg-accent hover:text-white hover:border-accent active:scale-[0.9] transition-all cursor-pointer shadow-md"
        >
          <X size={16} strokeWidth={2.5} />
        </button>

        {/* Big Illustration frame using the vector mockup */}
        <div className="relative w-full aspect-[16/10] shrink-0 border-b border-ink/5">
          <ThumbnailMockup type={item.thumbnail} className="w-full h-full rounded-none" />
        </div>

        {/* Descriptive Text & Metrics Panel */}
        <div className="p-6 sm:p-8 space-y-6 text-left">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2 text-[10px] font-mono font-bold tracking-wider text-[#ff6700]">
              {item.tags.map((tag: string) => (
                <span key={tag}>[{tag}]</span>
              ))}
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              {item.title}
            </h2>
            <p className="font-body text-sm text-brown-muted/95 leading-relaxed">
              {item.overview}
            </p>
          </div>

          {/* Dynamic Impact Metres */}
          {item.impact && item.impact.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-mono font-bold tracking-widest text-brown-muted uppercase">
                Proven Impact Metric
              </h3>
              <div className="grid grid-cols-3 gap-4 bg-brown-dark/5 p-4 rounded-xl border border-ink/5 divide-x divide-brown-muted/20">
                {item.impact.map((metric: any) => (
                  <div key={metric.label} className="text-center first:pl-0 pl-4 flex flex-col justify-center">
                    <span className="font-display font-bold text-xl sm:text-2xl text-ink block">
                      {metric.value}
                    </span>
                    <span className="font-body text-[10px] sm:text-xs text-brown-muted/75 uppercase block mt-1 leading-tight">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action trigger button */}
          <a
            href={item.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/modal-btn relative flex items-center justify-center gap-1.5 w-full rounded-full border border-ink px-6 py-3.5 text-xs font-semibold uppercase text-ink overflow-hidden transition-all duration-300 active:scale-[0.97] cursor-pointer shadow-md shadow-ink/5
              before:absolute before:inset-0 before:rounded-full before:bg-brown-dark before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.25,0.1,0.25,1)] before:scale-x-0 before:origin-right hover:before:scale-x-100 hover:before:origin-left hover:text-cream hover:border-brown-dark
            "
          >
            <span className="relative z-10">Visit live web project</span>
            <span className="relative z-10 inline-flex transition-transform duration-300 -rotate-45 group-hover/modal-btn:rotate-0">
              <ArrowUpRight size={14} strokeWidth={2.5} />
            </span>
          </a>
        </div>
      </motion.div>
    </div>
  );
};
