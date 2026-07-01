import React, { useState } from "react";
import { Mail, MessageSquare, ShoppingBag, Send, ShieldAlert, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    // Safe validation checks
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg("Please fill out all required fields (Name, Email, Message).");
      setIsSubmitting(false);
      return;
    }

    // Simulate sending progress
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 border-t border-neutral-900 bg-[#0b0b0c]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16" id="contact-header">
          <p className="text-xs font-mono uppercase tracking-widest text-gold-500 mb-2">
            Get in touch
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Start Your Creative Project
          </h2>
          <p className="text-neutral-400 mt-4 leading-relaxed">
            Have a custom photo editing order, bulk e-commerce requirements, or a question? Send me a direct WhatsApp, check out my Fiverr gig, or fill out the contact form below!
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Contact Direct Links Cards */}
          <div className="lg:col-span-5 space-y-4 text-left" id="contact-left-column">
            
            {/* WhatsApp Card */}
            <a
              href="https://wa.me/923095666172"
              target="_blank"
              rel="noreferrer"
              className="block p-6 rounded-2xl border border-neutral-900 bg-neutral-900/10 hover:border-emerald-500/30 hover:bg-emerald-950/5 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 group-hover:scale-105 transition-transform">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">WhatsApp Direct</span>
                  <h4 className="text-lg font-bold text-white mt-0.5 group-hover:text-emerald-300 transition-colors">
                    +92 309 5666172
                  </h4>
                  <p className="text-xs text-neutral-500 mt-1">Get custom quotes, fast replies & real-time chat updates.</p>
                </div>
              </div>
            </a>

            {/* Fiverr Card */}
            <a
              href="https://www.fiverr.com/amcreativelab"
              target="_blank"
              rel="noreferrer"
              className="block p-6 rounded-2xl border border-neutral-900 bg-neutral-900/10 hover:border-emerald-500/30 hover:bg-emerald-950/5 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600/15 border border-emerald-500/20 text-emerald-400 group-hover:scale-105 transition-transform">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">Fiverr Pro Freelancer</span>
                  <h4 className="text-lg font-bold text-white mt-0.5 group-hover:text-emerald-300 transition-colors">
                    fiverr.com/amcreativelab
                  </h4>
                  <p className="text-xs text-neutral-500 mt-1">Secure escrow payments, transparent orders, and 5-star quality.</p>
                </div>
              </div>
            </a>

            {/* Email Card */}
            <a
              href="mailto:Ayeshamobeen.pk786@gmail.com"
              className="block p-6 rounded-2xl border border-neutral-900 bg-neutral-900/10 hover:border-gold-500/30 hover:bg-gold-950/5 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold-500/10 border border-gold-500/20 text-gold-400 group-hover:scale-105 transition-transform">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gold-500 font-bold">Email Inbox</span>
                  <h4 className="text-base sm:text-lg font-bold text-white mt-0.5 group-hover:text-gold-300 transition-colors break-all">
                    Ayeshamobeen.pk786@gmail.com
                  </h4>
                  <p className="text-xs text-neutral-500 mt-1">Send raw image files, brief documents, or official proposals.</p>
                </div>
              </div>
            </a>

          </div>

          {/* Right Side: Contact Form Card */}
          <div className="lg:col-span-7" id="contact-form-block">
            <div className="rounded-2xl border border-neutral-900 bg-[#0e0e10]/60 p-6 sm:p-8 shadow-xl">
              <h3 className="font-display text-xl font-bold text-white mb-6 text-left">
                Send a Message
              </h3>

              {success ? (
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-8 text-center" id="contact-success-card">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400 mb-4" />
                  <h4 className="text-lg font-bold text-white">Inquiry Sent Successfully!</h4>
                  <p className="text-sm text-neutral-400 mt-2 max-w-md mx-auto">
                    Thank you for contacting Amcreativelab. Your message has been received, and we will get back to you within 12 hours.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-6 rounded-full bg-neutral-900 border border-neutral-800 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:bg-neutral-800 transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
                  
                  {/* Grid Name / Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-colors"
                      placeholder="e.g. Portrait Retouching Quote"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-colors resize-none"
                      placeholder="Briefly describe your photo editing project, the number of images, and required turnaround time..."
                    />
                  </div>

                  {/* Errors display */}
                  {errorMsg && (
                    <div className="flex items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/5 p-3 text-xs text-rose-400">
                      <ShieldAlert className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Submit button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold tracking-wide text-neutral-950 hover:bg-gold-600 active:scale-98 transition-all shadow-lg shadow-gold-950/20 disabled:opacity-50"
                  >
                    <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                    <Send className="h-4 w-4" />
                  </button>

                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
