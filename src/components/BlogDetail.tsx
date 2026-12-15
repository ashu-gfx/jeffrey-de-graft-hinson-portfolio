import React from "react";
import { blogPosts } from "../data";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { motion } from "motion/react";

interface BlogDetailProps {
  slug: string;
  onBack: () => void;
}

export const BlogDetail: React.FC<BlogDetailProps> = ({ slug, onBack }) => {
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="text-large font-display text-ink">Article not found.</p>
        <button onClick={onBack} className="mt-4 text-accent hover:underline">
          Go back to articles
        </button>
      </div>
    );
  }

  // Simple renderer to transform custom essay markdown style to stylized HTML elements
  const renderContent = (text: string) => {
    return text.split("\n\n").map((paragraph, index) => {
      const trimmed = paragraph.trim();
      if (trimmed.startsWith("# ")) {
        return (
          <h1 key={index} className="font-display font-bold text-3xl sm:text-4xl text-ink mt-8 mb-4">
            {trimmed.replace("# ", "")}
          </h1>
        );
      }
      if (trimmed.startsWith("## ")) {
        return (
          <h2 key={index} className="font-display font-semibold text-2xl text-ink mt-8 mb-3">
            {trimmed.replace("## ", "")}
          </h2>
        );
      }
      if (trimmed.startsWith("### ")) {
        return (
          <h3 key={index} className="font-display font-medium text-xl text-ink mt-6 mb-2">
            {trimmed.replace("### ", "")}
          </h3>
        );
      }
      if (trimmed.startsWith("- ")) {
        return (
          <ul key={index} className="list-disc list-outside pl-5 space-y-2 my-4 font-body text-base text-brown-muted/90 leading-relaxed">
            {trimmed.split("\n").map((li, liIdx) => (
              <li key={liIdx}>{li.replace("- ", "")}</li>
            ))}
          </ul>
        );
      }
      if (trimmed.startsWith("```")) {
        const codeLines = trimmed.split("\n").filter(line => !line.startsWith("```"));
        return (
          <pre key={index} className="bg-brown-dark text-[#fde047] font-mono text-xs sm:text-sm p-4 sm:p-6 rounded-xl overflow-x-auto border border-white/5 my-6 leading-relaxed">
            <code>{codeLines.join("\n")}</code>
          </pre>
        );
      }
      return (
        <p key={index} className="font-body text-base text-brown-muted/90 leading-relaxed my-4">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="mx-auto max-w-4xl px-6 lg:px-10 pb-20"
    >
      {/* Back navigation header */}
      <div className="sticky top-[var(--nav-height)] z-40 bg-cream/80 backdrop-blur-md -mx-6 lg:-mx-10 px-6 lg:px-10 py-5 flex items-center justify-between border-b border-ink/5 mb-10">
        <button
          onClick={onBack}
          className="group relative inline-flex items-center gap-1 pl-3 pr-4 py-2.5 rounded-full border border-ink/30 text-xs font-semibold uppercase text-ink overflow-hidden before:absolute before:inset-0 before:rounded-full before:bg-brown-dark before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.25,0.1,0.25,1)] before:scale-x-0 before:origin-right hover:before:scale-x-100 hover:before:origin-left hover:text-cream hover:border-brown-dark transition-colors duration-500 active:scale-[0.97] cursor-pointer"
        >
          <span className="relative z-10 inline-flex transition-transform duration-300 group-hover:-translate-x-0.5">
            <ArrowLeft size={12} strokeWidth={2.5} />
          </span>
          <span className="relative z-10">Back to blog list</span>
        </button>
        <div className="font-mono text-[10px] text-brown-muted/70 tracking-widest uppercase">
          Essay
        </div>
      </div>

      {/* Meta Information Bar */}
      <div className="border-b border-brown-muted/10 pb-6 mb-8 text-left space-y-4">
        <div className="flex flex-wrap gap-2 text-xs font-mono font-bold tracking-widest text-[#ff6700] uppercase">
          {post.tags.map((tag) => (
            <span key={tag}>[{tag}]</span>
          ))}
        </div>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center gap-6 text-xs text-brown-muted/70 font-semibold pt-1">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-accent" />
            <span>Published: {post.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={14} className="text-accent" />
            <span>Read time: {post.readTime} mins</span>
          </div>
        </div>
      </div>

      {/* Actual Editorial Body Layout */}
      <div className="max-w-2xl text-left">
        {renderContent(post.content)}
      </div>
    </motion.article>
  );
};
