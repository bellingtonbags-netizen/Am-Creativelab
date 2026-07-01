import React from "react";
import { CheckCircle2, Award, Zap, ShieldCheck } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Award className="h-5 w-5 text-gold-500" />,
      title: "5+ Years of Industry Experience",
      desc: "Years of refining images for marketing agencies, e-commerce stores, and high-fashion portrait photographers.",
    },
    {
      icon: <Zap className="h-5 w-5 text-gold-500" />,
      title: "Lightning-Fast Express Delivery",
      desc: "Understand the urgency of deadlines. Deliver pristine work in as quick as 12 to 24 hours.",
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-gold-500" />,
      title: "100% Satisfaction Guarantee",
      desc: "Provide unlimited minor revisions until you are completely thrilled with the final result.",
    },
  ];

  return (
    <section id="about" className="py-20 border-t border-neutral-900 bg-neutral-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Block - Artistic Brand Image or Card */}
          <div className="lg:col-span-5 relative" id="about-visual">
            <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 to-transparent blur-3xl rounded-3xl" />
            
            <div className="relative rounded-2xl border border-neutral-800 bg-[#0e0e10] p-8 shadow-xl text-left overflow-hidden">
              <div className="absolute top-0 right-0 h-24 w-24 bg-gold-500/5 rounded-full blur-xl" />
              
              <h3 className="font-display text-xl font-bold text-white mb-2 uppercase tracking-wider">
                Ayesha Mobeen
              </h3>
              <p className="text-xs text-gold-500 font-mono uppercase tracking-widest mb-6">
                Founder & Lead Retoucher
              </p>
              
              <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                "At Amcreativelab, we believe that every image tells a story. Our mission is to strip away visual noise, optimize lighting, restore damaged histories, and polish products until they gleam off the screen. Detail is everything."
              </p>
              
              <div className="space-y-3.5 border-t border-neutral-900 pt-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                  <span className="text-xs text-neutral-300 font-medium">Expert Adobe Photoshop & Lightroom Suite</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                  <span className="text-xs text-neutral-300 font-medium">High-Conversion E-Commerce Optimizations</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                  <span className="text-xs text-neutral-300 font-medium">Global Clientele on Fiverr & Upwork</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block - Brand values, descriptions, lists */}
          <div className="lg:col-span-7 space-y-8 text-left" id="about-text">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-gold-500 mb-2">
                Who We Are
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Crafting Pixel-Perfect Visual Masterpieces
              </h2>
            </div>

            <p className="text-neutral-400 leading-relaxed">
              At **Amcreativelab**, we specialize in professional photo post-production and vector graphics. Whether you're an e-commerce brand looking to boost product sales, a photographer needing premium skin retouching, or a family seeking to colorize and restore vintage heirlooms, we have you covered.
            </p>

            {/* List of features */}
            <div className="space-y-6" id="highlights-container">
              {highlights.map((item, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-xl border border-neutral-900 bg-neutral-900/30 hover:border-neutral-800 hover:bg-neutral-900/50 transition-all">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-950 border border-neutral-800">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-white">{item.title}</h4>
                    <p className="text-sm text-neutral-400 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
