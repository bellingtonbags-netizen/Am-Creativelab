import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";
import AdminPanel from "./components/AdminPanel";
import Footer from "./components/Footer";

import { Project } from "./types";
import { defaultProjects, categories } from "./data/defaultProjects";

export default function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [projects, setProjects] = useState<Project[]>(() => {
    const stored = localStorage.getItem("amcreativelab_projects");
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (err) {
        console.error("Failed to parse local projects, using default projects.");
      }
    }
    return defaultProjects;
  });

  // Sync projects state with browser storage whenever it changes
  useEffect(() => {
    localStorage.setItem("amcreativelab_projects", JSON.stringify(projects));
  }, [projects]);

  const handleAddProject = (newProj: Project) => {
    setProjects((prev) => {
      // Validate array safety before mapping/spreading
      const safePrev = Array.isArray(prev) ? prev : [];
      return [newProj, ...safePrev];
    });
  };

  const handleEditProject = (updatedProj: Project) => {
    setProjects((prev) => {
      const safePrev = Array.isArray(prev) ? prev : [];
      return safePrev.map((p) => (p?.id === updatedProj.id ? updatedProj : p));
    });
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => {
      const safePrev = Array.isArray(prev) ? prev : [];
      return safePrev.filter((p) => p?.id !== id);
    });
  };

  const handleResetToDefaults = () => {
    setProjects(defaultProjects);
  };

  return (
    <div 
      className="min-h-screen bg-[#0b0b0c] text-neutral-300 selection:bg-gold-500/20 selection:text-gold-300 flex flex-col justify-between overflow-x-hidden" 
      id="app-root-container"
    >
      <div className="flex-1 flex flex-col">
        {/* Navigation Head */}
        <Navbar isAdminMode={isAdminMode} setIsAdminMode={setIsAdminMode} />

        {/* Dynamic Display Routing */}
        {isAdminMode ? (
          <main className="flex-1" id="main-admin-section">
            <AdminPanel
              projects={projects}
              onAddProject={handleAddProject}
              onEditProject={handleEditProject}
              onDeleteProject={handleDeleteProject}
              onResetToDefaults={handleResetToDefaults}
              categories={categories}
            />
          </main>
        ) : (
          <main className="flex-1" id="main-landing-sections">
            <Hero />
            <About />
            <Services />
            <Portfolio projects={projects} categories={categories} />
            <Contact />
          </main>
        )}
      </div>

      {/* Persistent Footer */}
      <Footer />
    </div>
  );
}
