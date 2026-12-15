import React, { memo, useEffect, useState } from "react";
import { ArrowUpRight, Award, Code, FileDown, Globe, Sparkles } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const experience = [
  {
    role: "Bioinformatician",
    organization: "University of Agricultural Sciences (UAS), GKVK · Bengaluru",
    period: "Dec 2025 — Present",
  },
  { role: "Bioinformatics Intern", organization: "AuroSeqTech · Chennai", period: "2025" },
  { role: "Web Development Intern", organization: "Logic Leafs · Mysore", period: "2025" },
  { role: "Summer Research Fellow", organization: "INSA-IASc-INAE · Chennai", period: "2025 · Cancer biology research" },
];

const skills = ["Genomics & NGS", "Transcriptomics", "Python", "R", "MySQL", "Galaxy", "Nextflow", "Linux", "Molecular docking", "Scientific writing"];

const ProfileImage = memo(() => (
  <div className="group relative mx-auto aspect-square w-full max-w-[330px]" data-aos="fade-left" data-aos-duration="900">
    <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-violet-400/45 via-indigo-400/35 to-cyan-300/35 opacity-65 blur-[34px] transition-all duration-700 group-hover:scale-110 group-hover:opacity-90" />
    <div className="absolute inset-0 rounded-full border-[5px] border-white/20 shadow-[0_0_0_2px_rgba(196,181,253,0.12)] transition-all duration-700 group-hover:scale-[1.04] group-hover:border-white/45" />
    <div className="relative h-full w-full overflow-hidden rounded-full border border-white/35 bg-white/5 shadow-2xl transition-all duration-700 group-hover:scale-[1.02] group-hover:shadow-[0_0_50px_rgba(120,119,198,0.5)]">
      <img
        src={`${import.meta.env.BASE_URL}Nithish-Portrait.png`}
        alt="Portrait of Nithish Manickam"
        className="absolute left-[4%] top-[4%] h-[92%] w-[92%] rounded-full border border-white/10 object-cover object-[center_24%] transition-transform duration-700 group-hover:scale-[1.04] group-hover:rotate-1"
        fetchPriority="high"
      />
      <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#030014]/45 via-transparent to-transparent transition-opacity duration-700 group-hover:opacity-30" />
      <div className="pointer-events-none absolute inset-0 -translate-x-[140%] rounded-full bg-gradient-to-tr from-transparent via-white/20 to-transparent transition-transform duration-1000 group-hover:translate-x-[140%]" />
    </div>
  </div>
));

const StatCard = ({ icon: Icon, value, label, description, href, onClick }) => (
  <a href={href} onClick={onClick} className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 scroll-mt-24">
    <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-lg transition-all duration-300 group-hover:border-purple-300/30 group-hover:bg-white/10">
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10"><Icon className="h-6 w-6 text-white" /></span>
        <span className="text-3xl font-bold text-white">{value}</span>
      </div>
      <p className="mt-4 text-sm uppercase tracking-wider text-gray-300">{label}</p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <p className="text-xs text-gray-400">{description}</p><ArrowUpRight className="h-4 w-4 text-white/50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </div>
  </a>
);

