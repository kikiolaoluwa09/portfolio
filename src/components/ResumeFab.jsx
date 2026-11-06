import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Download, ExternalLink, FileText } from "lucide-react";
import { useState } from "react";
import AnimatedButton from "./AnimatedButton";

const ResumeFab = ({ darkMode = true }) => {
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleDownload = () => {
    try {
      const link = document.createElement("a");
      link.href = "/Adeniran Kikiolaoluwa Resume.pdf";
      link.download = "Adeniran_Kikiolaoluwa_Resume.pdf";
      link.click();
    } catch (error) {
      console.error("Download failed:", error);
      window.open("/Adeniran Kikiolaoluwa Resume.pdf", "_blank");
    }
  };

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-8 sm:right-6 lg:right-10">
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="resume-actions"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-end gap-1.5"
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
                <span className="font-hand text-xs">Recommended</span>
                <span>View Live CV</span>
              </span>
            </AnimatedButton>

            <AnimatedButton
              darkMode={darkMode}
              onClick={handleDownload}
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
        aria-expanded={isOpen}
        aria-controls="resume-actions"
        aria-label={isOpen ? "Close resume options" : "Open resume options"}
        onClick={() => setIsOpen((open) => !open)}
        className={`h-14 w-14 shadow-xl sm:h-16 sm:w-16 ${
          darkMode
            ? "bg-gray-800 text-white hover:bg-gray-700"
            : "bg-gray-200 text-gray-900 hover:bg-gray-300"
        }`}
      >
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={shouldReduceMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 180, damping: 20 }}
        >
          {isOpen ? <FileText size={22} /> : <Download size={22} />}
        </motion.span>
      </AnimatedButton>
    </div>
  );
};

export default ResumeFab;
