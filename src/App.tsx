import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Printer } from 'lucide-react';
import {
  ContactDetails,
  CustomImagesMap,
  DEFAULT_CONTACT_DETAILS,
  DEFAULT_IMAGES,
  ImageSlotId,
  SLIDES,
} from './data/presentationData';
import {
  Slide01Cover,
  Slide02About,
  Slide03Divisions,
  Slide04CreativeIntro,
  Slide05CreativeServices,
  Slide06CreativePackages,
  Slide07Hospitality,
} from './components/slides/CreativeSlides';
import {
  Slide08DigitalIntro,
  Slide09WebsiteDesign,
  Slide10WorkflowAutomation,
  Slide11AIIntegration,
  Slide12DigitalOptimization,
  Slide13DigitalPackages,
  Slide14SupportAndConditions,
  Slide15Contact,
} from './components/slides/DigitalSlides';
import { ScaledSlide } from './components/ScaledSlide';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { SlideIndexDrawer } from './components/SlideIndexDrawer';

const CONTACT_STORAGE_KEY = 'gless_contact_details_v1';

export default function App() {
  const [viewMode, setViewMode] = useState<'deck' | 'overview'>('deck');
  const [currentSlide, setCurrentSlide] = useState<number>(1);
  const [isIndexOpen, setIsIndexOpen] = useState(false);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  const [contact, setContact] = useState<ContactDetails>(() => {
    try {
      const saved = localStorage.getItem(CONTACT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_CONTACT_DETAILS,
          ...parsed,
          website:
            !parsed.website || parsed.website === '[YOUR WEBSITE]'
              ? DEFAULT_CONTACT_DETAILS.website
              : parsed.website,
          email:
            !parsed.email || parsed.email === '[YOUR PROFESSIONAL EMAIL]'
              ? DEFAULT_CONTACT_DETAILS.email
              : parsed.email,
          instagram:
            !parsed.instagram || parsed.instagram === '[YOUR INSTAGRAM]'
              ? DEFAULT_CONTACT_DETAILS.instagram
              : parsed.instagram,
        };
      }
    } catch {
      // Ignore storage read issues
    }
    return DEFAULT_CONTACT_DETAILS;
  });

  const [images, setImages] = useState<CustomImagesMap>(DEFAULT_IMAGES);

  useEffect(() => {
    try {
      localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(contact));
    } catch {
      // Ignore storage write issues
    }
  }, [contact]);

  const goPrev = useCallback(() => {
    setCurrentSlide((prev) => Math.max(1, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(SLIDES.length, prev + 1));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isIndexOpen || isCustomizeOpen) {
        if (e.key === 'Escape') {
          setIsIndexOpen(false);
          setIsCustomizeOpen(false);
        }
        return;
      }

      if (viewMode === 'deck') {
        if (e.key === 'ArrowRight' || e.key === 'PageDown') {
          e.preventDefault();
          goNext();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          goPrev();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, isIndexOpen, isCustomizeOpen, goNext, goPrev]);

  const handleUpdateImage = (slot: ImageSlotId, dataUrl: string) => {
    setImages((prev) => ({ ...prev, [slot]: dataUrl }));
  };

  const handleResetAll = () => {
    setContact(DEFAULT_CONTACT_DETAILS);
    setImages(DEFAULT_IMAGES);
    try {
      localStorage.removeItem(CONTACT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const renderSlide = (slideNumber: number) => {
    switch (slideNumber) {
      case 1:
        return <Slide01Cover images={images} />;
      case 2:
        return <Slide02About images={images} />;
      case 3:
        return <Slide03Divisions images={images} />;
      case 4:
        return <Slide04CreativeIntro images={images} />;
      case 5:
        return <Slide05CreativeServices images={images} />;
      case 6:
        return <Slide06CreativePackages />;
      case 7:
        return <Slide07Hospitality images={images} />;
      case 8:
        return <Slide08DigitalIntro images={images} />;
      case 9:
        return <Slide09WebsiteDesign />;
      case 10:
        return <Slide10WorkflowAutomation />;
      case 11:
        return <Slide11AIIntegration />;
      case 12:
        return <Slide12DigitalOptimization />;
      case 13:
        return <Slide13DigitalPackages />;
      case 14:
        return <Slide14SupportAndConditions />;
      case 15:
        return (
          <Slide15Contact
            contact={contact}
            onOpenCustomize={() => setIsCustomizeOpen(true)}
          />
        );
      default:
        return <Slide01Cover images={images} />;
    }
  };

  const activeMeta = SLIDES[currentSlide - 1];

  return (
    <div className="min-h-screen bg-[#E9E4DB] text-[#252525] flex flex-col">
      {/* Three-Zone Top Bar */}
      <header className="no-print sticky top-0 z-30 bg-[#F3F0EA]/95 backdrop-blur-sm border-b border-[#B7B5AE]/60 px-6 md:px-10 py-3.5 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <button
          type="button"
          onClick={() => {
            setViewMode('deck');
            setCurrentSlide(1);
          }}
          className="font-serif text-xl tracking-[0.14em] text-[#252525] whitespace-nowrap shrink-0 cursor-pointer"
        >
          GL.ESS
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          className="flex items-center gap-6 md:gap-8 text-xs uppercase tracking-[0.16em]"
          aria-label="Presentation navigation"
        >
          <button
            type="button"
            onClick={() => setViewMode('deck')}
            className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer ${
              viewMode === 'deck'
                ? 'text-[#252525] border-b border-[#252525]'
                : 'text-[#888780] hover:text-[#252525]'
            }`}
          >
            Presentation
          </button>
          <button
            type="button"
            onClick={() => setViewMode('overview')}
            className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors cursor-pointer ${
              viewMode === 'overview'
                ? 'text-[#252525] border-b border-[#252525]'
                : 'text-[#888780] hover:text-[#252525]'
            }`}
          >
            All Pages
          </button>
          <button
            type="button"
            onClick={() => setIsIndexOpen(true)}
            className="whitespace-nowrap shrink-0 pb-0.5 text-[#888780] hover:text-[#252525] transition-colors cursor-pointer"
          >
            Index
          </button>
          <button
            type="button"
            onClick={() => setIsCustomizeOpen(true)}
            className="whitespace-nowrap shrink-0 pb-0.5 text-[#888780] hover:text-[#252525] transition-colors cursor-pointer"
          >
            Customize
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.14em] bg-[#252525] text-[#F3F0EA] hover:bg-[#3A3A3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </header>

      {/* Main Interactive Screen Viewport */}
      <main className="no-print flex-1 flex flex-col">
        {viewMode === 'deck' ? (
          <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-10 py-6 md:py-8 gap-6">
            <ScaledSlide>{renderSlide(currentSlide)}</ScaledSlide>

            {/* Slide Controls & Progress */}
            <div className="w-full max-w-[1200px] flex flex-col gap-3">
              {/* Thin Progress Bar across 15 pages */}
              <div className="grid grid-cols-15 gap-1.5">
                {SLIDES.map((slide) => (
                  <button
                    key={slide.number}
                    type="button"
                    onClick={() => setCurrentSlide(slide.number)}
                    aria-label={`Go to slide ${slide.number}: ${slide.title}`}
                    className={`h-1 transition-colors cursor-pointer ${
                      slide.number === currentSlide
                        ? 'bg-[#252525]'
                        : slide.number < currentSlide
                          ? 'bg-[#888780]'
                          : 'bg-[#B7B5AE]/55 hover:bg-[#888780]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={currentSlide === 1}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.16em] border border-[#B7B5AE] bg-[#F3F0EA] text-[#252525] hover:border-[#252525] disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="text-center min-w-0">
                  <p className="text-xs text-[#252525] truncate">
                    <span className="tabular-nums text-[#888780] mr-2">
                      {String(currentSlide).padStart(2, '0')} / 15
                    </span>
                    <span className="font-serif text-base italic">
                      {activeMeta.title}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  disabled={currentSlide === SLIDES.length}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.16em] border border-[#B7B5AE] bg-[#F3F0EA] text-[#252525] hover:border-[#252525] disabled:opacity-35 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="px-4 md:px-10 py-10 space-y-12 max-w-[1280px] w-full mx-auto">
            {SLIDES.map((slide) => (
              <section key={slide.number} className="space-y-3">
                <div className="flex items-baseline justify-between px-1">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs tabular-nums text-[#888780]">
                      {String(slide.number).padStart(2, '0')}
                    </span>
                    <h2 className="font-serif text-xl text-[#252525]">
                      {slide.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentSlide(slide.number);
                      setViewMode('deck');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs uppercase tracking-[0.14em] text-[#888780] hover:text-[#252525] underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Focus Slide
                  </button>
                </div>
                <ScaledSlide>{renderSlide(slide.number)}</ScaledSlide>
              </section>
            ))}
          </div>
        )}
      </main>

      {/* Complete 15-Page Print Deck (active only during PDF / Print export) */}
      <div className="hidden print-deck">
        {SLIDES.map((slide) => (
          <div key={slide.number}>{renderSlide(slide.number)}</div>
        ))}
      </div>

      {/* Drawers */}
      <SlideIndexDrawer
        isOpen={isIndexOpen}
        currentSlide={currentSlide}
        onSelectSlide={(num) => {
          setCurrentSlide(num);
          setViewMode('deck');
        }}
        onClose={() => setIsIndexOpen(false)}
      />

      <CustomizeDrawer
        isOpen={isCustomizeOpen}
        onClose={() => setIsCustomizeOpen(false)}
        contact={contact}
        onUpdateContact={setContact}
        images={images}
        onUpdateImage={handleUpdateImage}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
