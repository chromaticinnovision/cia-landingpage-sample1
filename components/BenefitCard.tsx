import { IconPlaceholder } from "./IconPlaceholder";

type BenefitCardProps = {
  title: string;
  description: string;
  icon: "calm" | "meditation" | "aroma" | "ritual";
};

export function BenefitCard({ title, description, icon }: BenefitCardProps) {
  return (
    <article className="group rounded-lg border border-agar-gold/18 bg-agar-night/55 p-6 transition duration-300 hover:-translate-y-1 hover:border-agar-gold/45 hover:bg-agar-walnut/55">
      <IconPlaceholder label={title} variant={icon} />
      <h3 className="mt-6 font-display text-2xl text-agar-cream">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-agar-mist">{description}</p>
    </article>
  );
}
