import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FloatingNav } from "./components/FloatingNav";
import { Hero } from "./components/Hero";
import { ProjectsSection } from "./components/ProjectsSection";
import { SideQuestsSection } from "./components/SideQuestsSection";
import { InitiativesSection } from "./components/InitiativesSection";
import { BlogSection } from "./components/BlogSection";
import { CaseStudyDetail } from "./components/CaseStudyDetail";
import { BlogDetail } from "./components/BlogDetail";
import { MyStory } from "./components/MyStory";
import { DetailModal } from "./components/DetailModal";
import { AnimatePresence, motion } from "motion/react";

export default function App() {
  const [view, setView] = useState<string>("projects");
  const [activeSlug, setActiveSlug] = useState<string>("");
  const [selectedOverlayItem, setSelectedOverlayItem] = useState<any | null>(null);

  // Smooth scroll to top whenever the primary view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view, activeSlug]);

  const handleViewChange = (newView: string, slug: string = "") => {
    setView(newView);
    setActiveSlug(slug);
    setSelectedOverlayItem(null); // Clear active modal on view shifts
  };

  const handleProjectSelect = (slug: string) => {
    handleViewChange("case-study", slug);
  };

  const handleBlogSelect = (slug: string) => {
    handleViewChange("blog-post", slug);
  };

  // Render main core layout
  return (
    <div className="min-h-screen bg-cream text-ink text-left selection:bg-accent selection:text-cream flex flex-col justify-between">
      <div>
        {/* Custom Global Header & Navigation */}
        <Header currentView={view} onViewChange={handleViewChange} />

        {/* Primary Animated View Swapper Area */}
        <AnimatePresence mode="wait">
          {view === "projects" && (
            <motion.div
              key="projects-home-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Profile/Biography Bio Hero */}
              <Hero />

              {/* Projects (Work) Sector */}
              <ProjectsSection onProjectSelect={handleProjectSelect} />

              {/* Side Quests (Independent Builds) Sector */}
              <SideQuestsSection onSelectQuest={setSelectedOverlayItem} />

              {/* Initiatives (Community Contributions) Sector */}
              <InitiativesSection onSelectInitiative={setSelectedOverlayItem} />

              {/* Blogs (Insights) Sector */}
              <BlogSection
                onBlogSelect={handleBlogSelect}
                onViewAllBlogs={() => handleViewChange("blog")}
              />
            </motion.div>
          )}

          {view === "mystory" && (
            <motion.div
              key="mystory-tab-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <MyStory />
            </motion.div>
          )}

          {view === "blog" && (
            <motion.div
              key="blog-tab-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Blog list inside My Thoughts Page Tab */}
              <BlogSection
                onBlogSelect={handleBlogSelect}
                onViewAllBlogs={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </motion.div>
          )}

          {view === "case-study" && (
            <motion.div
              key={`case-study-${activeSlug}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <CaseStudyDetail
                slug={activeSlug}
                onBack={() => setView("projects")}
                onNavigateCaseStudy={(nextSlug) => setActiveSlug(nextSlug)}
              />
            </motion.div>
          )}

          {view === "blog-post" && (
            <motion.div
              key={`blog-${activeSlug}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <BlogDetail slug={activeSlug} onBack={() => setView("blog")} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer copyright and social triggers */}
      <Footer />

      {/* Floating capsule pill nav bar remains visible on primary pages */}
      {(view === "projects" || view === "mystory" || view === "blog") && (
        <FloatingNav currentView={view} onViewChange={handleViewChange} />
      )}

      {/* Custom Detail Modals for Quests or Initiatives */}
      <AnimatePresence>
        {selectedOverlayItem && (
          <DetailModal
            item={selectedOverlayItem}
            onClose={() => setSelectedOverlayItem(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
