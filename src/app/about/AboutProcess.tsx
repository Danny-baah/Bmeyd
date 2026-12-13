import Link from "next/link";

interface ProcessMilestone {
  number: string;
  title: string;
  description: string;
}

const MILESTONES: ProcessMilestone[] = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We listen to your ideas, style preferences and the occasion.",
  },
  {
    number: "02",
    title: "Design & Details",
    description:
      "Together we explore designs, fabrics and refinements until it feels just right.",
  },
  {
    number: "03",
    title: "Creation",
    description:
      "Your piece is expertly crafted with precision and care in our atelier.",
  },
  {
    number: "04",
    title: "The Final Look",
    description:
      "Fittings, final touches and a look made for your special moment.",
  },
];

export default function AboutProcess() {
  return (
    <section
      className="w-full bg-[#FBF9F4] text-[#0E3B2E] border-t border-[#B98A2E]/20"
      aria-label="Our Bespoke Approach: A Process Designed Around You."
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20 lg:py-24">
        {/* ── SECTION INTRODUCTION ── */}
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-5">
            <span className="font-general-sans text-[11px] font-semibold tracking-[0.26em] uppercase text-[#0E3B2E]">
              OUR BESPOKE APPROACH
            </span>
            <span
              className="h-[1px] w-12 bg-[#B98A2E]"
              aria-hidden="true"
            />
          </div>

          {/* Heading */}
          <h2 className="font-fraunces text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-[3rem] font-normal leading-[1.12] tracking-tight text-[#0E3B2E]">
            <span>A Process Designed </span>
            <span className="italic text-[#B98A2E]">Around You.</span>
          </h2>

          {/* Description */}
          <p className="mt-5 font-general-sans text-[15px] sm:text-base leading-[1.7] text-[#15150F]/80 max-w-2xl">
            Every garment at Blak Meyd begins with you. Our bespoke approach is
            collaborative, thoughtful and intentional, ensuring each piece
            reflects your personality, lifestyle and occasion, with exceptional
            attention to detail.
          </p>
        </div>

        {/* ── EDITORIAL TIMELINE (VERTICAL ON MOBILE, HORIZONTAL ON DESKTOP) ── */}
        <ol className="mt-12 sm:mt-14 border-l border-[#B98A2E]/45 pl-6 space-y-9 sm:border-l-0 sm:pl-0 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 lg:grid-cols-4 lg:gap-8 xl:gap-10">
          {MILESTONES.map((stage) => (
            <li key={stage.number} className="flex flex-col">
              {/* Stage Number + Horizontal Gold Connecting Line */}
              <div className="flex items-center gap-4">
                <span className="font-fraunces text-3xl sm:text-[2rem] xl:text-[2.25rem] font-light leading-none tracking-tight text-[#B98A2E]">
                  {stage.number}
                </span>
                <span
                  className="hidden sm:block h-[1px] flex-1 bg-[#B98A2E]/45"
                  aria-hidden="true"
                />
              </div>

              {/* Stage Title */}
              <h3 className="mt-3 sm:mt-5 font-fraunces text-xl sm:text-[1.35rem] font-normal leading-snug text-[#0E3B2E]">
                {stage.title}
              </h3>

              {/* Stage Description */}
              <p className="mt-2 font-general-sans text-[14px] leading-[1.65] text-[#15150F]/75">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>

        {/* ── FULL PROCESS PAGE CTA ── */}
        <div className="mt-12 sm:mt-14">
          <Link
            href="/process"
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-3.5 px-8 py-4 bg-[#0E3B2E] hover:bg-[#134D3C] text-[#FBF9F4] border border-[#B98A2E]/60 hover:border-[#B98A2E] text-[11px] sm:text-xs font-general-sans font-semibold tracking-[0.2em] uppercase transition-colors duration-300 rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B98A2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F4]"
          >
            <span>EXPLORE OUR FULL PROCESS</span>
            <span
              aria-hidden="true"
              className="text-[#B98A2E] text-sm leading-none transition-transform duration-300 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
