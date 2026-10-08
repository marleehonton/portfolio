import { forwardRef } from "react";

const Panel = forwardRef(function Panel(
  { as: Component = "div", className = "", children, ...props },
  ref
) {
  return (
    <Component
      ref={ref}
      className={`rounded-panel border-2 border-surface-border bg-surface ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
});

export default Panel;
