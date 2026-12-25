const steps = [
  {
    title: "Search by specialty and city",
    description:
      "Choose the care area you need and enter your city to see matching verified specialists.",
  },
  {
    title: "Compare verified specialists",
    description:
      "Review specialty, department, location, experience, and consultation fee from real WeCare profiles.",
  },
  {
    title: "Coordinate a visit",
    description:
      "Use the appointment and schedule workflow to find a time that works for you and the care team.",
  },
  {
    title: "Keep care in one place",
    description:
      "Return to your workspace for appointments, profile details, and the next step whenever you need it.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-y border-brand-800/80 bg-brand-950 py-20 text-brand-50 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute top-0 right-0 size-[28rem] rounded-full bg-brand-600/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-16 left-10 size-[20rem] rounded-full bg-clay-500/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wide text-brand-200/80">
              <span className="h-px w-5 bg-clay-400/80" aria-hidden="true" />
              How it works
            </p>
            <h2 className="font-display text-4xl font-medium tracking-tight text-balance sm:text-5xl">
              Care in four clear steps.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-brand-50/70">
              From the first search to the follow-up, WeCare keeps the path
              visible and the next action close.
            </p>
          </div>

          <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="rounded-panel border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm transition-colors hover:bg-white/[0.05]"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-clay-500/15 font-mono text-sm font-medium text-clay-300 ring-1 ring-clay-400/20">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-brand-50">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-brand-50/68">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
