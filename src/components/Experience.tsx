"use client";

import { useEffect, useRef, useState } from "react";

const experiences = [
  {
    date: "Dec 2025 – Present",
    company: "Disha Computer Institute",
    location: "Pune Narhe, Maharashtra, India",
    mode: "Work From Office",
    role: "IT Trainer & Full-Stack Development Instructor",
    description:
      "Conducted lectures and practical sessions across multiple batches, preparing lesson plans, assignments, and student assessments to ensure consistent learning outcomes.",
    points: [
      "Trained students in the Data Analyst track covering C, Python, Advanced Excel, Power BI, Tableau, and SQL.",
      "Delivered Full Stack Java training covering Hibernate, Spring, and Spring Boot.",
      "Delivered Full Stack Python training covering Django, Pandas, and Turtle.",
      "Guided students on academics and career opportunities while maintaining attendance and academic records."
    ],
    tech: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "Python",
      "Django",
      "SQL",
      "Power BI",
      "Tableau"
    ],
  },
  {
    date: "Jan 2024 – Jun 2024",
    company: "Seven Mentor & Training Pvt. Ltd.",
    location: "Pune, Maharashtra, India",
    mode: "Internship",
    role: "Full-Stack Java Development Intern",
    description:
      "Built scalable full-stack applications using Java, Spring Boot, and React.js as part of a cross-functional Agile team.",
    points: [
      "Built scalable full-stack applications using Java, Spring Boot, and React.js, boosting overall application performance by 25%.",
      "Developed and optimized RESTful APIs, cutting average API response time by 20%.",
      "Collaborated in Agile sprints with cross-functional teams, consistently delivering features on schedule."
    ],
    tech: [
      "Java",
      "Spring Boot",
      "React.js",
      "REST APIs",
      "Agile/Scrum",
      "Git"
    ],
  },
  {
    date: "Jan 2024 – Apr 2024",
    company: "Sanity Technologies Pvt. Ltd.",
    location: "Pune, Maharashtra, India",
    mode: "Internship",
    role: "Full-Stack Web Development Intern",
    description:
      "Built an NGO website using PHP CodeIgniter, JavaScript, and SQL, focused on connecting users to the platform and improving performance.",
    points: [
      "Built an NGO website using PHP CodeIgniter, JavaScript, and SQL, connecting 500+ users to the platform.",
      "Optimized database queries, improving page load times by 40%."
    ],
    tech: [
      "PHP",
      "CodeIgniter",
      "JavaScript",
      "SQL"
    ],
  }
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [inView, setInView] = useState(false);

  /* ===== TIMELINE SCROLL ===== */
  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const total = rect.height - windowHeight;
      const current = Math.min(Math.max(-rect.top, 0), total);

      setProgress(total > 0 ? current / total : 0);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ===== SECTION VISIBILITY ===== */
  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative pt-30 pb-20 bg-black text-white overflow-hidden"
    >
      {/* HEADING */}
      <div
        className={`absolute inset-x-0 top-0 flex justify-center pointer-events-none
          transition-all duration-1000 ease-out
          ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
        `}
      >
        <h2
          className="py-20 text-[3rem] sm:text-[4.5rem] md:text-[5.5rem] font-extrabold tracking-widest bg-linear-to-b from-white/30 to-white/5 bg-clip-text text-transparent"
        >
          EXPERIENCE
        </h2>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto mt-28 px-6">
        {/* ===== MOBILE TIMELINE ===== */}
        <div className="md:hidden absolute left-4 top-0 h-full">
          <div className="relative h-full w-0.75 bg-white/10 rounded-full">
            <div
              className="absolute top-0 w-0.75 rounded-full"
              style={{
                height: `${progress * 100}%`,
                background:
                  "linear-gradient(180deg, #f12711, #f5af19, #f7ff00)",
              }}
            />
            <div
              className="absolute -left-1.5"
              style={{ top: `calc(${progress * 100}% - 8px)` }}
            >
              <div className="w-4 h-4 rounded-full bg-white" />
            </div>
          </div>
        </div>

        {/* ===== DESKTOP / TABLET TIMELINE ===== */}
        <div className="hidden md:block absolute left-1/3 top-0 h-full -translate-x-1/2">
          <div className="relative h-full w-0.5 bg-white/10">
            <div
              className="absolute top-0 w-0.5"
              style={{
                height: `${progress * 100}%`,
                background:
                  "linear-gradient(180deg, #f12711, #f5af19, #f7ff00)",
              }}
            />
            <div
              className="absolute left-1/2 -translate-x-1/2"
              style={{ top: `calc(${progress * 100}% - 6px)` }}
            >
              <div className="w-3 h-3 rounded-full bg-white" />
            </div>
          </div>
        </div>

        {/* EXPERIENCE BLOCKS */}
        <div className="space-y-16 md:space-y-32">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className={`grid grid-cols-1 md:grid-cols-[1fr_80px_2fr] gap-5 items-start pl-10 md:pl-0 transition-all duration-1000 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* META */}
              <div className="text-sm text-gray-400">
                <div className="uppercase tracking-wide text-xs mb-1">
                  {exp.date}
                </div>
                <h3 className="text-2xl font-semibold mb-1 bg-linear-to-r from-orange-400 via-yellow-400 to-yellow-400 bg-clip-text text-transparent">
                  {exp.company}
                </h3>
                <div className="text-gray-500">{exp.location}</div>
                <div className="text-gray-500">{exp.mode}</div>
              </div>

              <div className="hidden md:block" />

              {/* CONTENT */}
              <div>
                <h4 className="text-3xl md:text-2xl font-semibold mb-2 bg-linear-to-r from-orange-400 via-yellow-400 to-yellow-400 bg-clip-text text-transparent">
                  {exp.role}
                </h4>

                <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                  {exp.description}
                </p>

                <ul className="space-y-2 text-gray-300 leading-relaxed">
                  {exp.points.map((p, idx) => (
                    <li key={idx}>• {p}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-6">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs rounded-full border border-white/25 text-gray-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}