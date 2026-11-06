import { forwardRef } from "react";

const LiquidGlass = forwardRef(({
  as: Component = "div",
  darkMode = true,
  elevated = false,
  className = "",
  children,
  ...props
}, ref) => (
  <Component
    ref={ref}
    className={`liquid-glass ${darkMode ? "liquid-glass-dark" : "liquid-glass-light"} ${
      elevated ? "liquid-glass-elevated" : ""
    } ${className}`}
    {...props}
  >
    {children}
  </Component>
));

LiquidGlass.displayName = "LiquidGlass";

export default LiquidGlass;
