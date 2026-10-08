import useScrollEntrance from "../hooks/useScrollEntrance";

function ScrollReveal({ as: Component = "div", className = "", children, ...props }) {
  const { ref, isVisible } = useScrollEntrance();

  return (
    <Component
      ref={ref}
      className={`scroll-reveal${isVisible ? " is-visible" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}

export default ScrollReveal;
