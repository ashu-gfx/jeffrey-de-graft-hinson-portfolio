import React from "react";
import { blogPosts } from "../data";
import { ArrowRight } from "lucide-react";

interface BlogSectionProps {
  onBlogSelect: (slug: string) => void;
  onViewAllBlogs: () => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ onBlogSelect, onViewAllBlogs }) => {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 pt-16">
      {/* Sticky Section Header */}
      <div className="sticky top-[var(--nav-height)] z-40 bg-cream/80 backdrop-blur-md -mx-6 lg:-mx-10 px-6 lg:px-10 py-5 flex items-center justify-between border-b border-ink/5">
        <div className="flex items-baseline gap-4 sm:gap-6">
          <span className="text-xl sm:text-2xl font-mono text-brown-muted font-bold">04</span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-ink tracking-tight">Blogs</h2>
        </div>

        {/* View All Trigger */}
        <button
          onClick={onViewAllBlogs}
          className="group/viewall relative inline-flex items-center gap-1.5 rounded-full border border-ink/30 pl-4 pr-3 py-2 text-xs font-semibold uppercase text-ink overflow-hidden before:absolute before:inset-0 before:rounded-full before:bg-brown-dark before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.25,0.1,0.25,1)] before:scale-x-0 before:origin-right hover:before:scale-x-100 hover:before:origin-left hover:text-cream hover:border-brown-dark transition-colors duration-500 cursor-pointer"
        >
          <span className="relative z-10">View all</span>
          <span className="relative z-10 inline-flex transition-transform duration-300 -rotate-45 group-hover/viewall:rotate-0">
            <ArrowRight size={12} strokeWidth={2.5} />
          </span>
        </button>
      </div>

      <div className="mt-12 flex flex-col lg:flex-row gap-8 lg:gap-14">
        {/* Left Sidebar */}
        <div className="hidden lg:block shrink-0 w-[30%]">
          <div className="sticky top-[calc(var(--nav-height)+100px)] pl-10 border-l border-accent/20">
            <h3 className="text-xl font-display font-medium text-brown-muted leading-tight text-balance">
              My Thoughts
            </h3>
            <p className="text-xs font-mono text-brown-muted/60 mt-2 uppercase tracking-wider">
              Product Strategy, Interface Systems &amp; Technical Design Essays
            </p>
          </div>
        </div>

        {/* Right Content Lists */}
        <div className="flex-1 flex flex-col divide-y divide-brown-muted/15">
          {blogPosts.map((post) => (
            <div
              key={post.slug}
              onClick={() => onBlogSelect(post.slug)}
              className="group/post flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-8 cursor-pointer text-left focus:outline-none transition-transform active:scale-[0.99]"
            >
              {/* Post Title & Metadata Block */}
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2 text-[10px] font-mono font-bold tracking-wider text-brown-muted">
                  {post.tags.map((tag) => (
                    <span key={tag}>[{tag}]</span>
                  ))}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-ink group-hover/post:text-accent transition-colors duration-300">
                  {post.title}
                </h3>
                <span className="text-xs font-semibold text-brown-muted/60 block">
                  {post.date}
                </span>
              </div>

              {/* Read button with sliding reading time badge */}
              <div className="relative inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 rounded-full border border-ink/30 pl-4 pr-3 py-2 text-xs font-semibold uppercase text-ink overflow-hidden before:absolute before:inset-0 before:rounded-full before:bg-brown-dark before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.25,0.1,0.25,1)] before:scale-x-0 before:origin-right group-hover/post:before:scale-x-100 group-hover/post:before:origin-left group-hover/post:text-cream group-hover/post:border-brown-dark transition-colors duration-500 whitespace-nowrap">
                <span className="relative z-10">Read article</span>
                
                {/* Embedded Reading Time Slides In on Hover */}
                <span className="relative z-10 inline-grid grid-cols-[0fr] group-hover/post:grid-cols-[1fr] transition-[grid-template-columns] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <span className="overflow-hidden flex items-center">
                    <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-[9px] font-mono font-bold text-cream opacity-0 group-hover/post:opacity-100 translate-x-[-8px] group-hover/post:translate-x-0 transition-[opacity,transform] duration-500 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)]">
                      {post.readTime} MINS
                    </span>
                  </span>
                </span>
                
                <span className="relative z-10 inline-flex -rotate-45 transition-transform duration-300 group-hover/post:rotate-0">
                  <ArrowRight size={12} strokeWidth={2.5} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
