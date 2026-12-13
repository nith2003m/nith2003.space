import { useEffect } from "react";
import {
  Linkedin,
  Github,
  BookOpen,
  Mail,
  ExternalLink,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const socialLinks = [
  { name: "LinkedIn", displayName: "Let's Connect", subText: "linkedin.com/in/nith2003m", icon: Linkedin, url: "https://www.linkedin.com/in/nith2003m", color: "#0A66C2", gradient: "from-[#0A66C2] to-[#0077B5]", isPrimary: true },
  { name: "ResearchGate", displayName: "ResearchGate", subText: "Research profile", icon: ExternalLink, url: "https://www.researchgate.net/profile/Nithish-Manickam", color: "#00CCBB", gradient: "from-[#00CCBB] to-[#0A66C2]" },
  { name: "Google Scholar", displayName: "Google Scholar", subText: "Publications", icon: BookOpen, url: "https://scholar.google.com/citations?view_op=search_authors&mauthors=Nithish+Manickam", color: "#4285F4", gradient: "from-[#4285F4] to-[#34A853]" },
  { name: "GitHub", displayName: "GitHub", subText: "@nith2003m", icon: Github, url: "https://github.com/nith2003m", color: "#ffffff", gradient: "from-[#333] to-[#24292e]" },
  { name: "Email", displayName: "Email", subText: "nith2003m", icon: Mail, url: "mailto:nith2003m@gmail.com", color: "#A78BFA", gradient: "from-[#6366f1] to-[#a855f7]" },
];

const SocialLinks = () => {
  const linkedIn = socialLinks.find((link) => link.isPrimary);
  const otherLinks = socialLinks.filter((link) => !link.isPrimary);
  const [researchGate, scholar, github, email] = otherLinks;

  useEffect(() => {
    AOS.init({
      offset: 10,
     
    });
  }, []);

  return (
      <div className="w-full bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-4 py-6 sm:p-5 backdrop-blur-xl">
      <h3
        className="text-xl font-semibold text-white mb-6 flex items-center gap-2"
        data-aos="fade-down" 
      >
        <span className="inline-block w-8 h-1 bg-indigo-500 rounded-full"></span>
        Connect With Me
      </h3>

      <div className="flex flex-col gap-4">
        {/* LinkedIn - Primary Row */}
        <a
          href={linkedIn.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between p-4 rounded-lg 
                     bg-white/5 border border-white/10 overflow-hidden
                     hover:border-white/20 transition-all duration-500"
          data-aos="fade-up"
          data-aos-delay="100" 
        >
          {/* Hover Gradient Background */}
          <div
            className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500
                       bg-gradient-to-r ${linkedIn.gradient}`}
          />

          {/* Content Container */}
          <div className="relative flex items-center gap-4">
            {/* Icon Container */}
            <div className="relative flex items-center justify-center">
              <div
                className="absolute inset-0 opacity-20 rounded-md transition-all duration-500
                               group-hover:scale-110 group-hover:opacity-30"
                style={{ backgroundColor: linkedIn.color }}
              />
              <div className="relative p-2 rounded-md">
                <linkedIn.icon
                  className="w-6 h-6 transition-all duration-500 group-hover:scale-105"
                  style={{ color: linkedIn.color }}
                />
              </div>
            </div>

            {/* Text Container */}
            <div className="flex flex-col">
              <span className="text-lg font-bold pt-[0.2rem] text-gray-200 tracking-tight leading-none group-hover:text-white transition-colors duration-300">
                {linkedIn.displayName}
              </span>
              <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                {linkedIn.subText}
              </span>
            </div>
          </div>

          {/* External Link */}
          <ExternalLink
            className="relative w-5 h-5 text-gray-500 group-hover:text-white
                       opacity-0 group-hover:opacity-100 transition-all duration-300
                       transform group-hover:translate-x-0 -translate-x-1"
          />

          {/* Shine Effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
            <div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                               translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"
            />
          </div>
        </a>

        {/* Second Row - ResearchGate & Google Scholar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[researchGate, scholar].map((link, index) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
          className="group relative flex items-center gap-3 p-3 rounded-xl 
                               bg-white/5 border border-white/10 overflow-hidden
                               hover:border-white/20 transition-all duration-500"
              data-aos="fade-up" 
              data-aos-delay={200 + index * 100} 
            >
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500
                                     bg-gradient-to-r ${link.gradient}`}
              />

              <div className="relative flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-20 rounded-lg transition-all duration-500
                                       group-hover:scale-125 group-hover:opacity-30"
                  style={{ backgroundColor: link.color }}
                />
                <div className="relative p-2 rounded-lg">
                  <link.icon
                    className="w-5 h-5 transition-all duration-500 group-hover:scale-110"
                    style={{ color: link.color }}
                  />
                </div>
              </div>

              {/* Text Container */}
              <div className="flex flex-col min-w-0">
                <span className="whitespace-nowrap text-xs font-semibold text-gray-200 group-hover:text-white transition-colors duration-300">
                  {link.displayName}
                </span>
                {link.subText && <span className="whitespace-nowrap text-[9px] sm:text-[10px] leading-tight text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{link.subText}</span>}
              </div>

              <ExternalLink
                className="ml-auto h-3 w-3 min-h-3 min-w-3 shrink-0 text-gray-500 group-hover:text-white
                                       opacity-0 group-hover:opacity-100 transition-all duration-300
                                       transform group-hover:translate-x-0 -translate-x-2"
              />

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                                       translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"
                />
              </div>
            </a>
          ))}
        </div>

        {/* Third Row - GitHub & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[github, email].map((link, index) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
          className="group relative flex items-center gap-3 p-3 rounded-xl 
                               bg-white/5 border border-white/10 overflow-hidden
                               hover:border-white/20 transition-all duration-500"
              data-aos="fade-up" 
              data-aos-delay={400 + index * 100}
            >
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500
                                     bg-gradient-to-r ${link.gradient}`}
              />

              <div className="relative flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-20 rounded-lg transition-all duration-500
                                       group-hover:scale-125 group-hover:opacity-30"
                  style={{ backgroundColor: link.color }}
                />
                <div className="relative p-2 rounded-lg">
                  <link.icon
                    className="w-5 h-5 transition-all duration-500 group-hover:scale-110"
                    style={{ color: link.color }}
                  />
                </div>
              </div>

              {/* Text Container */}
              <div className="flex flex-col min-w-0">
                <span className="whitespace-nowrap text-xs font-semibold text-gray-200 group-hover:text-white transition-colors duration-300">
                  {link.displayName}
                </span>
                {link.subText && <span className="whitespace-nowrap text-[9px] sm:text-[10px] leading-tight text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{link.subText}</span>}
              </div>

              <ExternalLink
                className="ml-auto h-3 w-3 min-h-3 min-w-3 shrink-0 text-gray-500 group-hover:text-white
                                       opacity-0 group-hover:opacity-100 transition-all duration-300
                                       transform group-hover:translate-x-0 -translate-x-2"
              />

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                                       translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"
                />
              </div>
            </a>
          ))}
        </div>
  
      </div>
    </div>
  );
};

export default SocialLinks;
