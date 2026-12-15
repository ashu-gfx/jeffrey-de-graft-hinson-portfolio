import React from "react";
import jeffreyPortrait from "../assets/images/jeffrey_portrait_1779900040192.png";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

export const Hero: React.FC = () => {
  const socialLinks = [
    { label: "Email", href: "mailto:jdegrafthinson@gmail.com" },
    { label: "LinkedIn", href: "https://linkedin.com/in/jdghinson" },
    { label: "Medium", href: "https://jdegrafthinson.medium.com/" },
  ];

  return (
    <section id="hero" className="mx-auto max-w-[1200px] px-2 sm:py-15 lg:px-6 py-4 xl:px-0 py-0 ">
              <div className="flex flex-col min-[810px]:flex-row gap-10 min-[810px]:gap-8 items-stretch h-[25rem]">

                {/* Visual Portrait Card on the left with warm theme bg */}
                <div className="w-full min-[810px]:w-[45%] shrink-0 relative min-[810px]:min-h-full">
                  <div className="relative group w-full h-full min-[810px]:absolute min-[810px]:inset-0 rounded-2xl overflow-hidden shadow-xs border border-brown-muted/15 bg-accent/5 aspect-[16/9] min-[810px]:aspect-auto">
                    <img
                      alt="Jeffrey De-Graft Hinson portrait"
                      src={jeffreyPortrait}
                      className="object-cover object-center w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] select-none pointer-events-none"
                    />
                  </div>
                </div>

                {/* Narrative Profile Column on the right */}
                <div className="w-full min-[810px]:w-[55%] flex flex-col justify-between text-left py-0">
                  <div className="space-y-4 text-[13px] sm:text-[15px] text-brown-muted font-body font-medium leading-[1.65] max-w-[620px]">
                    <p>
                      Product Designer with over 5+ years of experience crafting end-to-end experiences across SaaS, Fintech and Nonprofit sectors.
                    </p>
                    <p>
                      Currently at <span className="text-ink font-semibold">GiveWP</span>, where I lead product design with a mission to empower non-profits to maximize their donation revenue through exceptional user experiences.
                    </p>
                    <p>
                      Beyond my product work, I founded <span className="text-ink font-semibold">BoldeShift</span>, a community for African doers, previously co-founded <span className="text-ink font-semibold">thedsgnjunkies</span>, and helped organize <span className="text-ink font-semibold">FiDCon</span>, one of Ghana's top design conferences.
                    </p>
                    <p>
                      These experiences have deepened my understanding of design challenges across various contexts and strengthened my collaborative approach.
                    </p>
                    <p>
                      If you are in need of a strategic product designer that brings clarity, momentum and structure to your design function, say hi and let's chat.
                    </p>
                  </div>

                  {/* Connect Row - Unified Slate Pills with exact diagonal arrows ↗ to match reference */}
                  <div className="flex flex-wrap items-center justify-between min-[810px]:justify-start gap-3.5 pt-4 max-w-[620px]">
                    <div className="flex flex-wrap gap-1.5">
                      <a
                        href="mailto:jdegrafthinson@gmail.com"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#655651] text-cream hover:bg-accent font-body font-medium text-sm py-2 px-4 transition-colors cursor-pointer select-none active:scale-[0.98]"
                      >
                        <span>Email</span>
                        <span className="text-[10px] font-display select-none">↗</span>
                      </a>
                      <a
                        href="https://linkedin.com/in/jdghinson"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#655651] text-cream hover:bg-accent font-body font-medium  text-sm py-2 px-4 transition-colors cursor-pointer select-none active:scale-[0.98]"
                      >
                        <span>LinkedIn</span>
                        <span className="text-[10px] font-display select-none">↗</span>
                      </a>
                      <a
                        href="https://jdegrafthinson.medium.com/"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#655651] text-cream hover:bg-accent font-body font-medium  text-sm py-2 px-4 transition-colors cursor-pointer select-none active:scale-[0.98]"
                      >
                        <span>Medium</span>
                        <span className="text-[10px] font-display select-none">↗</span>
                      </a>
                    </div>

                  </div>

                </div>
              </div>
            </section>
  );
};
