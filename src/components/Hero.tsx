import React from "react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { ArrowRight, ShoppingBag, MessageCircle, Star } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#0b0b0c] py-20 lg:py-28">
      {/* Absolute background decorations */}
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-gold-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 h-96 w-96 rounded-full bg-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Hero text details */}
          <div className="lg:col-span-6 space-y-8 text-left" id="hero-text-block">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-semibold text-gold-400">
              <Star className="h-3 w-3 fill-gold-400" />
              <span>5.0 Star Rated Photo Editor</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              Creative Designs.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-amber-600">
                Strong Impact.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-xl">
              Welcome to <span className="text-white font-medium">Amcreativelab</span>. We deliver premium, pixel-perfect photo editing, advanced portrait retouching, e-commerce product enhancement, and historical photo restoration designed to captivate your audience and boost conversions.
            </p>

            {/* CTA Button Grid */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href="#portfolio"
                className="flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold tracking-wide text-neutral-950 hover:bg-gold-600 active:scale-98 transition-all shadow-lg shadow-gold-950/20"
              >
                <span>View My Portfolio</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="https://www.fiverr.com/amcreativelab"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-800 px-6 py-3 text-sm font-semibold tracking-wide text-neutral-200 transition-all"
              >
                <ShoppingBag className="h-4 w-4 text-emerald-400" />
                <span>Hire Me on Fiverr</span>
              </a>

              <a
                href="https://wa.me/923095666172"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/30 hover:bg-neutral-800 px-6 py-3 text-sm font-semibold tracking-wide text-neutral-300 transition-all"
                title="Direct WhatsApp Inquiry"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Key stats badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-900 max-w-md">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white">500+</p>
                <p className="text-xs text-neutral-500 uppercase tracking-widest mt-1">Orders Completed</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-gold-500">100%</p>
                <p className="text-xs text-neutral-500 uppercase tracking-widest mt-1">Client Satisfaction</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-white">24 Hr</p>
                <p className="text-xs text-neutral-500 uppercase tracking-widest mt-1">Express Turnaround</p>
              </div>
            </div>
          </div>

          {/* Hero Slider Showcase */}
          <div className="lg:col-span-6 relative flex justify-center" id="hero-slider-block">
            {/* Soft decorative glow behind the slider */}
            <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/10 to-transparent blur-3xl rounded-xl -z-10" />
            <div className="w-full max-w-lg">
              <BeforeAfterSlider
                beforeUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=40&w=800&sat=-30&contrast=80&brightness=90"
                afterUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800"
                title="Studio Portrait Retouching Example"
              />
              <p className="text-center text-xs text-neutral-500 font-mono mt-3 uppercase tracking-widest">
                Interactive: Drag the slider handle left & right
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
