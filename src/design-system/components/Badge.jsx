function Badge({ children, className = "" }) {
  return (
    <span
      className={`inline-flex w-fit items-center justify-center self-start rounded-badge bg-badge px-[12px] py-[8px] text-nav text-text-primary ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;
