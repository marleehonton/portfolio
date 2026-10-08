function DisplayText({ as: Component = "h1", size = "lg", className = "", children, ...props }) {
  const sizeClass = size === "sm" ? "text-display-sm" : "text-display";

  return (
    <Component className={`font-display font-bold text-text-primary ${sizeClass} ${className}`} {...props}>
      {children}
    </Component>
  );
}

export default DisplayText;
