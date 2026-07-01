import React from "react";
import Logo from "./Logo";
import { Mail, MessageCircle, ShoppingBag, ArrowUp, Github } from "lucide-react";

export default function Footer() {
  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-neutral-900 bg-neutral-950 py-12 text-left" id="app-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-neutral-900">
          
          {/* Brand info left */}
          <div className="md:col-span-5 space-y-4" id="footer-logo-block">
            <Logo className="h-10 sm:h-11" showSubtitle={false} />
            <p className="text-xs text-neutral-500 max-w-xs mt-3 leading-relaxed">
              Premium, pixel-perfect photo editing, portrait retouches, product manipulations, and dynamic vintage photo restorations. Creative designs, strong impact.
            </p>
          </div>

          {/* Direct channels center */}
          <div className="md:col-span-4 space-y-3 text-left" id="footer-links">
            <h4 className="text-xs font-mono uppercase tracking-widest text-gold-500 font-bold mb-4">Direct Channels</h4>
            <div className="flex flex-col gap-2.5">
              <a
                href="https://www.fiverr.com/amcreativelab"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
              >
                <ShoppingBag className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>fiverr.com/amcreativelab</span>
              </a>
              <a
                href="https://wa.me/923095666172"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>+92 309 5666172 (WhatsApp)</span>
              </a>
              <a
                href="mailto:Ayeshamobeen.pk786@gmail.com"
                className="flex items-center gap-2 text-xs font-semibold text-neutral-400 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-gold-500 shrink-0" />
                <span className="break-all">Ayeshamobeen.pk786@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Quick links right */}
          <div className="md:col-span-3 flex flex-col md:items-end gap-3 justify-end" id="footer-actions">
            <button
              onClick={scrollUp}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/40 hover:bg-neutral-800 px-4 py-2.5 text-xs font-semibold text-neutral-300 hover:text-white transition-all active:scale-95 w-fit"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-gold-500" />
            </button>
            <p className="text-[10px] text-neutral-600 font-mono text-left md:text-right mt-2 uppercase tracking-wider">
              ESTABLISHED 2024 • IN STUDIO PREVIEW
            </p>
          </div>

        </div>

        {/* copyright sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-600">
          <p>© {new Date().getFullYear()} Amcreativelab. All rights reserved. Professional Photo Editing Solutions.</p>
          <div className="flex gap-4">
            <span className="hover:text-neutral-400 transition-colors">Vercel Deployable</span>
            <span className="text-neutral-800">•</span>
            <span className="hover:text-neutral-400 transition-colors">Cloudinary CDN Enhanced</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
