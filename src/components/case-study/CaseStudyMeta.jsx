function CaseStudyMeta({ items }) {
  return (
    <dl className="case-study-meta">
      {items.map((item) => (
        <div key={item.label} className="case-study-meta-item">
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default CaseStudyMeta;
