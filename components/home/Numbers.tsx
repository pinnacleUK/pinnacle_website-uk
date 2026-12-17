import { getAllSlugs } from "@/lib/universities";
import { Reveal } from "@/components/ui/Reveal";
import { container } from "@/components/ui/styles";

export function Numbers() {
  const stats = [
    { value: "£0", label: "Service charge for students", className: "bg-white", labelClass: "text-muted" },
    {
      value: String(getAllSlugs().length),
      label: "UK universities to choose from",
      className: "bg-accent text-on-accent",
      labelClass: "",
    },
    { value: "12", label: "Intake months a year at BPP", className: "bg-white", labelClass: "text-muted" },
    // Placeholder until the client gives a real, verifiable number.
    {
      value: "[X]+",
      label: "Students placed [ADD REAL NUMBER]",
      className: "bg-ink text-white",
      labelClass: "text-on-dark",
    },
  ];

  return (
    <section aria-label="Pinnacle in numbers" className="bg-paper">
      <Reveal className={`${container} grid gap-4 pt-16 pb-6 sm:grid-cols-2 sm:pt-[72px] lg:grid-cols-4`}>
        {stats.map((s) => (
          <div key={s.label} className={`flex flex-col gap-2 rounded-[22px] p-6 sm:p-7 ${s.className}`}>
            <span className="font-display text-5xl leading-none font-extrabold tracking-[-0.03em] sm:text-6xl">
              {s.value}
            </span>
            <span className={`font-medium ${s.labelClass}`}>{s.label}</span>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
