import { Reveal } from "./reveal";

export function SectionHeading({
  label,
  title,
  description,
  align = "center",
  as: As = "h2",
}: {
  label?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  as?: "h1" | "h2" | "h3";
}) {
  const alignment = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";
  return (
    <Reveal className={`flex max-w-2xl flex-col gap-4 ${alignment}`}>
      {label ? <span className="label-caps">{label}</span> : null}
      <As className="text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">{title}</As>
      <span className="hairline-gold h-px w-24" aria-hidden="true" />
      {description ? (
        <p className="text-base leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </Reveal>
  );
}
