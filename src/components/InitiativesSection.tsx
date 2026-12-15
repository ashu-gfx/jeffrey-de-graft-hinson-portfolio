import React from "react";
import { initiatives } from "../data";
import { ThumbnailMockup } from "./ThumbnailMockup";
import { ArrowRight } from "lucide-react";

interface InitiativesSectionProps {
  onSelectInitiative: (initiative: any) => void;
}

export const InitiativesSection: React.FC<InitiativesSectionProps> = ({ onSelectInitiative }) => {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-16">
      {/* Sticky Section Header */}
      <div className="sticky top-[var(--nav-height)] z-40 bg-cream/80 backdrop-blur-md -mx-6 lg:-mx-10 px-6 lg:px-10 py-5 flex items-center justify-between border-b border-ink/5">
        <div className="flex items-baseline gap-4 sm:gap-6">
          <span className="text-xl sm:text-2xl font-mono text-brown-muted font-bold">03</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink tracking-tight">Initiatives</h2>
        </div>
      </div>

      <div className="mt-12 flex flex-col lg:flex-row gap-8 lg:gap-14">
        {/* Left Sidebar */}
        <div className="hidden lg:block shrink-0 w-[30%]">
          <div className="sticky top-[calc(var(--nav-height)+100px)] pl-10 border-l border-accent/20">
            <h3 className="text-xl font-display font-medium text-brown-muted leading-tight text-balance">
              Community Contribution
            </h3>
            <p className="text-xs font-mono text-brown-muted/60 mt-2 uppercase tracking-wider">
              Mentorship, Design Conferences &amp; Ecosystem Building
            </p>
          </div>
        </div>

        {/* Right Content Lists */}
        <div className="flex-1 flex flex-col divide-y divide-brown-muted/15">
          {initiatives.map((item) => (
            <div
              key={item.slug}
              onClick={() => onSelectInitiative(item)}
              className="group flex flex-col md:flex-row gap-6 md:gap-10 py-10 cursor-pointer text-left focus:outline-none transition-transform active:scale-[0.99]"
            >
              {/* Image Frame */}
              <div className="w-full md:w-[280px] h-[175px] shrink-0 rounded-xl overflow-hidden shadow-md group-hover:shadow-lg border border-ink/5 relative transition-all duration-500">
                <ThumbnailMockup type={item.thumbnail} className="group-hover:scale-[1.03] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.3,1)]" />
              </div>

              {/* Text Detail */}
              <div className="flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2 text-[10px] font-mono font-bold tracking-wider text-brown-muted">
                    {item.tags.map((tag) => (
                      <span key={tag}>[{tag}]</span>
                    ))}
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-ink group-hover:text-accent transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-brown-muted/80 leading-relaxed max-w-prose">
                    {item.description}
                  </p>
                </div>

                {/* Learn more link */}
                <div className="inline-flex items-center gap-2 self-start rounded-full border border-ink/30 px-5 py-2 text-xs font-semibold uppercase text-ink relative overflow-hidden before:absolute before:inset-0 before:rounded-full before:bg-brown-dark before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.25,0.1,0.25,1)] before:scale-x-0 before:origin-right group-hover:before:scale-x-100 group-hover:before:origin-left group-hover:text-cream group-hover:border-brown-dark transition-colors duration-500 active:scale-[0.97]">
                  <span className="relative z-10">Learn more</span>
                  <span className="relative z-10 inline-flex transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight size={12} strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