const AboutPage = () => {
  const [stats, setStats] = useState({ totalProjects: 3, totalCertificates: 6, years: 0 });

  useEffect(() => {
    AOS.init({ once: false });
    const updateStats = () => {
      const projectCount = JSON.parse(localStorage.getItem("projects") || "null")?.length ?? 3;
      const certificateCount = JSON.parse(localStorage.getItem("certificates") || "null")?.length ?? 6;
      const start = new Date("2025-12-01");
      const now = new Date();
      const years = Math.max(0, now.getFullYear() - start.getFullYear() - (now < new Date(now.getFullYear(), start.getMonth(), start.getDate()) ? 1 : 0));
      setStats({ totalProjects: projectCount, totalCertificates: certificateCount, years });
    };
    updateStats();
    window.addEventListener("storage", updateStats);
    window.addEventListener("portfolioDataUpdated", updateStats);
    return () => {
      window.removeEventListener("storage", updateStats);
      window.removeEventListener("portfolioDataUpdated", updateStats);
    };
  }, []);

  return (
    <section id="About" className="px-[5%] pb-20 pt-12 text-white sm:px-[6%] lg:px-[8%]">
      <div className="mx-auto w-full max-w-[1440px]">
        <header className="mb-12 text-center">
          <h2 className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-4xl font-bold text-transparent md:text-5xl" data-aos="zoom-in-up">About Me</h2>
          <p className="mx-auto mt-3 flex max-w-3xl items-center justify-center gap-2 text-base text-gray-400 sm:text-lg" data-aos="zoom-in-up" data-aos-delay="100">
            <Sparkles className="h-5 w-5 shrink-0 text-purple-400" />
            Exploring biology through data, computation, and reproducible research
            <Sparkles className="h-5 w-5 shrink-0 text-purple-400" />
          </p>
        </header>

        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="space-y-6" data-aos="fade-right" data-aos-duration="900">
            <h3 className="text-4xl font-bold sm:text-5xl">
              <span className="block bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">Hello, I’m</span>
              <span className="mt-1 block text-gray-100">Nithish Manickam</span>
            </h3>
            <p className="max-w-3xl text-base leading-relaxed text-gray-300 sm:text-lg">
              I am a Bioinformatician and Data Scientist working across genomics, next-generation sequencing, computational drug discovery, and biological data analysis. I build reproducible workflows with Galaxy and Nextflow, analyze genomic datasets, and communicate findings through research and scientific writing. My experience also includes front-end development and UI design.
            </p>
            <blockquote className="rounded-2xl border border-[#6366f1]/30 bg-gradient-to-br from-[#6366f1]/10 to-[#a855f7]/5 p-5 text-sm italic text-gray-300 sm:text-base">
              “Good research begins with a clear question and reproducible analysis.”
            </blockquote>
          </div>
          <ProfileImage />
        </div>

        <div id="ExperienceEducation" className="mt-14 grid w-full scroll-mt-24 grid-cols-1 gap-6 lg:grid-cols-2" data-aos="fade-up">
          <article className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <h3 className="mb-7 text-2xl font-semibold text-white">Experience</h3>
            <div className="space-y-7 border-l border-purple-400/40 pl-5">
              {experience.map((item) => (
                <div key={item.role} className="relative">
                  <span className="absolute -left-[1.58rem] top-1.5 h-3 w-3 rounded-full border-2 border-purple-300 bg-[#100b2e]" />
                  <h4 className="font-semibold text-gray-100 sm:text-lg">{item.role}</h4>
                  <p className="mt-1 text-sm text-purple-200 sm:text-base">{item.organization}</p>
                  <p className="mt-1 text-xs text-gray-400 sm:text-sm">{item.period}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
            <h3 className="mb-7 text-2xl font-semibold text-white">Education & focus</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-100 sm:text-lg">M.Sc. (Integrated) in Bioinformatics</h4>
                <p className="mt-1 text-sm text-purple-200 sm:text-base">Bishop Heber College · 2021–2026 · CGPA 8.71</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-100 sm:text-lg">Diploma in Bioanalytical Techniques</h4>
                <p className="mt-1 text-sm text-purple-200 sm:text-base">Bishop Heber College · 2022–2023</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {skills.map((skill) => <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300 sm:text-sm">{skill}</span>)}
              </div>
            </div>
          </article>
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row" data-aos="fade-up">
          <a href={`${import.meta.env.BASE_URL}Nithish-M-Resume.pdf`} download="Nithish-M-Resume.pdf" className="inline-flex min-w-48 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#6366f1] to-[#a855f7] px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.03]">
            <FileDown className="h-5 w-5" /> Download CV
          </a>
          <a href="#Publications" className="inline-flex min-w-48 items-center justify-center gap-2 rounded-xl border border-[#a855f7]/50 px-6 py-3 font-semibold text-[#c084fc] transition hover:bg-[#a855f7]/10">
            <Code className="h-5 w-5" /> View Publication
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          <StatCard href="#Portofolio" onClick={() => window.dispatchEvent(new CustomEvent("portfolioTabChange", { detail: "projects" }))} icon={Code} value={stats.totalProjects} label="Total Projects" description="View projects and analyses" />
          <StatCard href="#Portofolio" onClick={() => window.dispatchEvent(new CustomEvent("portfolioTabChange", { detail: "certificates" }))} icon={Award} value={stats.totalCertificates} label="Certificates" description="View certificates and training" />
          <StatCard href="#ExperienceEducation" icon={Globe} value={stats.years} label="Years in bioinformatics" description="See my experience and education" />
        </div>
      </div>
    </section>
  );
};

export default memo(AboutPage);

