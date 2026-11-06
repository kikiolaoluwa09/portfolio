import { motion, useReducedMotion } from "framer-motion";

const AnimatedButton = ({
  as = "button",
  children,
  darkMode = true,
  icon,
  variant = "surface",
  className = "",
  contentClassName = "",
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];
  const isSurface = variant === "surface";
  const isIcon = variant === "icon";

  const baseClassName = isSurface
    ? `group relative overflow-hidden rounded-lg px-5 py-2.5 transition-colors duration-300 ${
        darkMode
          ? "bg-gray-800 text-gray-100 hover:bg-gray-700"
          : "bg-gray-200 text-gray-900 hover:bg-gray-300"
      }`
    : isIcon
      ? `rounded-full p-2 transition-colors duration-300 ${
          darkMode ? "hover:bg-gray-800/50" : "hover:bg-gray-200/50"
        }`
      : `relative rounded-xl px-4 py-2 transition-colors duration-300 ${
          darkMode
            ? "text-gray-100 hover:text-white"
            : "text-gray-600 hover:text-gray-900"
        }`;

  return (
    <Component
      whileHover={
        shouldReduceMotion
          ? undefined
          : isIcon
            ? { scale: 1.05, rotate: 4 }
            : { scale: 1.02, y: -1 }
      }
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 24,
        mass: 0.7,
      }}
      className={`${baseClassName} transform-gpu ${className}`}
      {...props}
    >
      {isSurface && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-gray-500/10 via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          initial={false}
          whileHover={shouldReduceMotion ? undefined : { x: "8%" }}
        />
      )}
      <span className={`relative flex items-center justify-center gap-2 ${contentClassName}`}>
        {icon}
        {children}
      </span>
    </Component>
  );
};

export default AnimatedButton;
