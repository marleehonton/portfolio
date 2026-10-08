function SectionRule({ className = "" }) {
  return (
    <hr className={`m-0 h-px w-full border-0 bg-divider ${className}`} aria-hidden="true" />
  );
}

export default SectionRule;
