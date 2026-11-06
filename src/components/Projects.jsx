import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import AnimatedButton from "./AnimatedButton";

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
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 36, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 22,
        mass: 0.8,
      },
    },
  };

  return (
    <section id="projects" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 text-center sm:mb-16"
        >
          <motion.h2
            className={`text-3xl lg:text-4xl font-bold mb-4 bg-linear-to-r bg-clip-text text-transparent ${
              darkMode ? "from-white to-gray-300" : "from-gray-900 to-gray-600"
            }`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            Projects
          </motion.h2>
          <motion.p
            className={`font-hand text-xl lg:text-2xl ${
              darkMode ? "text-gray-100" : "text-gray-600"
            }`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
          >
            Some of my recent work
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3"
        >
          {projects.map((project, _index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              onMouseMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty(
                  "--spotlight-x",
                  `${event.clientX - bounds.left}px`,
                );
                event.currentTarget.style.setProperty(
                  "--spotlight-y",
                  `${event.clientY - bounds.top}px`,
                );
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.removeProperty("--spotlight-x");
                event.currentTarget.style.removeProperty("--spotlight-y");
              }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: -6,
                      scale: 1.01,
                      rotateX: 1,
                      transition: {
                        type: "spring",
                        stiffness: 180,
                        damping: 24,
                        mass: 0.8,
                      },
                    }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
              transition={{ type: "spring", stiffness: 180, damping: 24, mass: 0.8 }}
              className={`group relative transform-gpu overflow-hidden rounded-xl border p-6 backdrop-blur-sm transition-all duration-500 ${
                darkMode
                  ? "bg-gray-900/50 border-gray-800/50 hover:border-gray-700/70"
                  : "bg-white/50 border-gray-200/50 hover:border-gray-300/70"
              }`}
            >
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(220px circle at var(--spotlight-x) var(--spotlight-y), rgba(255,255,255,0.2), transparent 68%)",
                  padding: "1px",
                }}
              />

              <div
                className="pointer-events-none absolute inset-0 bg-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(280px circle at var(--spotlight-x) var(--spotlight-y), rgba(255,255,255,0.1), transparent 70%)",
                }}
              />

              {/* Background gradient */}
              <motion.div
                className={`absolute inset-0 bg-linear-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                  darkMode
                    ? "from-gray-800/10 via-transparent to-gray-700/10"
                    : "from-gray-200/10 via-transparent to-gray-300/10"
                }`}
                initial={false}
              />

              {/* Hover glow effect */}
              <motion.div
                className={`absolute -inset-1 bg-linear-to-r rounded-xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10 ${
                  darkMode
                    ? "from-gray-700/20 via-gray-600/10 to-gray-700/20"
                    : "from-gray-300/20 via-gray-400/10 to-gray-300/20"
                }`}
                initial={false}
              />

              <motion.div
                className="relative z-10"
                initial={{ opacity: 0.92 }}
                whileHover={{ opacity: 1, y: shouldReduceMotion ? 0 : -2 }}
                transition={{ duration: 0.25 }}
              >
                <motion.h3
                  className={`relative mb-4 text-xl font-semibold transition-colors duration-300 ${
                    darkMode
                      ? "group-hover:text-white"
                      : "group-hover:text-gray-900"
                  }`}
                  whileHover={shouldReduceMotion ? undefined : { x: 2 }}
                >
                  {project.title}
                  <motion.span
                    aria-hidden="true"
                    className={`absolute -bottom-1 left-0 h-px bg-current ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                    initial={{ width: "0%" }}
                    whileHover={{ width: "34%" }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                  />
                </motion.h3>

                <motion.p
                  className={`font-hand text-sm leading-relaxed mb-4 transition-colors duration-300 ${
                    darkMode
                      ? "text-gray-100 group-hover:text-white"
                      : "text-gray-600 group-hover:text-gray-700"
                  }`}
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1 }}
                >
                  {project.description}
                </motion.p>

                <motion.div
                  className="flex flex-wrap gap-2 mb-6"
                  initial={{ opacity: 0.7 }}
                  whileHover={{ opacity: 1 }}
                >
                  {project.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{
                        scale: 1,
                        opacity: 1,
                        transition: { delay: techIndex * 0.1 },
                      }}
                      whileHover={{
                        y: -3,
                        scale: 1.06,
                        backgroundColor: "rgba(75, 85, 99, 0.8)",
                      }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                      transition={{ type: "spring", stiffness: 350, damping: 18 }}
                      className={`px-3 py-1 text-xs rounded-full transition-all duration-300 ${
                        darkMode
                          ? "bg-gray-800/70 text-gray-100 hover:text-white"
                          : "bg-gray-200/70 text-gray-700 hover:text-gray-900"
                      }`}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>

                <motion.div
                  className="flex flex-wrap gap-2 sm:gap-4"
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1, x: shouldReduceMotion ? 0 : 2 }}
                >
                  {project.githubUrl && (
                    <AnimatedButton
                      as="a"
                      darkMode={darkMode}
                      variant="ghost"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon={<Github size={16} />}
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
                      icon={<ExternalLink size={16} />}
                    >
                      Live Demo
                    </AnimatedButton>
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
