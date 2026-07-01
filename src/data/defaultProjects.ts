import { Project } from "../types";

export const defaultProjects: Project[] = [
  {
    id: "default-1",
    title: "High-End Portrait Retouching",
    category: "Portrait",
    description: "Premium skin texture optimization, facial contour refinement (dodge & burn), eye enhancement, teeth whitening, and precise color grading for a flawless yet organic studio look.",
    beforeUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=40&w=1200&sat=-30&contrast=80&brightness=90",
    afterUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200",
    createdAt: 1719835200000
  },
  {
    id: "default-2",
    title: "Dynamic Sunset Sky Replacement",
    category: "Landscape & Travel",
    description: "Sky replacement using custom sunset assets, color harmonization to match the ambient lighting, reflection mapping on water, and contrast boosting to reveal coastal details.",
    beforeUrl: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=1200",
    afterUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200",
    createdAt: 1719835201000
  },
  {
    id: "default-3",
    title: "E-Commerce Luxury Product Clean-up",
    category: "Product & E-Commerce",
    description: "Dust and scratch removal, symmetry refinement, background replacement, metallic reflection enhancement, and sharpness optimization for premium product advertisements.",
    beforeUrl: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=30&w=1200&sat=-60&contrast=70&brightness=80",
    afterUrl: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=1200",
    createdAt: 1719835202000
  },
  {
    id: "default-4",
    title: "Premium Real Estate HDR Blend",
    category: "Real Estate",
    description: "Window exposure blending (flambient technique), yellow cast correction, lens distortion fixing, sky replacement, and shadow balancing for clean real estate presentations.",
    beforeUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=20&w=1200&sat=-30&contrast=70&brightness=75&blur=1",
    afterUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200",
    createdAt: 1719835203000
  },
  {
    id: "default-5",
    title: "Classic Photo Restoration & Color",
    category: "Restoration",
    description: "Meticulous scratch, tear, and grain repair, followed by multi-layered colorization based on historical ambient tones to bring classic portraits into the modern era.",
    beforeUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=20&w=1200&sat=-100&contrast=80&brightness=95",
    afterUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=1200",
    createdAt: 1719835204000
  }
];

export const categories = [
  "All",
  "Portrait",
  "Product & E-Commerce",
  "Landscape & Travel",
  "Real Estate",
  "Restoration"
];
