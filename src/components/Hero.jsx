import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Download, ExternalLink, FileText, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import image from "../assets/profile.jpg";
import AnimatedButton from "./AnimatedButton";

const Hero = ({ darkMode = true }) => {
  const [isResumeMenuOpen, setIsResumeMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useSpring(useMotionValue(0), {
    stiffness: 90,
    damping: 24,
    mass: 0.7,
  });
  const pointerY = useSpring(useMotionValue(0), {
    stiffness: 90,
    damping: 24,
    mass: 0.7,
  });
  const imageX = useTransform(pointerX, (value) => value * 0.35);
  const imageY = useTransform(pointerY, (value) => value * 0.35);

  const handlePointerMove = (event) => {
    if (shouldReduceMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - bounds.left - bounds.width / 2);
    pointerY.set(event.clientY - bounds.top - bounds.height / 2);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleResumeDownload = () => {
    try {
      const link = document.createElement("a");
      link.href = "/Adeniran Kikiolaoluwa Resume.pdf";
      link.download = "Adeniran_Kikiolaoluwa_Resume.pdf";
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download failed:", error);
      window.open("/Adeniran Kikiolaoluwa Resume.pdf", "_blank");
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      {/* Background gradient */}
      <motion.div
        className={`absolute inset-0 bg-linear-to-br ${
          darkMode
            ? "from-gray-900/20 via-transparent to-gray-800/20"
            : "from-gray-100/20 via-transparent to-gray-200/20"
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16"
      >
        {/* Left content section */}
        <motion.div
          variants={itemVariants}
          className="space-y-6 text-center lg:text-left order-2 lg:order-1"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
              <motion.span
                className={`bg-linear-to-r bg-clip-text text-transparent inline-block ${
                  darkMode
                    ? "from-white via-gray-200 to-gray-400"
                    : "from-gray-900 via-gray-700 to-gray-500"
                }`}
                whileHover={{
                  backgroundPosition: ["0%", "100%"],
                  transition: { duration: 1 },
                }}
                style={{ backgroundSize: "200%" }}
              >
                Hi, I’m Kikiolaoluwa Adeniran
              </motion.span>
            </h1>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className={`font-hand text-lg lg:text-xl leading-relaxed mx-auto lg:mx-0 max-w-xl ${
              darkMode ? "text-gray-100" : "text-gray-600"
            }`}
          >
            Mobile Engineer, i build cool things for fun.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
          >


            <AnimatedButton
              as="a"
              darkMode={darkMode}
              href="mailto:adeniran.kikiolaoluwa0409@gmail.com"
              icon={<Mail size={16} />}
            >
              Email
            </AnimatedButton>

            <AnimatedButton
              as="a"
              darkMode={darkMode}
              href="https://www.linkedin.com/in/kikiolaoluwa-adeniran-bb1b91336/"
              target="_blank"
              rel="noopener noreferrer"
              icon={<Linkedin size={16} />}
            >
              LinkedIn
            </AnimatedButton>

          </motion.div>
        </motion.div>

        {/* Right image section */}
        <motion.div
          variants={itemVariants}
          style={{ x: shouldReduceMotion ? 0 : imageX, y: shouldReduceMotion ? 0 : imageY }}
          className="hidden justify-center lg:order-2 lg:flex"
        >
          <motion.div
            whileHover={{
              scale: 1.02,
              rotate: [0, -0.5, 0.5, 0],
              transition: { duration: 0.8, ease: "easeInOut" },
            }}
            className={`relative transform-gpu w-72 h-80 sm:w-80 sm:h-96 lg:w-96 lg:h-112 rounded-2xl overflow-hidden shadow-2xl ${
              darkMode
                ? "bg-black"
                : "bg-linear-to-br from-gray-100 to-gray-300"
            }`}
          >
            {/* Animated background */}
            <motion.div
              className={`absolute inset-0 ${
                darkMode
                  ? "bg-linear-to-br from-gray-600/20 to-gray-800/20"
                  : "bg-linear-to-br from-gray-200/20 to-gray-400/20"
              }`}
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            />

            {/* Image container */}
            <div className="w-full h-full flex items-center justify-center relative z-10 p-2">
              <motion.div
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                <motion.img
                  src={image}
                  alt="Kikiolaoluwa Adeniran"
                  animate={{
                    scale: [1, 1.02, 1],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="w-full h-full object-cover rounded-lg"
                />
              </motion.div>
            </div>

            {/* Subtle glow effect */}
            <motion.div
              className={`absolute -inset-2 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                darkMode
                  ? "bg-linear-to-r from-gray-700/30 to-gray-600/30"
                  : "bg-linear-to-r from-gray-300/30 to-gray-400/30"
              }`}
              initial={false}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-24 right-6 z-30 flex flex-col items-end gap-3 lg:right-12">
        <AnimatePresence>
          {isResumeMenuOpen && (
            <motion.div
              id="resume-actions"
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 190, damping: 25, mass: 0.8 }}
              className="flex flex-col items-end gap-2"
            >
              <AnimatedButton
                as="a"
                darkMode={darkMode}
                href="https://docs.google.com/document/d/1lhrN4YcKN9zhI0IGsIJ_JiCU-7XTnemP/edit?usp=sharing&ouid=108396963589868374345&rtpof=true&sd=true"
                target="_blank"
                rel="noopener noreferrer"
                icon={<ExternalLink size={17} />}
                contentClassName="gap-2"
                className="w-52 px-5 py-2.5 text-base shadow-lg"
              >
                <span className="flex flex-col items-start leading-tight">
                  <span className="font-hand text-xs">
                    Recommended
                  </span>
                  <span>View Live CV</span>
                </span>
              </AnimatedButton>

              <AnimatedButton
                darkMode={darkMode}
                onClick={handleResumeDownload}
                icon={<Download size={14} />}
                className="w-48 px-5 py-2 text-sm"
              >
                Download PDF
              </AnimatedButton>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatedButton
          darkMode={darkMode}
          variant="icon"
          aria-expanded={isResumeMenuOpen}
          aria-controls="resume-actions"
          aria-label={isResumeMenuOpen ? "Close resume options" : "Open resume options"}
          onClick={() => setIsResumeMenuOpen((isOpen) => !isOpen)}
          className={`h-16 w-16 shadow-xl ${
            darkMode
              ? "bg-gray-800 text-white hover:bg-gray-700"
              : "bg-gray-200 text-gray-900 hover:bg-gray-300"
          }`}
        >
          <motion.span
            animate={{ rotate: isResumeMenuOpen ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
          >
            {isResumeMenuOpen ? <FileText size={24} /> : <Download size={24} />}
          </motion.span>
        </AnimatedButton>
      </div>

      <AnimatedButton
        as="a"
        darkMode={darkMode}
        variant="ghost"
        href="#services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        whileHover={{ y: 4 }}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs tracking-[0.2em] uppercase ${
          darkMode ? "text-gray-200 hover:text-white" : "text-gray-500 hover:text-gray-700"
        }`}
      >
        <span>Scroll to explore</span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-current"
        />
      </AnimatedButton>
    </section>
  );
};

export default Hero;
