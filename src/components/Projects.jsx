import { motion, useReducedMotion } from "framer-motion";
import { FaDatabase, FaFolderOpen, FaReact } from "react-icons/fa";
import {
  SiCss3,
  SiEslint,
  SiExpo,
  SiHtml5,
  SiGithub,
  SiJavascript,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import AnimatedButton from "./AnimatedButton";
import FlaticonIcon from "./FlaticonIcon";

const technologyLogos = {
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  "Expo (React Native)": { Icon: SiExpo, color: "expo" },
  "NativeWind (Tailwind)": { Icon: SiTailwindcss, color: "#06B6D4" },
  "Zustand/Context": { Icon: FaDatabase, color: "#826E56" },
  "Expo (Eas)": { Icon: SiExpo, color: "expo" },
  "React Native": { Icon: TbBrandReactNative, color: "#61DAFB" },
  "Context-based state management": { Icon: FaReact, color: "#61DAFB" },
  "Modular folder structure": { Icon: FaFolderOpen, color: "#F59E0B" },
  Supabase: { Icon: SiSupabase, color: "#3ECF8E" },
  Nativewind: { Icon: SiTailwindcss, color: "#06B6D4" },
  "Context/Zustand for state": { Icon: FaDatabase, color: "#826E56" },
  React: { Icon: FaReact, color: "#61DAFB" },
  Vite: { Icon: SiVite, color: "#646CFF" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  HTML: { Icon: SiHtml5, color: "#E34F26" },
  CSS: { Icon: SiCss3, color: "#1572B6" },
  ESLint: { Icon: SiEslint, color: "#4B32C3" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  "React Libraries": { Icon: FaReact, color: "#61DAFB" },
};

const Projects = ({ darkMode = true }) => {
  const shouldReduceMotion = useReducedMotion();
  const projects = [
    {
      title: "SABIGUY",
      description:
        "Collaborated as one of the React Native developers on a cross-functional team to develop and ship Sabiguy, an on-demand logistics and services platform now live on Google Play.",
      technologies: [
        "TypeScript",
        "Expo (React Native)",
        "NativeWind (Tailwind)",
        "Zustand/Context",
        "Expo (Eas)",
      ],
       liveUrl: "https://play.google.com/store/apps/details?id=com.sabiguy.mobile",
    },
    {
      title: "FOOD DELIVERY MOBILE APP",
      description:
        "Built a polished, TypeScript-first food-delivery mobile prototype using Expo (React Native) demonstrating end-to-end app design: reusable, typed UI components, responsive layouts, and client-side state management for smooth user interaction.",
      technologies: [
        "TypeScript",
        "Expo (React Native)",
        "NativeWind (Tailwind)",
        "Zustand/Context",
      ],
      githubUrl: "https://github.com/kikiolaoluwa09/food-delivery-app-",
      // liveUrl: "https://ecommerce-demo.netlify.app",
    },
    {
      title: "HABIT TRACKING MOBILE APP",
      description:
        "Built a TypeScript-first habit-tracking mobile prototype demonstrating end-to-end app design: reusable, typed components, predictable state management, and persistent storage for habits and completion data.",
      technologies: [
        "TypeScript",
        "React Native",
        "Context-based state management",
        "Modular folder structure",
      ],
      githubUrl: "https://github.com/kikiolaoluwa09/Habit-Tracking-App",
      // liveUrl: "https://taskmanager-demo.netlify.app",
    },
    {
      title: "FULLSTACK THREADS CLONE (SOCIAL FEED MOBILE APP)",
      description:
        "Built a mobile clone of a social feed platform using React Native and TypeScript with Supabase backend. Developed reusable UI components, responsive layouts, and thread-style feed interactions, demonstrating component structuring, state management, and mobile-first design principles.",
      technologies: [
        "TypeScript",
        "React Native",
        "Supabase",
        "Nativewind",
        "Context/Zustand for state",
      ],
      githubUrl: "https://github.com/kikiolaoluwa09/threads-clone",
      // liveUrl: "https://weather-dashboard-demo.netlify.app",
    },
    {
      title: "NETFLIX-STYLE STREAMING WEB UI",
      description:
        "Built a responsive Netflix-style streaming UI using React and Vite, focused on modern, component-driven development. Developed modular UI components (media cards, hero banners) and implemented a clear folder structure with tooling for clean code and fast builds.",
      technologies: ["React", "Vite", "JavaScript", "HTML", "CSS", "ESLint"],
      githubUrl: "https://github.com/kikiolaoluwa09/Netflix-Clone-Reactjs",
    },
    {
      title: "REX HEALTH MARKETING WEBSITE",
      description:
        "Built a responsive marketing website for a healthcare startup, collaborating with senior developers using React, JavaScript, Tailwind CSS, and other React libraries.",
      technologies: ["React", "Vite", "JavaScript", "HTML", "Tailwind CSS", "React Libraries"],
      // githubUrl: "https://github.com/kikiolaoluwa09/Netflix-Clone-Reactjs",
       liveUrl: "https://myrexhealth.com/",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.06 },
    },
  };

  const cardVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.35, ease: "easeOut" },
    },
  };

  return (
    <section id="projects" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 text-center sm:mb-16"
        >
          <h2
            className={`text-3xl lg:text-4xl font-bold mb-4 bg-linear-to-r bg-clip-text text-transparent ${
              darkMode ? "from-white to-gray-300" : "from-gray-900 to-gray-600"
            }`}
          >
            Projects
          </h2>
          <p
            className={`font-hand text-xl lg:text-2xl ${
              darkMode ? "text-gray-100" : "text-gray-600"
            }`}
          >
            Some of my recent work
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 items-stretch gap-3 sm:gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3"
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              variants={cardVariants}
              className={`group relative flex h-full flex-col overflow-hidden rounded-xl border p-3 backdrop-blur-sm transition-colors duration-150 sm:p-6 ${
                index % 2 === 1 ? "mt-8 md:mt-0" : ""
              } ${
                darkMode
                  ? "bg-[#18181B] border-gray-800/50 hover:border-gray-700/70"
                  : "bg-white/50 border-gray-200/50 hover:border-gray-300/70"
              }`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100 ${
                  darkMode
                    ? "bg-linear-to-br from-gray-800/20 via-transparent to-gray-700/10"
                    : "bg-linear-to-br from-gray-200/20 via-transparent to-gray-300/10"
                }`}
              />
              <div className="relative z-10 flex h-full flex-col">
                <h3
                  className={`relative mb-3 text-base font-semibold leading-snug sm:mb-4 sm:text-xl ${
                    darkMode
                      ? "group-hover:text-white"
                      : "group-hover:text-gray-900"
                  }`}
                >
                  {project.title}
                </h3>

                <p
                  className={`mb-3 text-xs leading-relaxed sm:mb-4 sm:text-sm ${
                    darkMode
                      ? "text-gray-200 group-hover:text-white"
                      : "text-gray-600 group-hover:text-gray-700"
                  }`}
                >
                  {project.description}
                </p>

                <div className="mb-3 flex flex-wrap gap-1.5 sm:mb-4 sm:gap-2">
                  {project.technologies.map((tech) => {
                    const logo = technologyLogos[tech];
                    const Logo = logo?.Icon;
                    const color = logo?.color === "expo"
                      ? darkMode ? "#FFFFFF" : "#000020"
                      : logo?.color;

                    return (
                      <span
                        key={tech}
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] transition-colors duration-150 sm:gap-1.5 sm:px-3 sm:text-xs ${
                          darkMode
                            ? "bg-gray-800/70 text-gray-100 hover:text-white"
                            : "bg-gray-200/70 text-gray-700 hover:text-gray-900"
                        }`}
                      >
                        {Logo ? (
                          <Logo aria-hidden="true" className="shrink-0 text-xs sm:text-sm" style={{ color }} />
                        ) : (
                          <FlaticonIcon name="folder" className="shrink-0 text-xs sm:text-sm" />
                        )}
                        {tech}
                      </span>
                    );
                  })}
                </div>

                <div
                  className={`mt-auto flex flex-wrap gap-1 border-t pt-3 sm:gap-4 sm:pt-4 ${
                    darkMode ? "border-white/10" : "border-gray-900/10"
                  }`}
                >
                  {project.githubUrl && (
                    <AnimatedButton
                      as="a"
                      darkMode={darkMode}
                      variant="ghost"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whitespace-nowrap !px-2 !py-1.5 text-xs sm:!px-4 sm:!py-2 sm:text-sm"
                      icon={
                        <SiGithub
                          size={16}
                          style={{ color: darkMode ? "#F0F6FC" : "#181717" }}
                        />
                      }
                    >
                      Code
                    </AnimatedButton>
                  )}
                  {project.liveUrl && (
                    <AnimatedButton
                      as="a"
                      darkMode={darkMode}
                      variant="ghost"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="whitespace-nowrap !px-2 !py-1.5 text-xs sm:!px-4 sm:!py-2 sm:text-sm"
                      icon={<FlaticonIcon name="arrow-up-right-from-square" />}
                    >
                      Live Demo
                    </AnimatedButton>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
