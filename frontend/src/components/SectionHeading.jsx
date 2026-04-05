export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="eyebrow inline-flex rounded-full bg-brand-50 px-3 py-1.5">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">{title}</h2>
      {description ? <p className="mt-3 text-sm leading-7 text-muted sm:text-base">{description}</p> : null}
    </div>
  );
}
