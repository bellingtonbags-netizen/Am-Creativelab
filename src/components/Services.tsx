import React from "react";
import { Sparkles, Trash2, Home, Compass, Undo2, ArrowUpRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Sparkles className="h-6 w-6 text-gold-500" />,
      title: "High-End Portrait Retouching",
      desc: "Perfect skin texture using advanced frequency separation, Dodge & Burn, eye enhancement, makeup correction, body shaping, and subtle teeth whitening while keeping a fully organic and natural look.",
      price: "Starts at $10",
      features: ["Frequency Separation", "Dodge & Burn", "Makeup & Color Grading", "Digital Hair Styling"]
    },
    {
      icon: <Trash2 className="h-6 w-6 text-gold-500" />,
      title: "E-Commerce & Background Removal",
      desc: "Isolate products onto pure white, black, or custom aesthetic backgrounds. Remove reflections, dust, wrinkles from clothing, and polish metallic jewelry or watch surfaces to drive sales.",
      price: "Starts at $5",
      features: ["Clipping Path Masking", "Drop & Contact Shadows", "Dust & Scratch Cleanup", "Jewelry/Watch Polishing"]
    },
    {
      icon: <Home className="h-6 w-6 text-gold-500" />,
      title: "Real Estate HDR Photo Editing",
      desc: "Merge multi-exposure brackets to achieve balanced indoor/outdoor views, replace overcast skies with premium blue skies, straighten vertical lines, and color-correct grass or wall casts.",
      price: "Starts at $15",
      features: ["Flambient Exposure Blending", "Sky & Grass Replacement", "Vertical Line Alignment", "Yellow/Orange Cast Fixes"]
    },
    {
      icon: <Compass className="h-6 w-6 text-gold-500" />,
      title: "Landscape & Travel Grading",
      desc: "Transform standard flat photos into epic, cinematic landscape masterpieces. We apply custom color grading LUTs, remove unwanted tourists, change flat skies, and balance exposures.",
      price: "Starts at $10",
      features: ["Cinematic Color Grading", "Unwanted Object Removal", "Vibrant Sky Replacements", "Dehaze & Contrast Balance"]
    },
    {
      icon: <Undo2 className="h-6 w-6 text-gold-500" />,
      title: "Vintage Photo Restoration",
      desc: "Repair old, cracked, torn, water-damaged, or stained physical photographs. Digitally reconstruct missing areas, remove grain, and apply multi-layered historical colorization.",
      price: "Starts at $20",
      features: ["Crack & Scratch Repair", "Reconstruct Torn Edges", "Precision Colorization", "Contrast & Detail Rebuild"]
    }
  ];

  return (
    <section id="services" className="py-20 border-t border-neutral-900 bg-[#0b0b0c]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="services-header">
          <p className="text-xs font-mono uppercase tracking-widest text-gold-500 mb-2">
            Professional Solutions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            High-Impact Services Offered
          </h2>
          <p className="text-neutral-400 mt-4 leading-relaxed">
            Every service is executed with custom Photoshop brushing, layer masking, and color grading. No automated filters. Pure hand-crafted precision for outstanding results.
          </p>
        </div>

        {/* Bento/Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="services-grid">
          {services.map((svc, index) => (
            <div
              key={index}
              className="flex flex-col justify-between rounded-2xl border border-neutral-900 bg-neutral-900/10 p-6 sm:p-8 hover:border-neutral-800 hover:bg-neutral-900/30 transition-all group relative overflow-hidden"
            >
              {/* Corner Accent Glow */}
              <div className="absolute -top-10 -right-10 h-24 w-24 bg-gold-500/5 rounded-full blur-xl group-hover:bg-gold-500/10 transition-colors" />

              <div>
                {/* Icon Wrapper */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-950 border border-neutral-800 text-gold-500 mb-6 group-hover:scale-105 transition-transform">
                  {svc.icon}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-gold-400 transition-colors">
                  {svc.title}
                </h3>
                
                <p className="text-sm text-neutral-400 mt-3 leading-relaxed">
                  {svc.desc}
                </p>

                {/* Service Features checklist */}
                <ul className="mt-6 space-y-2 border-t border-neutral-900 pt-6">
                  {svc.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-xs text-neutral-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-500/80" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & Hire CTA */}
              <div className="mt-8 pt-4 border-t border-neutral-900 flex items-center justify-between">
                <span className="text-xs font-mono text-gold-500 uppercase tracking-widest">
                  {svc.price}
                </span>
                
                <a
                  href="https://www.fiverr.com/amcreativelab"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-xs font-semibold text-white group-hover:text-gold-500 transition-colors"
                >
                  <span>Order Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
