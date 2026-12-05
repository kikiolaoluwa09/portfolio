import { motion, useReducedMotion } from "framer-motion";

const Experience = ({ darkMode = true }) => {
  const shouldReduceMotion = useReducedMotion();
  const experiences = [
    {
      title: "Mobile Engineering Intern",
      company: "Kuda Microfinance Bank",
      period: "August 2026 – October 2026",
      description:
        "Embedded with the Kuda for Business (K4B) mobile engineering team, working on the React Native codebase powering financial products for business owners across Nigeria.",
      achievements: [
        "Gained hands-on experience with Firestore data fetching, codebase architecture, app routing and component-based design patterns in a production fintech environment",
        "Delivered multiple features on a live production React Native application",

      ],
    },
    {
      title: "Mobile App Developer",
      company: "Pitchers international (Remote)",
      period: "March 2026 - Present",
      description:
        "As a Mobile App Developer at Pitchers International, I collaborated with other mobile engineers to develop and maintain the company’s mobile applications. I worked closely with cross-functional teams to design and implement user-friendly interfaces across devices using React Native.",
      achievements: [
        "Successfully collaborated to build and launch the company’s first mobile application, SabiGuy.",
        "Collaborated with cross-functional teams to design and implement user-friendly interfaces for mobile applications using React Native.",
      ],
    },
    {
      title: "Frontend Engineering Intern",
      company: "Rex Health (Remote)",
      period: "June 2025 – September 2025",
      description:
        "Developed and maintained the company’s marketing website using React, TypeScript, and Tailwind CSS. Collaborated with design teams to implement pixel-perfect UIs.",
      achievements: [
        "Maintained and enhanced the company’s application UI using React and JavaScript.",
        "Debugged and resolved UI inconsistencies, layout issues, and component rendering bugs.",
        "Implemented responsive, visually consistent designs with Tailwind CSS across device sizes.",
        "Refactored existing screens under supervision to improve readability, maintainability, and adherence to design standards.",
      ],
    },
    {
      title: "Frontend Engineering Intern",
      company: "Codveda (Remote)",
      period: "September 2025 – October 2025",
      description:
        "Focused on creating engaging user interfaces and improving user experience. Worked closely with UX designers to translate designs into functional components.",
      achievements: [
        "Built responsive web interfaces using HTML, CSS, and JavaScript for mobile, tablet, and desktop.",
        "Developed interactive UI features including form validation, real-time feedback, and dynamic DOM updates.",
        "Created reusable React components, applying state management and single-page navigation concepts.",
        "Integrated REST APIs, handling loading and error states for reliable data rendering.",
        "Refined UI and code quality based on feedback, focusing on clarity, responsiveness, and consistency.",
      ],
    },
  ];

  return (
    <section id="experience" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 text-center sm:mb-16"
        >
          <h2
            className={`text-3xl lg:text-4xl font-bold mb-4 ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Experience
          </h2>
          <p
            className={`font-hand text-xl lg:text-2xl ${
              darkMode ? "text-gray-100" : "text-gray-600"
            }`}
          >
            My professional journey
          </p>
        </motion.div>

        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.title}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.35,
                delay: shouldReduceMotion ? 0 : index * 0.05,
                ease: "easeOut",
              }}
              viewport={{ once: true, amount: 0.15 }}
              className={`rounded-lg border p-5 sm:p-6 ${
                darkMode
                  ? "bg-[#18181B] border-gray-800"
                  : "bg-white border-gray-200"
              }`}
            >
              <div className="mb-4 flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3
                    className={`text-xl font-semibold ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {exp.title}
                  </h3>
                  <p
                    className={`font-hand ${
                      darkMode ? "text-gray-100" : "text-gray-600"
                    }`}
                  >
                    {exp.company}
                  </p>
                </div>
                <span
                  className={`font-hand text-sm mt-2 md:mt-0 ${
                    darkMode ? "text-gray-200" : "text-gray-400"
                  }`}
                >
                  {exp.period}
                </span>
              </div>

              <p
                className={`font-hand mb-4 ${
                  darkMode ? "text-gray-100" : "text-gray-700"
                }`}
              >
                {exp.description}
              </p>

              <div>
                <h4
                  className={`text-sm font-semibold mb-2 ${
                    darkMode ? "text-gray-100" : "text-gray-600"
                  }`}
                >
                  Key Achievements:
                </h4>
                <ul className="list-disc space-y-1 pl-5">
                  {exp.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className={`font-hand text-sm ${
                        darkMode ? "text-gray-100" : "text-gray-700"
                      }`}
                    >
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
