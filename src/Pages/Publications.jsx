import React, { useEffect } from "react";
import { BookOpen, CalendarDays, ExternalLink } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const Publications = () => {
  useEffect(() => {
    AOS.init({ once: false });
  }, []);

  return (
    <section id="Publications" className="px-[5%] py-20 text-white sm:px-[6%] lg:px-[8%]">
      <div className="mx-auto w-full max-w-[1440px]">
        <header className="mb-10 text-center" data-aos="zoom-in-up">
          <h2 className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-4xl font-bold text-transparent md:text-5xl">Publication</h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-400 sm:text-lg">Peer-reviewed research and scientific contributions.</p>
        </header>

        <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-950/70 via-[#11101f] to-purple-950/50 p-7 shadow-2xl sm:p-10" data-aos="fade-up">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-purple-300/10 shadow-[0_0_0_30px_rgba(167,139,250,0.025),0_0_0_60px_rgba(167,139,250,0.02)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[.18em] text-violet-300">
                <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-2"><BookOpen className="h-4 w-4" /> Journal article</span>
                <span className="inline-flex items-center gap-2 text-gray-400"><CalendarDays className="h-4 w-4" /> 2026</span>
              </div>
              <h3 className="max-w-5xl text-2xl font-bold leading-snug text-white sm:text-3xl">
                Elucidating the molecular basis of Streptomyces antifungal activity against Fusarium verticillioides, causing maize ear and stalk rot pathogen
              </h3>
              <p className="mt-5 text-base text-purple-200 sm:text-lg"><em>Biocatalysis and Agricultural Biotechnology</em> · Volume 75 · 2026</p>
              <p className="mt-2 text-sm text-gray-400">DOI: 10.1016/j.bcab.2026.104122</p>
            </div>
            <a href="https://doi.org/10.1016/j.bcab.2026.104122" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.03] lg:self-center">
              Read Publication <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Publications;
