import React, { useState, useEffect } from "react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { Project } from "../types";
import { ChevronLeft, ChevronRight, Filter, Grid, FolderHeart } from "lucide-react";

interface PortfolioProps {
  projects: Project[];
  categories: string[];
}

export default function Portfolio({ projects = [], categories = [] }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeIdx, setActiveIdx] = useState(0);

  // Filter projects by category
  const filteredProjects = projects.filter((p) => {
    if (!p) return false;
    if (selectedCategory === "All") return true;
    return p.category?.toLowerCase() === selectedCategory?.toLowerCase();
  });

  // Reset index when category changes to prevent out of bounds
  useEffect(() => {
    setActiveIdx(0);
  }, [selectedCategory]);

  const activeProject: Project | undefined = filteredProjects[activeIdx];

  const handleNext = () => {
    if (filteredProjects.length === 0) return;
    setActiveIdx((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    if (filteredProjects.length === 0) return;
    setActiveIdx((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const selectProjectById = (id: string) => {
    const idx = filteredProjects.findIndex((p) => p?.id === id);
    if (idx !== -1) {
      setActiveIdx(idx);
      // Scroll smoothly up to the main slider display if needed
      const sliderElem = document.getElementById("main-portfolio-slider");
      if (sliderElem) {
        sliderElem.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  };

  return (
    <section id="portfolio" className="py-20 border-t border-neutral-900 bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12" id="portfolio-header">
          <div className="text-left">
            <p className="text-xs font-mono uppercase tracking-widest text-gold-500 mb-2">
              Our Masterpieces
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Interactive Showcase Gallery
            </h2>
          </div>

          {/* Categories Tab selector */}
          <div className="flex flex-wrap gap-2 justify-start" id="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all ${
                  selectedCategory === cat
                    ? "bg-gold-500 text-neutral-950"
                    : "bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Main Slider Display Block */}
        {filteredProjects.length > 0 && activeProject ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0e0e10]/60 p-6 sm:p-8 rounded-2xl border border-neutral-900 shadow-xl" id="main-portfolio-slider">
            
            {/* The Before/After Slider Container */}
            <div className="lg:col-span-7 relative flex flex-col items-center">
              {/* Navigation Arrows overlay */}
              {filteredProjects.length > 1 && (
                <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between z-40 pointer-events-none">
                  <button
                    onClick={handlePrev}
                    className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950/80 hover:bg-neutral-950 border border-neutral-800 text-white hover:text-gold-500 transition-all shadow-lg active:scale-90"
                    title="Previous Project"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950/80 hover:bg-neutral-950 border border-neutral-800 text-white hover:text-gold-500 transition-all shadow-lg active:scale-90"
                    title="Next Project"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              )}

              {/* Slider instance (uses unique key to reset state & image load states correctly when project changes) */}
              <BeforeAfterSlider
                key={activeProject.id}
                beforeUrl={activeProject.beforeUrl}
                afterUrl={activeProject.afterUrl}
                title={activeProject.title}
              />
            </div>

            {/* Slider Details Sidebar (Right) */}
            <div className="lg:col-span-5 text-left space-y-4">
              <span className="inline-flex rounded-full bg-gold-500/10 border border-gold-500/20 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-gold-400 font-bold">
                {activeProject.category || "General"}
              </span>
              
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                {activeProject.title || "Untitled Project"}
              </h3>
              
              <p className="text-neutral-400 text-sm leading-relaxed">
                {activeProject.description || "No description provided for this project."}
              </p>

              {/* Slider Project Index counter indicator */}
              {filteredProjects.length > 1 && (
                <div className="flex items-center gap-4 pt-4 border-t border-neutral-900 text-xs font-mono text-neutral-500">
                  <span>Project {activeIdx + 1} of {filteredProjects.length}</span>
                  <div className="flex gap-1">
                    {filteredProjects.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        onClick={() => setActiveIdx(dotIdx)}
                        className={`h-1.5 rounded-full transition-all ${
                          activeIdx === dotIdx ? "w-4 bg-gold-500" : "w-1.5 bg-neutral-800"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>
        ) : (
          <div className="text-center py-16 bg-neutral-900/20 border border-neutral-900 rounded-2xl" id="empty-portfolio-state">
            <FolderHeart className="mx-auto h-12 w-12 text-neutral-600 mb-4 animate-pulse" />
            <p className="text-neutral-400 font-medium text-lg">No projects published in this category yet</p>
            <p className="text-neutral-600 text-xs mt-1">Check back later or log in to Admin to publish new before/after imagery!</p>
          </div>
        )}

        {/* Thumbnail Bento Grid Gallery list (Below Main Display) */}
        {filteredProjects.length > 0 && (
          <div className="mt-16 text-left" id="gallery-bento-grid">
            <div className="flex items-center gap-2 mb-6 border-b border-neutral-900 pb-3 text-neutral-400">
              <Grid className="h-4 w-4 text-gold-500" />
              <span className="text-xs font-mono uppercase tracking-widest">Browse all {filteredProjects.length} images</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredProjects.map((proj, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={proj.id}
                    onClick={() => selectProjectById(proj.id)}
                    className={`group relative overflow-hidden rounded-xl border aspect-square transition-all text-left ${
                      isActive
                        ? "border-gold-500 bg-gold-500/5 ring-1 ring-gold-500"
                        : "border-neutral-900 bg-neutral-900/30 hover:border-neutral-800"
                    }`}
                  >
                    {/* Tiny Cover Thumbnail of edited image */}
                    <img
                      src={proj.afterUrl || "https://picsum.photos/seed/thumb/300/300"}
                      alt={proj.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-300"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Overlay info */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 flex flex-col justify-end">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-gold-500">
                        {proj.category}
                      </span>
                      <h4 className="text-xs font-semibold text-white truncate mt-0.5 group-hover:text-gold-300 transition-colors">
                        {proj.title}
                      </h4>
                    </div>

                    {/* Active Border Overlay */}
                    {isActive && (
                      <div className="absolute top-2 right-2 bg-gold-500 text-neutral-950 rounded-full p-1 text-[8px] font-bold font-mono uppercase tracking-wider scale-90">
                        Active
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
