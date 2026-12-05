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
  const Component = as;
  const isSurface = variant === "surface";
  const isIcon = variant === "icon";

  const baseClassName = isSurface
    ? `group relative inline-flex overflow-hidden rounded-lg px-5 py-2.5 transition-colors duration-150 ${
        darkMode
          ? "bg-[#18181B] text-gray-100 hover:bg-[#232327]"
          : "bg-gray-200 text-gray-900 hover:bg-gray-300"
      }`
    : isIcon
      ? "inline-flex items-center justify-center rounded-full p-2"
      : `relative inline-flex rounded-xl px-4 py-2 transition-colors duration-150 ${
          darkMode
            ? "text-gray-100 hover:text-white"
            : "text-gray-600 hover:text-gray-900"
        }`;

  return (
    <Component className={`${baseClassName} ${className}`} {...props}>
      <span className={`relative flex items-center justify-center gap-2 ${contentClassName}`}>
        {icon}
        {children}
      </span>
    </Component>
  );
};

export default AnimatedButton;
