import React from "react";
import { motion } from "motion/react";
import { Award, Eye, Code, Zap } from "lucide-react";

export const MyStory: React.FC = () => {
  const philosophies = [
    {
      icon: Eye,
      title: "Typography & Negative Space",
      desc: "Good UI is 95% typography and whitespace. Stripping away unnecessary visual clutter forces focus onto clear content hierarchy and humble, beautiful layouts.",
    },
    {
      icon: Code,
      title: "Engineering Empathy",
      desc: "A designer who understands how code compiles builds stronger, more implementable solutions. I design in highly structured variables and systems that map directly into code architectures.",
    },
    {
      icon: Zap,
      title: "Community Capital",
      desc: "Elite products are never built in isolation. Uplifting the tech ecosystem in West Africa through local communities like theDsgnJunkies and BoldeShift is the ultimate expression of my craft.",
    },
  ];

  const tools = [
    { category: "Design Tools", items: ["Figma", "Adobe CC", "Prototyping", "UX Mapping"] },
    { category: "Engineering Stack", items: ["HTML / CSS", "Tailwind CSS", "React", "TypeScript", "Vite", "WordPress"] },
    { category: "Design Methodologies", items: ["Contextual Auditing", "Usability Testing", "Design Systems", "Handoff Workflows"] },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="mx-auto max-w-5xl px-6 lg:px-10 pb-20 pt-10"
    >
      {/* Title */}
      <div className="border-b border-brown-muted/10 pb-6 mb-12 text-left space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-[#ff6700] uppercase block">
          About me
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
          Connecting code, design, and communities.
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 text-left">
        {/* Biography Column */}
        <div className="flex-1 space-y-6 font-body text-base text-brown-muted/90 leading-relaxed">
          <p>
            My journey into the world of product design started at the intersection of structure and art. Based in Accra, Ghana, I have spent the last five years collaborating with global, distributed engineering teams to ship high-impact digital products across the web and mobile spheres.
          </p>
          <p>
            Currently, at <span className="font-semibold text-ink">GiveWP</span>, I lead visual and user-experience design for our WordPress fundraising product suite. This responsibility puts my work in front of hundreds of thousands of non-profits, helping them raise millions of dollars globally to rebuild communities, secure medical equipment, and teach children.
          </p>
          <p>
            Beyond shipping software, my core purpose has been fostering a robust design ecosystem in West Africa. Designing is more than drawing lines in Figma; it is about building a supportive community. This mission led to the co-founding of <span className="font-semibold text-ink">theDsgnJunkies</span>, where we upskill young African designers, and compiling <span className="font-semibold text-ink">BoldeShift</span>: a dedicated collective for African leaders of tomorrow.
          </p>
        </div>

        {/* Philosophy Column */}
        <div className="w-full lg:w-[360px] shrink-0 space-y-8">
          <h3 className="text-sm font-mono font-bold tracking-widest text-brown-muted uppercase">
            My Design Philosophy
          </h3>
          <div className="space-y-6">
            {philosophies.map((ph) => {
              const Icon = ph.icon;
              return (
                <div key={ph.title} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                    <Icon size={16} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-sm text-ink">{ph.title}</h4>
                    <p className="font-body text-xs text-brown-muted/80 leading-relaxed">{ph.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tools and Stack Segment */}
      <div className="mt-16 pt-12 border-t border-brown-muted/10 text-left space-y-8">
        <h3 className="text-sm font-mono font-bold tracking-widest text-brown-muted uppercase">
          My System Stack &amp; Tools
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tools.map((col) => (
            <div key={col.category} className="space-y-4">
              <h4 className="font-display font-semibold text-base text-ink border-b border-brown-muted/20 pb-2">
                {col.category}
              </h4>
              <ul className="space-y-2 font-mono text-xs text-brown-muted/90 uppercase letter-wider">
                {col.items.map((it) => (
                  <li key={it} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
