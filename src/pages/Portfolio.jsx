
import {
  ExternalLink,
  CalendarDays,
  UserRound,
  Layers,
} from "lucide-react";

import Contact from "./Contact";

const projects = [
  {
    title: "Elite Design Arcvibe",
    subtitle: "Modern Interior Design & Architecture Platform",
    image: "/projects/el.png",
    client: "Elite Design Arcvibe",
    time: "Currently Working",
    tech: "React, Node.js, Express.js, Tailwind CSS",
    live: "https://elitedesignsarcvibe.com/",
  },
  {
    title: "FinSwipX",
    subtitle: "AI-Powered FinTech & Digital Banking Platform",
    image: "/projects/finswip.png",
    client: "FinSwipX",
    time: "Currently Working",
    tech: "Next.js, React.js, Tailwind CSS, Framer Motion, Three.js",
    live: "https://finswipx.com/",
  },
  {
    title: "Ruhi Interiors",
    subtitle: "Modern Interior Design Platform",
    image: "/projects/r.png",
    client: "Ruhi Interiors",
    time: "Jan 2025 – Jul 2025",
    tech: "React, Node.js, Express.js, Tailwind CSS",
    live: "https://ruhiinteriors.com/",
  },
  {
    title: "Buyeco E-Commerce",
    subtitle: "Modern Multi-Product E-Commerce Platform",
    image: "/projects/b.png",
    client: "Buyeco",
    time: "Aug 2025 – Nov 2025",
    tech: "React, Node.js, Express.js, Tailwind CSS",
    live: "https://buyeco.com/",
  },
  {
    title: "Harborview Health Website",
    subtitle: "Modern Healthcare Website UI/UX Experience",
    image: "/projects/hos.png",
    client: "Personal Project",
    time: "2 Months",
    tech: "React, Node.js, Express.js, MongoDB, Tailwind CSS",
    live: "https://harborviewhealth.netlify.app/",
  },
  {
    title: "FORGE Athletic Club",
    subtitle: "Premium Fitness & Gym Website UI/UX Experience",
    image: "/projects/gym.png",
    client: "Personal Project",
    time: "2 Months",
    tech: "React, Node.js, Express.js, MongoDB, Tailwind CSS",
    live: "https://forgegymweb.netlify.app/",
  },
  {
    title: "LUMINA Restaurant",
    subtitle: "Premium Restaurant UI/UX Experience",
    image: "/projects/e.png",
    client: "Personal Project",
    time: "2 Months",
    tech: "React, Node.js, Express.js, MongoDB, Tailwind CSS",
    live: "https://demorestaurant-web.netlify.app/",
  },
  {
    title: "Hospital Management System",
    subtitle: "Smart Clinic & Patient Management Solution",
    image:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1200&auto=format&fit=crop",
    client: "Private Clinic",
    time: "6 Months",
    tech: "MERN Stack, JWT Authentication",
    live: "#",
  },
];

const Portfolio = () => {
  return (
    <main className="bg-white text-black dark:bg-[#0A0A0A] dark:text-white transition-colors duration-300">

      {/* HERO */}
      <section className="px-6 md:px-12 lg:px-20 pt-24 pb-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between gap-5 py-4">
            <div>
              <p className="text-xs uppercase tracking-[2px] text-gray-500">
                Selected Projects
              </p>
              <h2 className="mt-2 text-2xl md:text-3xl font-bold">
                Work & Experience
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-6 md:px-12 lg:px-20 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16 md:space-y-20">

            {projects.map((project, index) => (
              <article key={project.title} className="group">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">

                  {/* IMAGE */}
                  <div
                    className={`
                      relative overflow-hidden rounded-2xl
                      border border-gray-200 dark:border-white/10
                      bg-gray-100 dark:bg-[#111111]
                      ${index % 2 !== 0 ? "lg:order-2" : ""}
                    `}
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading={index < 2 ? "eager" : "lazy"}
                        className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </div>
                  </div>

                  {/* DETAILS */}
                  <div
                    className={`
                      flex flex-col justify-center
                      ${index % 2 !== 0 ? "lg:order-1" : ""}
                    `}
                  >
                    <p className="text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-[3px]">
                      Featured Project
                    </p>

                    <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                      {project.title}
                    </h2>

                    <p className="mt-4 text-base md:text-lg leading-8 text-gray-600 dark:text-gray-400">
                      {project.subtitle}
                    </p>

                    {/* PROJECT INFORMATION */}
                    <div className="mt-7 border-t border-gray-200 dark:border-white/10">

                      {/* CLIENT */}
                      <div className="flex items-center gap-4 py-4 border-b border-gray-200 dark:border-white/10">
                        <UserRound
                          size={18}
                          className="text-blue-500 shrink-0"
                        />
                        <div>
                          <p className="text-[10px] uppercase tracking-[2px] text-gray-500">
                            Client
                          </p>
                          <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                            {project.client}
                          </p>
                        </div>
                      </div>

                      {/* DURATION */}
                      <div className="flex items-center gap-4 py-4 border-b border-gray-200 dark:border-white/10">
                        <CalendarDays
                          size={18}
                          className="text-blue-500 shrink-0"
                        />
                        <div>
                          <p className="text-[10px] uppercase tracking-[2px] text-gray-500">
                            Project Duration
                          </p>
                          <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                            {project.time}
                          </p>
                        </div>
                      </div>

                      {/* TECHNOLOGIES */}
                      <div className="py-5 border-b border-gray-200 dark:border-white/10">
                        <div className="flex items-center gap-3 mb-3">
                          <Layers size={18} className="text-blue-500" />
                          <p className="text-[10px] uppercase tracking-[2px] text-gray-500">
                            Technologies & Tools
                          </p>
                        </div>

                        <div className="rounded-xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/[0.035] px-5 py-4">
                          <div className="flex flex-wrap items-center gap-y-2">
                            {project.tech.split(",").map((technology, techIndex) => (
                              <span
                                key={technology}
                                className="inline-flex items-center text-sm font-medium text-gray-700 dark:text-gray-300"
                              >
                                <span className="text-blue-500 mr-2">✦</span>
                                {technology.trim()}
                                {techIndex !== project.tech.split(",").length - 1 && (
                                  <span className="mx-3 text-gray-300 dark:text-white/20">
                                    /
                                  </span>
                                )}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* VIEW LIVE */}
                    <div className="mt-6">
                      {project.live !== "#" ? (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/live inline-flex items-center gap-4 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-blue-600/20"
                        >
                          <span>View Live</span>
                          <ExternalLink
                            size={17}
                            className="transition-transform duration-300 group-hover/live:translate-x-1 group-hover/live:-translate-y-1"
                          />
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-sm text-gray-500">
                          Project preview unavailable
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* SEPARATOR */}
                {index !== projects.length - 1 && (
                  <div className="mt-16 md:mt-20 border-t border-gray-200 dark:border-white/10" />
                )}
              </article>
            ))}

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <Contact />
    </main>
  );
};

export default Portfolio;
