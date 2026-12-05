import {
  ADDITIONAL_CREATIVE_SERVICES,
  CREATIVE_PACKAGES,
  CREATIVE_SERVICES,
  CustomImagesMap,
  HOSPITALITY_PACKAGES,
} from '../../data/presentationData';
import { EditorialImage } from '../EditorialImage';
import { SlideFrame } from '../SlideFrame';

interface CreativeSlideProps {
  images: CustomImagesMap;
}

export function Slide01Cover({ images }: CreativeSlideProps) {
  return (
    <SlideFrame pageNumber={1} divisionLabel="Brand Portfolio" theme="visuals" hideChrome>
      <div className="flex-1 min-h-0 h-full grid grid-cols-12 grid-rows-[minmax(0,1fr)]">
        {/* Left Editorial Typography Panel */}
        <div className="col-span-5 px-12 py-10 flex flex-col justify-between border-r border-[#252525]/14 bg-[#E6DFD3]">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#888780]">
            <span>Belgium</span>
            <span className="tabular-nums">01 / 15</span>
          </div>

          <div className="my-auto py-4">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#888780] mb-5">
              Brand Portfolio &amp; Services
            </p>
            <h1 className="font-serif text-[4.5rem] leading-[0.9] tracking-[0.04em] font-normal text-[#252525]">
              GL.ESS
            </h1>
            <div className="w-14 h-px bg-[#252525]/35 my-6" />
            <p className="text-sm uppercase tracking-[0.2em] text-[#252525] leading-relaxed">
              Creative Studio &amp;
              <br />
              Digital Solutions
            </p>
          </div>

          <div className="pt-5 border-t border-[#B7B5AE]/40 flex items-center justify-between text-[11px] tracking-[0.14em] text-[#888780]">
            <span>Visual Storytelling</span>
            <span aria-hidden="true">·</span>
            <span>Digital Innovation</span>
          </div>
        </div>

        {/* Right Full-Bleed Studio Photograph */}
        <div className="col-span-7 relative h-full min-h-0 overflow-hidden">
          <EditorialImage
            src={images.cover}
            alt="Round wooden table with potted plant and sunglasses beside panoramic windows overlooking blue ocean waves"
            className="w-full h-full"
            imgClassName="object-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#252525]/35 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-7 right-9 text-right text-[#F3F0EA]">
            <p className="text-[10px] uppercase tracking-[0.22em] opacity-90">
              Independent Creative &amp; Digital Studio
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide02About({ images }: CreativeSlideProps) {
  return (
    <SlideFrame pageNumber={2} divisionLabel="About the Studio" theme="visuals">
      <div className="h-full px-12 md:px-14 py-8 grid grid-cols-12 gap-10 items-center">
        <div className="col-span-7 flex flex-col justify-between h-full py-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#888780] mb-4">
              01 · Studio Philosophy
            </p>
            <h2 className="font-serif text-[2.85rem] leading-[1.08] font-normal text-[#252525] text-balance max-w-xl">
              Creating visual stories. Building smarter digital experiences.
            </h2>
          </div>

          <div className="my-auto max-w-xl pt-4">
            <p className="text-[15px] leading-[1.75] text-[#252525]/85">
              GL.ESS is an independent creative and digital studio combining visual
              storytelling, thoughtful design and practical digital solutions. We
              help brands and businesses strengthen their online presence, create
              meaningful content and simplify their daily operations through digital
              innovation.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#B7B5AE]/50">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#888780] mb-1">
                Craft
              </p>
              <p className="text-xs text-[#252525] leading-relaxed">
                Editorial precision &amp; refined visual direction
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#888780] mb-1">
                Structure
              </p>
              <p className="text-xs text-[#252525] leading-relaxed">
                Thoughtful web architecture &amp; clean systems
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#888780] mb-1">
                Clarity
              </p>
              <p className="text-xs text-[#252525] leading-relaxed">
                Practical workflows &amp; modern AI integration
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-5 h-full">
          <EditorialImage
            src={images.portrait}
            alt="Woman in a striped dress standing in shallow turquoise ocean water on a sunlit sandy beach"
            className="w-full h-full"
          />
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide03Divisions({ images }: CreativeSlideProps) {
  return (
    <SlideFrame pageNumber={3} divisionLabel="Brand Architecture" theme="ivory">
      <div className="h-full px-12 md:px-14 py-7 flex flex-col justify-between">
        <div className="flex items-end justify-between border-b border-[#B7B5AE]/50 pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#888780] mb-1.5">
              02 · Dual Expertise
            </p>
            <h2 className="font-serif text-4xl font-normal text-[#252525] text-balance">
              One Independent Studio, Two Complementary Divisions
            </h2>
          </div>
          <p className="text-xs text-[#888780] max-w-xs text-right leading-relaxed">
            Coherent brand discipline expressed across distinct creative and
            operational moods.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 flex-1 min-h-0 pt-6">
          {/* Creative Studio Card */}
          <div className="bg-[#DCD3C4] border border-[#B7B5AE]/65 p-7 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#888780] mb-2">
                  Division I · Tactile &amp; Visual
                </p>
                <h3 className="font-serif text-[2rem] leading-tight text-[#252525]">
                  GL.ESS CREATIVE STUDIO
                </h3>
              </div>
              <span className="font-serif italic text-lg text-[#888780]">01</span>
            </div>

            <div className="h-36 my-4 overflow-hidden">
              <EditorialImage
                src={images.hospitality}
                alt="Editorial gastronomy and lifestyle atmosphere"
                className="w-full h-full"
              />
            </div>

            <div className="pt-4 border-t border-[#B7B5AE]/60 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.06em] text-[#252525]">
              <span>Photography</span>
              <span className="text-[#888780]" aria-hidden="true">·</span>
              <span>Cinematic Video</span>
              <span className="text-[#888780]" aria-hidden="true">·</span>
              <span>Content Creation</span>
              <span className="text-[#888780]" aria-hidden="true">·</span>
              <span>Creative Direction</span>
            </div>
          </div>

          {/* Digital Studio Card */}
          <div className="bg-[#D8D2C7] text-[#292722] border border-[#C5BDB2] p-7 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#5C574F] mb-2">
                  Division II · Architectural &amp; Operational
                </p>
                <h3 className="font-serif text-[2rem] leading-tight text-[#292722]">
                  GL.ESS DIGITAL
                </h3>
              </div>
              <span className="font-serif italic text-lg text-[#5C574F]">02</span>
            </div>

            <div className="h-36 my-4 overflow-hidden">
              <EditorialImage
                src={images.digital}
                alt="Minimalist digital studio workspace"
                className="w-full h-full"
              />
            </div>

            <div className="pt-4 border-t border-[#292722]/15 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.06em] text-[#292722]">
              <span>Website Design</span>
              <span className="text-[#5C574F]" aria-hidden="true">·</span>
              <span>AI Integration</span>
              <span className="text-[#5C574F]" aria-hidden="true">·</span>
              <span>Workflow Automation</span>
              <span className="text-[#5C574F]" aria-hidden="true">·</span>
              <span>Digital Optimization</span>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide04CreativeIntro({ images: _images }: CreativeSlideProps) {
  return (
    <SlideFrame pageNumber={4} divisionLabel="GL.ESS Creative Studio" theme="sand">
      <div className="flex-1 min-h-0 h-full px-12 md:px-14 py-8 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-10 items-center">
        <div className="col-span-6 h-full min-h-0 overflow-hidden">
          <EditorialImage
            src="/assets/aistudio/IMG_4634_9e18af7c.jpg"
            alt="Sunlit arched room with a black grand piano, fresh flowers, wooden tables, and panoramic ocean windows"
            className="w-full h-full"
            imgClassName="object-[center_65%]"
          />
        </div>

        <div className="col-span-6 flex flex-col justify-between h-full py-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#252525]/65 mb-4">
              Division I · Introduction
            </p>
            <h2 className="font-serif text-[3.3rem] leading-[1.02] font-normal text-[#252525] text-balance">
              GL.ESS
              <br />
              Creative Studio
            </h2>
          </div>

          <div className="space-y-4 max-w-md my-auto">
            <p className="font-serif italic text-2xl text-[#252525] leading-snug">
              Atmosphere, emotion, and deliberate composition.
            </p>
            <p className="text-sm leading-[1.75] text-[#252525]/85">
              Our Creative Studio shapes visual narratives that feel tactile,
              authentic, and quietly distinctive. From editorial still photography
              to cinematic vertical motion, every frame is art-directed to honor
              light, texture, and brand character.
            </p>
          </div>

          <div className="pt-5 border-t border-[#252525]/20 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#252525]/75">
            <span>Photography</span>
            <span aria-hidden="true">·</span>
            <span>Cinematic Video</span>
            <span aria-hidden="true">·</span>
            <span>Creative Direction</span>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide05CreativeServices({ images }: CreativeSlideProps) {
  return (
    <SlideFrame pageNumber={5} divisionLabel="GL.ESS Creative Studio" theme="visuals">
      <div className="h-full px-12 md:px-14 py-7 grid grid-cols-12 gap-10">
        <div className="col-span-8 flex flex-col justify-between">
          <div className="border-b border-[#B7B5AE]/50 pb-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#888780] mb-1.5">
              Creative Studio · Capabilities
            </p>
            <h2 className="font-serif text-4xl font-normal text-[#252525]">
              Photography &amp; Video Services
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-x-7 gap-y-5 my-auto py-4">
            {CREATIVE_SERVICES.map((service) => (
              <div
                key={service.index}
                className="border-t border-[#B7B5AE]/45 pt-3 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] tracking-[0.2em] text-[#888780] tabular-nums block mb-1">
                    {service.index}
                  </span>
                  <h3 className="font-serif text-xl leading-snug text-[#252525] mb-1.5">
                    {service.name}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[#888780]">
                  {service.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="text-[11px] uppercase tracking-[0.16em] text-[#888780] pt-2 border-t border-[#B7B5AE]/40">
            Tailored for Hospitality · Lifestyle · Beauty · Gastronomy · Independent Brands
          </p>
        </div>

        <div className="col-span-4 h-full">
          <EditorialImage
            src={images.hospitality}
            alt="Gastronomy and boutique table photography"
            className="w-full h-full"
          />
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide06CreativePackages() {
  return (
    <SlideFrame pageNumber={6} divisionLabel="GL.ESS Creative Studio" theme="visuals">
      <div className="h-full px-12 md:px-14 py-7 flex flex-col justify-between">
        <div className="flex items-end justify-between border-b border-[#B7B5AE]/50 pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#888780] mb-1">
              Creative Studio · Investment
            </p>
            <h2 className="font-serif text-4xl font-normal text-[#252525]">
              Creative Packages &amp; Pricing
            </h2>
          </div>
          <p className="text-xs text-[#888780]">
            Structured production tiers &amp; modular add-ons
          </p>
        </div>

        {/* 3 Main Creative Packages */}
        <div className="grid grid-cols-3 gap-6 my-auto py-3">
          {CREATIVE_PACKAGES.map((pkg, idx) => (
            <div
              key={pkg.tier}
              className={`p-6 border flex flex-col justify-between ${
                idx === 1
                  ? 'bg-[#D5CABA] border-[#252525]/30'
                  : 'bg-[#F3F0EA] border-[#B7B5AE]/65'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#B7B5AE]/50">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#252525]">
                    {pkg.tier}
                  </h3>
                  <span className="font-serif text-2xl text-[#252525] tabular-nums">
                    {pkg.price}
                  </span>
                </div>
                <p className="text-xs text-[#888780] mt-3 mb-4 leading-relaxed">
                  {pkg.subtitle}
                </p>
                <ul className="space-y-2">
                  {pkg.items.map((item) => (
                    <li
                      key={item}
                      className="text-[13px] text-[#252525] flex items-start gap-2.5 leading-snug"
                    >
                      <span className="text-[#888780] select-none">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Services Ledger */}
        <div className="border-t border-[#B7B5AE]/60 pt-4">
          <div className="flex items-center justify-between mb-2.5">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#888780]">
              Additional Services
            </h4>
            <span className="text-[11px] text-[#888780]">À la carte additions</span>
          </div>
          <div className="grid grid-cols-3 gap-x-8 gap-y-1.5">
            {ADDITIONAL_CREATIVE_SERVICES.map((item) => (
              <div
                key={item.label}
                className="flex items-baseline justify-between text-xs py-1 border-b border-[#B7B5AE]/30"
              >
                <span className="text-[#252525]">{item.label}</span>
                <span className="font-medium text-[#252525] tabular-nums">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide07Hospitality({ images }: CreativeSlideProps) {
  return (
    <SlideFrame pageNumber={7} divisionLabel="GL.ESS Creative Studio" theme="visuals">
      <div className="h-full px-12 md:px-14 py-7 grid grid-cols-12 gap-9 items-stretch">
        <div className="col-span-7 flex flex-col justify-between">
          <div className="border-b border-[#B7B5AE]/50 pb-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#888780] mb-1.5">
              Creative Studio · Curated Editions
            </p>
            <h2 className="font-serif text-4xl font-normal text-[#252525] text-balance">
              Hospitality &amp; Destination Storytelling
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6 my-auto py-3">
            {HOSPITALITY_PACKAGES.map((pkg) => (
              <div
                key={pkg.tier}
                className="p-6 bg-[#D5CABA]/70 border border-[#B7B5AE]/70 flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#888780] mb-1">
                    Special Package
                  </p>
                  <h3 className="font-serif text-2xl text-[#252525]">
                    {pkg.tier}
                  </h3>
                  <p className="font-serif text-3xl text-[#252525] mt-2 pb-3 border-b border-[#B7B5AE]/50 tabular-nums">
                    {pkg.price}
                  </p>
                  <p className="text-xs text-[#888780] mt-3 mb-4 leading-relaxed">
                    {pkg.summary}
                  </p>
                  <ul className="space-y-2">
                    {pkg.items.map((item) => (
                      <li
                        key={item}
                        className="text-[13px] text-[#252525] flex items-start gap-2 leading-snug"
                      >
                        <span className="text-[#888780]">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 border border-[#B7B5AE]/55 bg-[#F3F0EA] flex items-center justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#888780] mb-1">
                UGC Production
              </p>
              <p className="text-sm text-[#252525]">
                Dedicated UGC bundles (3 vertical videos) available at{' '}
                <span className="font-medium tabular-nums">€450</span> for
                hospitality, beauty, and lifestyle brands.
              </p>
            </div>
          </div>
        </div>

        <div className="col-span-5 h-full">
          <EditorialImage
            src={images.destination}
            alt="Woman standing on a sandy beach facing the ocean, framed by a rocky cave arch"
            className="w-full h-full"
          />
        </div>
      </div>
    </SlideFrame>
  );
}
