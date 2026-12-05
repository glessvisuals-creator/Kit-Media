import {
  AI_EXAMPLES,
  AI_SERVICES,
  AUTOMATION_EXAMPLES,
  AUTOMATION_SERVICES,
  COMMERCIAL_CONDITIONS_TEXT,
  ContactDetails,
  CustomImagesMap,
  DIGITAL_PACKAGES,
  MONTHLY_SUPPORT_PLANS,
  OPTIMIZATION_EXAMPLES,
  OPTIMIZATION_SERVICES,
  WEBSITE_INCLUDED,
  WEBSITE_SERVICES,
} from '../../data/presentationData';
import { EditorialImage } from '../EditorialImage';
import { SlideFrame } from '../SlideFrame';

interface DigitalSlideProps {
  images: CustomImagesMap;
}

export function Slide08DigitalIntro({ images }: DigitalSlideProps) {
  return (
    <SlideFrame pageNumber={8} divisionLabel="GL.ESS Digital" theme="greige">
      <div className="h-full px-12 md:px-14 py-8 grid grid-cols-12 gap-10 items-center">
        <div className="col-span-5 flex flex-col justify-between h-full py-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#5C574F] mb-4">
              Division II · Digital Architecture
            </p>
            <h2 className="font-serif text-[3.4rem] leading-[1.02] font-normal text-[#292722]">
              GL.ESS
              <br />
              Digital
            </h2>
            <div className="w-12 h-px bg-[#292722]/30 my-6" />
          </div>

          <div className="space-y-4 my-auto">
            <p className="font-serif italic text-2xl text-[#292722] leading-snug">
              Practical digital architecture for modern businesses.
            </p>
            <p className="text-sm leading-[1.75] text-[#292722]/85">
              GL.ESS Digital helps small businesses, independent professionals, and
              growing companies refine their digital operations—combining tailored
              websites, intelligent workflow automation, practical AI integration,
              and organized workspace systems.
            </p>
          </div>

          <div className="pt-5 border-t border-[#292722]/15 grid grid-cols-2 gap-3 text-[11px] uppercase tracking-[0.16em] text-[#5C574F]">
            <span>A · Website Design</span>
            <span>B · Workflow Automation</span>
            <span>C · AI Integration</span>
            <span>D · Digital Optimization</span>
          </div>
        </div>

        <div className="col-span-7 h-full p-2 bg-[#E9E5DE] border border-[#C5BDB2]">
          <EditorialImage
            src={images.digital}
            alt="Minimalist digital studio desk with architectural lines"
            className="w-full h-full"
          />
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide09WebsiteDesign() {
  return (
    <SlideFrame pageNumber={9} divisionLabel="GL.ESS Digital" theme="greige">
      <div className="h-full px-12 md:px-14 py-8 flex flex-col justify-between">
        <div className="flex items-end justify-between border-b border-[#292722]/15 pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C574F] mb-1.5">
              Service A · Web Architecture
            </p>
            <h2 className="font-serif text-4xl font-normal text-[#292722]">
              Website Design
            </h2>
          </div>
          <p className="text-xs text-[#5C574F] tracking-[0.04em]">
            Tools: Wix and suitable no-code platforms
          </p>
        </div>

        <div className="grid grid-cols-12 gap-10 my-auto py-2">
          {/* Left: Starting Prices Ledger */}
          <div className="col-span-7">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#5C574F] mb-4">
              Services &amp; Starting Prices
            </h3>
            <div className="divide-y divide-[#292722]/15 border-y border-[#292722]/15">
              {WEBSITE_SERVICES.map((item) => (
                <div
                  key={item.name}
                  className="py-3.5 flex items-baseline justify-between gap-4"
                >
                  <span className="font-serif text-2xl text-[#292722]">
                    {item.name}
                  </span>
                  <span className="text-sm font-medium text-[#292722] tabular-nums whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Included Scope on Light Mist surface */}
          <div className="col-span-5 bg-[#E9E5DE] border border-[#C5BDB2] p-7 flex flex-col justify-between">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#5C574F] mb-4">
                Every Website Includes
              </h3>
              <ul className="space-y-3">
                {WEBSITE_INCLUDED.map((item) => (
                  <li
                    key={item}
                    className="text-sm text-[#292722]/90 flex items-start gap-3 leading-relaxed"
                  >
                    <span className="text-[#5C574F]">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 mt-6 border-t border-[#C5BDB2]">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#5C574F] mb-1">
                Platform Focus
              </p>
              <p className="text-xs text-[#292722]/80 leading-relaxed">
                Built cleanly on Wix and suitable no-code platforms for effortless
                long-term ownership.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide10WorkflowAutomation() {
  return (
    <SlideFrame pageNumber={10} divisionLabel="GL.ESS Digital" theme="greige">
      <div className="h-full px-12 md:px-14 py-8 flex flex-col justify-between">
        <div className="flex items-end justify-between border-b border-[#292722]/15 pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C574F] mb-1.5">
              Service B · Operational Systems
            </p>
            <h2 className="font-serif text-4xl font-normal text-[#292722]">
              Workflow Automation
            </h2>
          </div>
          <p className="text-xs text-[#5C574F] max-w-sm text-right">
            Tools: Make, n8n, Google Sheets, Google Forms, Gmail and Google Apps
            Script
          </p>
        </div>

        <div className="grid grid-cols-12 gap-10 my-auto py-2">
          <div className="col-span-6">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#5C574F] mb-4">
              Services &amp; Starting Prices
            </h3>
            <div className="divide-y divide-[#292722]/15 border-y border-[#292722]/15">
              {AUTOMATION_SERVICES.map((item) => (
                <div
                  key={item.name}
                  className="py-4 flex items-baseline justify-between gap-4"
                >
                  <span className="font-serif text-2xl text-[#292722]">
                    {item.name}
                  </span>
                  <span className="text-sm font-medium text-[#292722] tabular-nums whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-6 bg-[#E9E5DE] border border-[#C5BDB2] p-7 flex flex-col justify-between">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#5C574F] mb-4">
                Practical Automation Examples
              </h3>
              <ul className="space-y-3">
                {AUTOMATION_EXAMPLES.map((example) => (
                  <li
                    key={example}
                    className="text-sm text-[#292722]/90 flex items-start gap-3 leading-relaxed"
                  >
                    <span className="text-[#5C574F]">—</span>
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-[#5C574F] pt-4 mt-4 border-t border-[#C5BDB2]">
              Eliminate repetitive manual data entry and connect your core studio
              tools reliably.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide11AIIntegration() {
  return (
    <SlideFrame pageNumber={11} divisionLabel="GL.ESS Digital" theme="greige">
      <div className="h-full px-12 md:px-14 py-8 flex flex-col justify-between">
        <div className="flex items-end justify-between border-b border-[#292722]/15 pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C574F] mb-1.5">
              Service C · Applied Intelligence
            </p>
            <h2 className="font-serif text-4xl font-normal text-[#292722]">
              AI Integration
            </h2>
          </div>
          <p className="text-xs text-[#5C574F] max-w-sm text-right">
            Tools: ChatGPT, Gemini, Google AI Studio, Make and compatible AI
            platforms
          </p>
        </div>

        <div className="grid grid-cols-12 gap-10 my-auto py-2">
          <div className="col-span-6">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#5C574F] mb-4">
              Services &amp; Starting Prices
            </h3>
            <div className="divide-y divide-[#292722]/15 border-y border-[#292722]/15">
              {AI_SERVICES.map((item) => (
                <div
                  key={item.name}
                  className="py-4 flex items-baseline justify-between gap-4"
                >
                  <span className="font-serif text-2xl text-[#292722]">
                    {item.name}
                  </span>
                  <span className="text-sm font-medium text-[#292722] tabular-nums whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-6 bg-[#E9E5DE] border border-[#C5BDB2] p-7 flex flex-col justify-between">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#5C574F] mb-4">
                Implementation Examples
              </h3>
              <ul className="space-y-3">
                {AI_EXAMPLES.map((example) => (
                  <li
                    key={example}
                    className="text-sm text-[#292722]/90 flex items-start gap-3 leading-relaxed"
                  >
                    <span className="text-[#5C574F]">—</span>
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-[#5C574F] pt-4 mt-4 border-t border-[#C5BDB2]">
              Pragmatic AI adoption tailored around real daily business workflows.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide12DigitalOptimization() {
  return (
    <SlideFrame pageNumber={12} divisionLabel="GL.ESS Digital" theme="greige">
      <div className="h-full px-12 md:px-14 py-8 flex flex-col justify-between">
        <div className="flex items-end justify-between border-b border-[#292722]/15 pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C574F] mb-1.5">
              Service D · Workspace Clarity
            </p>
            <h2 className="font-serif text-4xl font-normal text-[#292722]">
              Digital Optimization
            </h2>
          </div>
          <p className="text-xs text-[#5C574F]">
            Structured environments for daily operational clarity
          </p>
        </div>

        <div className="grid grid-cols-12 gap-10 my-auto py-2">
          <div className="col-span-6">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#5C574F] mb-4">
              Services &amp; Starting Prices
            </h3>
            <div className="divide-y divide-[#292722]/15 border-y border-[#292722]/15">
              {OPTIMIZATION_SERVICES.map((item) => (
                <div
                  key={item.name}
                  className="py-4 flex items-baseline justify-between gap-4"
                >
                  <span className="font-serif text-2xl text-[#292722]">
                    {item.name}
                  </span>
                  <span className="text-sm font-medium text-[#292722] tabular-nums whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-6 bg-[#E9E5DE] border border-[#C5BDB2] p-7 flex flex-col justify-between">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#5C574F] mb-4">
                Optimization Focus Areas
              </h3>
              <ul className="space-y-3">
                {OPTIMIZATION_EXAMPLES.map((example) => (
                  <li
                    key={example}
                    className="text-sm text-[#292722]/90 flex items-start gap-3 leading-relaxed"
                  >
                    <span className="text-[#5C574F]">—</span>
                    <span>{example}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-[#5C574F] pt-4 mt-4 border-t border-[#C5BDB2]">
              Transforming fragmented files, inboxes, and sheets into centralized
              systems.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide13DigitalPackages() {
  return (
    <SlideFrame pageNumber={13} divisionLabel="GL.ESS Digital" theme="ivory">
      <div className="h-full px-12 md:px-14 py-8 flex flex-col justify-between">
        <div className="flex items-end justify-between border-b border-[#C5BDB2] pb-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C574F] mb-1.5">
              GL.ESS Digital · Integrated Solutions
            </p>
            <h2 className="font-serif text-4xl font-normal text-[#292722]">
              Digital Business Packages
            </h2>
          </div>
          <p className="text-xs text-[#5C574F]">
            Cohesive starting packages for modern businesses
          </p>
        </div>

        <div className="grid grid-cols-3 gap-7 my-auto py-3">
          {DIGITAL_PACKAGES.map((pkg, idx) => (
            <div
              key={pkg.tier}
              className={`p-7 border flex flex-col justify-between ${
                idx === 2
                  ? 'bg-[#D8D2C7] text-[#292722] border-[#C5BDB2]'
                  : idx === 1
                    ? 'bg-[#E9E5DE] text-[#292722] border-[#C5BDB2]'
                    : 'bg-[#F3F0EA] text-[#292722] border-[#C5BDB2]'
              }`}
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] mb-2 text-[#5C574F]">
                  Package 0{idx + 1}
                </p>
                <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-[#C5BDB2]">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#292722]">
                    {pkg.tier}
                  </h3>
                  <span className="font-serif text-3xl tabular-nums text-[#292722]">
                    {pkg.price}
                  </span>
                </div>

                <p className="text-xs mt-4 mb-5 leading-relaxed text-[#5C574F]">
                  {pkg.audience}
                </p>

                <ul className="space-y-2.5">
                  {pkg.items.map((item) => (
                    <li
                      key={item}
                      className="text-[13px] flex items-start gap-2.5 leading-snug text-[#292722]"
                    >
                      <span className="text-[#5C574F]">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}

export function Slide14SupportAndConditions() {
  return (
    <SlideFrame
      pageNumber={14}
      divisionLabel="Support & Commercial Terms"
      theme="ivory"
    >
      <div className="h-full px-12 md:px-14 py-7 flex flex-col justify-between">
        <div className="border-b border-[#C5BDB2] pb-4 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C574F] mb-1">
              Ongoing Partnership · Terms
            </p>
            <h2 className="font-serif text-4xl font-normal text-[#292722]">
              Monthly Support &amp; Commercial Conditions
            </h2>
          </div>
          <p className="text-xs text-[#5C574F]">Optional continuity plans</p>
        </div>

        {/* Monthly Support Tiers */}
        <div className="grid grid-cols-3 gap-6 py-3">
          {MONTHLY_SUPPORT_PLANS.map((plan, idx) => (
            <div
              key={plan.name}
              className={`p-6 border border-[#C5BDB2] flex flex-col justify-between ${
                idx === 1 ? 'bg-[#D8D2C7]/65' : 'bg-[#E9E5DE]'
              }`}
            >
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#292722]">
                  {plan.name}
                </h3>
                <p className="font-serif text-3xl text-[#292722] mt-2 pb-3 border-b border-[#C5BDB2] tabular-nums">
                  {plan.price}
                </p>
                <p className="text-xs text-[#292722]/85 mt-3 leading-relaxed">
                  {plan.focus}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-[#5C574F] italic">
          Support, maintenance, included hours and modifications depend on the
          agreed service scope.
        </p>

        {/* Discreet Commercial Conditions Block */}
        <div className="p-6 bg-[#D8D2C7]/45 border border-[#C5BDB2]">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#5C574F] mb-2">
            Commercial Conditions
          </p>
          <p className="text-xs leading-[1.75] text-[#292722]/85">
            {COMMERCIAL_CONDITIONS_TEXT}
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}

interface Slide15ContactProps {
  contact: ContactDetails;
  onOpenCustomize?: () => void;
}

export function Slide15Contact({
  contact,
  onOpenCustomize,
}: Slide15ContactProps) {
  const safeWebsiteHref = (() => {
    const trimmed = contact.website.trim();
    if (!trimmed) return null;
    try {
      const candidate = /^https?:\/\//i.test(trimmed)
        ? trimmed
        : `https://${trimmed}`;
      const parsed = new URL(candidate);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:'
        ? parsed.href
        : null;
    } catch {
      return null;
    }
  })();

  const trimmedEmail = contact.email.trim();
  const safeEmailHref =
    trimmedEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
      ? `mailto:${trimmedEmail}`
      : null;

  return (
    <SlideFrame pageNumber={15} divisionLabel="Contact" theme="greige">
      <div className="h-full px-12 md:px-14 py-10 grid grid-cols-12 gap-12 items-center">
        <div className="col-span-7 flex flex-col justify-between h-full py-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#5C574F] mb-5">
              Closing · Inquiries
            </p>
            <h2 className="font-serif text-[3.5rem] leading-[1.04] font-normal text-[#292722] text-balance">
              Let’s create something meaningful.
            </h2>
          </div>

          <p className="text-base leading-[1.75] text-[#292722]/85 max-w-lg my-auto">
            Whether you need compelling visual content or smarter digital
            solutions, GL.ESS is ready to help bring your ideas to life.
          </p>

          <div className="pt-6 border-t border-[#C5BDB2] flex items-center justify-between">
            <span className="font-serif text-2xl tracking-[0.06em] text-[#292722]">
              GL.ESS
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#5C574F]">
              Creative Studio &amp; Digital Solutions
            </span>
          </div>
        </div>

        <div className="col-span-5 bg-[#E9E5DE] border border-[#C5BDB2] p-8 flex flex-col justify-between h-full">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C574F] mb-6">
              Direct Contact
            </p>
            <dl className="divide-y divide-[#C5BDB2] border-y border-[#C5BDB2]">
              <div className="py-4">
                <dt className="text-[10px] uppercase tracking-[0.2em] text-[#5C574F] mb-1">
                  Website
                </dt>
                <dd className="text-sm text-[#292722] break-all">
                  {safeWebsiteHref ? (
                    <a
                      href={safeWebsiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 decoration-[#292722]/40 hover:decoration-[#292722] transition-colors"
                    >
                      {contact.website}
                    </a>
                  ) : (
                    contact.website
                  )}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[10px] uppercase tracking-[0.2em] text-[#5C574F] mb-1">
                  Email
                </dt>
                <dd className="text-sm text-[#292722]">
                  {safeEmailHref ? (
                    <a
                      href={safeEmailHref}
                      className="underline underline-offset-4 decoration-[#292722]/40 hover:decoration-[#292722] transition-colors"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    contact.email
                  )}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-[10px] uppercase tracking-[0.2em] text-[#5C574F] mb-1">
                  Instagram
                </dt>
                <dd className="text-sm text-[#292722]">{contact.instagram}</dd>
              </div>
              <div className="py-4">
                <dt className="text-[10px] uppercase tracking-[0.2em] text-[#5C574F] mb-1">
                  Location
                </dt>
                <dd className="text-sm text-[#292722]">{contact.location}</dd>
              </div>
            </dl>
          </div>

          {onOpenCustomize && (
            <div className="no-print pt-5">
              <button
                type="button"
                onClick={onOpenCustomize}
                className="text-xs uppercase tracking-[0.16em] text-[#5C574F] hover:text-[#292722] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Edit contact &amp; portfolio imagery
              </button>
            </div>
          )}
        </div>
      </div>
    </SlideFrame>
  );
}
