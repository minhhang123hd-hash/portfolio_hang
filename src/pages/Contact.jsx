import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineDocumentArrowDown, HiOutlinePaperAirplane } from "react-icons/hi2";
import { FaLinkedin, FaFacebook } from "react-icons/fa";
import RevealOnScroll from "../components/RevealOnScroll";
import { profile, contactCTA } from "../data/site";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend required — opens the visitor's email client pre-filled.
    // 🔧 Swap this for Formspree / EmailJS / your own API if you'd rather receive submissions directly.
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "a recruiter"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="pt-36 pb-28 px-6 md:px-8">
      <div className="max-w-5xl mx-auto">
        <RevealOnScroll className="mb-14 text-center max-w-2xl mx-auto">
          <p className="font-script text-2xl text-sun-dark mb-1">Let's collaborate</p>
          <h1 className="font-display text-4xl md:text-5xl text-navy-900 leading-tight">{contactCTA.heading}</h1>
          <p className="text-navy-700/80 mt-4">{contactCTA.sub}</p>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          {/* form */}
          <RevealOnScroll delay={0.05}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-xs uppercase tracking-widest text-navy-500">Name</label>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-navy-900 focus:outline-none focus:ring-2 focus:ring-sun"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-navy-500">Email</label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-navy-900 focus:outline-none focus:ring-2 focus:ring-sun"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-navy-500">Message</label>
                <textarea
                  required
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="mt-1 w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-navy-900 focus:outline-none focus:ring-2 focus:ring-sun"
                  placeholder="Tell me about the role or project…"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 text-cream px-7 py-3.5 text-sm font-bold uppercase tracking-wide hover:bg-navy-800 transition-colors shadow-soft"
              >
                Send Message <HiOutlinePaperAirplane />
              </motion.button>
            </form>
          </RevealOnScroll>

          {/* CV + direct contact */}
          <RevealOnScroll delay={0.1} className="space-y-6">
            <div className="rounded-card bg-navy-900 text-cream p-8 text-center">
              <p className="font-display text-2xl mb-2">Prefer the short version?</p>
              <p className="text-navy-300 text-sm mb-6">Download the full CV — experience, education, and awards in one page.</p>
              <a
                href={profile.cvFile}
                download
                className="inline-flex items-center gap-2 rounded-full bg-sun text-navy-900 px-6 py-3.5 text-sm font-bold uppercase tracking-wide hover:bg-sun-dark transition-colors"
              >
                Download CV <HiOutlineDocumentArrowDown />
              </a>
            </div>

            <div className="rounded-card border border-navy-100 p-8">
              <p className="font-display text-xl text-navy-900 mb-4">Direct contact</p>
              <p className="text-navy-700 text-sm">{profile.email}</p>
              <p className="text-navy-700 text-sm mt-1">{profile.phone}</p>
              <p className="text-navy-700 text-sm mt-1">{profile.location}</p>
              <div className="flex gap-4 mt-5 text-xl text-navy-700">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-sun-dark transition-colors" aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
                <a href={profile.zalo} target="_blank" rel="noreferrer" className="hover:text-sun-dark transition-colors" aria-label="Zalo">
                  <FaFacebook />
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </div>
  );
}
