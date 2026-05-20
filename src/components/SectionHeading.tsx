interface SectionHeadingProps {
  title: string;
  subtitle: string;
  id?: string;
}

export default function     SectionHeading({
  title,
  subtitle,
  id,
}: SectionHeadingProps) {
  return (
    <div id={id} className="mx-auto max-w-3xl text-center">
      <p className="text-sm uppercase tracking-[0.35em] text-slate-400"   style={{ fontFamily: "Lexend, sans-serif" }}>{subtitle}</p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl" style={{ fontFamily: "Lexend, sans-serif" }}>{title}</h2>
    </div>
  );
}
