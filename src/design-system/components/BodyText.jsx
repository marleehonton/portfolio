function BodyText({ as: Component = "p", size = "body", className = "", children, ...props }) {
  const sizeClass = size === "caption" ? "text-caption" : "text-body";

  return (
    <Component className={`font-body text-text-secondary ${sizeClass} ${className}`} {...props}>
      {children}
    </Component>
  );
}

export default BodyText;
