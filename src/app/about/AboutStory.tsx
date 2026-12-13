import Image from "next/image";

interface BrandValue {
  title: string;
  subtitle: string;
}

const BRAND_VALUES: BrandValue[] = [
  {
    title: "PEOPLE",
    subtitle: "Meaningful Connections",
  },
  {
    title: "CRAFTSMANSHIP",
    subtitle: "Exceptional Detail",
  },
  {
    title: "CULTURE",
    subtitle: "Proudly Ghanaian",
  },
  {
    title: "INDIVIDUALITY",
    subtitle: "Uniquely Yours",
  },
];

export default function AboutStory() {
  return (
    <section
      id="story"
      className="w-full bg-[#FBF9F4] text-[#15150F] border-t border-[#B98A2E]/20"
      aria-label="Our Story: Rooted in Heritage. Sculpted with Intention."
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center">
          {/* ── LEFT COLUMN: EDITORIAL COPY & BRAND VALUES ── */}
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-5">
              <span className="font-general-sans text-[11px] font-semibold tracking-[0.26em] uppercase text-[#0E3B2E]">
                OUR STORY
              </span>
              <span
                className="h-[1px] w-12 bg-[#B98A2E]"
                aria-hidden="true"
              />
            </div>

            {/* Editorial Heading */}
            <h2 className="font-fraunces text-3xl sm:text-4xl lg:text-[2.65rem] xl:text-[3rem] font-normal leading-[1.12] tracking-tight">
              <span className="block text-[#0E3B2E]">Rooted in Heritage.</span>
              <span className="block italic text-[#B98A2E] mt-1">
                Sculpted with Intention.
              </span>
            </h2>

            {/* Supporting Paragraph */}
            <p className="mt-5 font-general-sans text-[15px] sm:text-base leading-[1.7] text-[#15150F]/80 max-w-[31rem]">
              Blak Meyd is a bespoke couture atelier in Accra, Ghana, created
              for women who value intentional design, refined craftsmanship and
              pieces that tell their story.
            </p>

            {/* Brand Values Row */}
            <div className="mt-9 sm:mt-10 pt-8 border-t border-[#B98A2E]/20 grid grid-cols-2 gap-y-6 sm:flex sm:flex-row sm:items-stretch sm:gap-y-0">
              {BRAND_VALUES.map((value) => (
                <div
                  key={value.title}
                  className="odd:pr-4 even:pl-4 even:border-l even:border-[#B98A2E]/45 sm:px-5 lg:px-6 sm:first:pl-0 sm:last:pr-0 sm:border-l sm:first:border-l-0 sm:border-[#B98A2E]/45"
                >
                  <p className="font-general-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#0E3B2E]">
                    {value.title}
                  </p>
                  <p className="mt-1.5 font-general-sans text-[13px] leading-snug text-[#15150F]/70">
                    {value.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT COLUMN: COUTURE PHOTOGRAPH ── */}
          <div className="lg:col-span-5">
            <div className="relative w-full max-w-md lg:max-w-none aspect-[4/5] rounded-[4px] overflow-hidden bg-[#ECE7DC]">
              <Image
                src="/images/blackmeyd/photo_5_2026-10-12_10-55-19.jpg"
                alt="Blak Meyd bespoke emerald green and gold couture gown crafted in Accra atelier"
                fill
                quality={95}
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="object-cover object-[center_65%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
