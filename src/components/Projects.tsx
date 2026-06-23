"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

function ProjectCard({
  title,
  year,
  type,
  description,
  tech,
  image,
  live,
  github,
  placeholder = false,
}: {
  title: string;
  year: string;
  type: string;
  description: string;
  tech?: string[];
  image?: string;
  live?: string;
  github?: string;
  placeholder?: boolean;
}) {
  return (
    <div
      className="relative flex flex-col p-4 md:p-2 md:flex-row min-h-80 md:h-full rounded-3xl overflow-hidden bg-white/4 border border-white/10 backdrop-blur-xl"
    >
      {/* CONTENT */}
      <div className="flex flex-col justify-between md:p-4 md:w-1/2">
        <div>
          <span className="inline-block mb-4 px-4 py-1 text-xs rounded-full border border-orange text-orange-400">
            {year} · {type}
          </span>

          <h3 className="text-2xl md:text-3xl font-semibold mb-3 bg-linear-to-r from-orange-500 via-amber-500 to-yellow-400 bg-clip-text text-transparent">
            {title}
          </h3>

          <p className="text-sm text-gray-400 leading-relaxed">
            {description}
          </p>

          {tech && (
            <div className="flex flex-wrap gap-2 mt-5">
              {tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs rounded-full border border-white/10 text-gray-300"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>

        {!placeholder && (
          <div className="flex gap-3 mt-6">
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="project-circle"
              >
                ↗
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-circle"
              >
                <i className="devicon-github-original text-[20px]" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* IMAGE */}
      {!placeholder && image && (
        <div className="relative md:w-full h-45 md:h-full">
          <Image
            src={image}
            alt={title}
            fill
            className="object-contain"
          />
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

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
      id="projects"
      ref={sectionRef}
      className="relative md:pt-10 md:pb-10 bg-black overflow-hidden scroll-mt-30"
    >
      {/* HEADING */}
      <div
        className={`
          absolute inset-x-0 top-0 flex justify-center pointer-events-none
          transition-all duration-1000 ease-out
          ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}
        `}
      >
        <h2
          className="text-[4rem] sm:text-[5rem] md:text-[5.5rem] font-extrabold tracking-widest bg-linear-to-b from-white/15 to-white/5 bg-clip-text text-transparent select-none"
        >
          PROJECTS
        </h2>
      </div>

      {/* CONTENT */}
      <div
        className="relative z-10 max-w-7xl mx-auto mt-28 sm:mt-32 grid grid-cols-1 md:grid-cols-1 gap-8 md:gap-10 px-6 pb-10"
      >
        <div
          className={`transition-all duration-1000 ease-out delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 -y-16"}`}
        >
          <ProjectCard
            title="Image Editing Tool"
            year="2023"
            type="Desktop Application"
            description="A high-performance C++ tool for real-time image transformations, implementing filters, rotation, cropping, and resizing through an optimized pixel-processing pipeline. Reduced processing latency by 35% through memory-efficient algorithms and multi-threaded execution for high-resolution images."
            tech={[
              "C++",
              "OpenCV",
              "Multi-threading",
              "Image Processing Algorithms"
            ]}
            image="/image-editing-tool.png"
          />
        </div>

        <div
          className={`transition-all duration-1000 ease-out delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 -y-16"}`}
        >
          <ProjectCard
            title="Cryptography System"
            year="2023"
            type="Security Application"
            description="Implemented AES encryption via the Java Cryptography Architecture (JCA) to secure sensitive application data end-to-end. Maintained 99.9% data confidentiality across test scenarios while keeping encryption and decryption performance optimized."
            tech={[
              "Java",
              "Java Cryptography Architecture (JCA)",
              "AES Encryption"
            ]}
            image="/cryptography-system.png"
          />
        </div>

        <div
          className={`transition-all duration-1000 ease-out delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 -y-16"}`}
        >
          <ProjectCard
            title="Plant Paradise"
            year="2023"
            type="E-Commerce Application"
            description="A full e-commerce front-end with secure user authentication, product catalog browsing, and a streamlined checkout flow built on a SQLite-backed Python application. Optimized cart functionality and session handling, boosting user engagement by 30% and reducing cart-abandonment during checkout."
            tech={[
              "Python",
              "SQLite",
              "HTML",
              "CSS",
              "JavaScript"
            ]}
            image="/plant-paradise.png"
            github="https://github.com/shantanuvalekar"
          />
        </div>

        <div
          className={`transition-all duration-1000 ease-out delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 -y-16"}`}
        >
          <ProjectCard
            title="Grocery Store Management System"
            year="2023"
            type="Full-Stack Web Application"
            description="A scalable full-stack React application with real-time inventory tracking, low-stock alerts, and category-wise product management for store operations. Automated stock management workflows using Express.js and MongoDB, reducing manual inventory work by 40% and minimizing stock-entry errors."
            tech={[
              "Node.js",
              "React.js",
              "Express.js",
              "MongoDB"
            ]}
            image="/grocery-store.png"
            github="https://github.com/shantanuvalekar"
          />
        </div>
      </div>
    </section>
  );
}