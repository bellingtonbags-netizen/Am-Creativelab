import React, { useState } from "react";
import Logo from "./Logo";
import { Menu, X, ArrowRight, ShieldCheck, ShoppingBag, MessageCircle } from "lucide-react";

interface NavbarProps {
  isAdminMode: boolean;
  setIsAdminMode: (mode: boolean) => void;
}

export default function Navbar({ isAdminMode, setIsAdminMode }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md" id="app-navbar">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo on Left */}
          <a href="#home" className="flex items-center" onClick={() => setIsAdminMode(false)}>
            <Logo className="h-10 sm:h-12" />
          </a>

          {/* Desktop Navigation Links */}
          {!isAdminMode && (
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-neutral-400 hover:text-gold-500 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          )}

          {/* Action Buttons on Right */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all border ${
                isAdminMode
                  ? "bg-gold-500 text-neutral-950 border-gold-500 hover:bg-gold-600"
                  : "bg-neutral-900 text-neutral-300 border-neutral-800 hover:bg-neutral-800 hover:text-white"
              }`}
              id="admin-toggle-btn"
            >
              <ShieldCheck className="h-4 w-4" />
              {isAdminMode ? "Exit Admin" : "Admin Portal"}
            </button>

            {!isAdminMode && (
              <a
                href="https://www.fiverr.com/amcreativelab"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-emerald-700 transition-all shadow-md shadow-emerald-950/20"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Order on Fiverr
              </a>
            )}
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`flex items-center justify-center p-2 rounded-full border ${
                isAdminMode
                  ? "bg-gold-500 text-neutral-950 border-gold-500"
                  : "bg-neutral-900 text-neutral-400 border-neutral-800"
              }`}
              title="Admin Portal"
            >
              <ShieldCheck className="h-4 w-4" />
            </button>

            {!isAdminMode && (
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center rounded-md p-2 text-neutral-400 hover:bg-neutral-900 hover:text-white focus:outline-none"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {!isAdminMode && mobileMenuOpen && (
        <div className="md:hidden border-b border-neutral-900 bg-neutral-950/95 backdrop-blur-lg">
          <div className="space-y-1 px-4 pb-6 pt-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="block rounded-lg px-3 py-2 text-base font-medium text-neutral-300 hover:bg-neutral-900 hover:text-gold-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            <div className="pt-4 border-t border-neutral-900 flex flex-col gap-3">
              <a
                href="https://www.fiverr.com/amcreativelab"
                target="_blank"
                rel="noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 py-2.5 text-sm font-semibold uppercase tracking-wider text-white hover:bg-emerald-700 transition-all"
              >
                <ShoppingBag className="h-4 w-4" />
                Order on Fiverr
              </a>
              <a
                href="https://wa.me/923095666172"
                target="_blank"
                rel="noreferrer"
                onClick={handleLinkClick}
                className="flex items-center justify-center gap-2 rounded-full bg-neutral-900 border border-neutral-800 py-2.5 text-sm font-semibold uppercase tracking-wider text-neutral-300 hover:bg-neutral-800"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
