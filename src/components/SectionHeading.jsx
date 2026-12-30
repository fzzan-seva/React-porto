function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl font-semibold leading-[1] tracking-[-0.04em] text-text text-balance sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-relaxed text-muted text-pretty">{description}</p>
      )}
    </div>
  );
}

export default SectionHeading;
