import { ChangeEvent } from 'react';
import { X, RotateCcw, Upload } from 'lucide-react';
import {
  ContactDetails,
  CustomImagesMap,
  DEFAULT_CONTACT_DETAILS,
  DEFAULT_IMAGES,
  IMAGE_SLOT_LABELS,
  ImageSlotId,
} from '../data/presentationData';

interface CustomizeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  contact: ContactDetails;
  onUpdateContact: (next: ContactDetails) => void;
  images: CustomImagesMap;
  onUpdateImage: (slot: ImageSlotId, dataUrl: string) => void;
  onResetAll: () => void;
}

export function CustomizeDrawer({
  isOpen,
  onClose,
  contact,
  onUpdateContact,
  images,
  onUpdateImage,
  onResetAll,
}: CustomizeDrawerProps) {
  if (!isOpen) return null;

  const handleFileChange = (
    slot: ImageSlotId,
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateImage(slot, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-[#252525]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-drawer-title"
    >
      <div className="w-full max-w-md bg-[#F3F0EA] text-[#252525] h-full flex flex-col border-l border-[#B7B5AE] shadow-2xl">
        <div className="px-7 py-5 border-b border-[#B7B5AE]/60 flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#888780]">
              Studio Customization
            </p>
            <h2 id="customize-drawer-title" className="font-serif text-2xl">
              Contact &amp; Portfolio Imagery
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close customization panel"
            className="p-2 text-[#252525] hover:bg-[#D8CFC2]/50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-6 space-y-8">
          {/* Contact Details Section */}
          <section>
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#888780] mb-4">
              Final Page Contact Details
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#252525] mb-1.5">
                  Website
                </label>
                <input
                  type="text"
                  value={contact.website}
                  onChange={(e) =>
                    onUpdateContact({ ...contact, website: e.target.value })
                  }
                  placeholder={DEFAULT_CONTACT_DETAILS.website}
                  className="w-full px-3.5 py-2.5 text-sm bg-white/70 border border-[#B7B5AE] text-[#252525] focus:outline-none focus:border-[#252525]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#252525] mb-1.5">
                  Email
                </label>
                <input
                  type="text"
                  value={contact.email}
                  onChange={(e) =>
                    onUpdateContact({ ...contact, email: e.target.value })
                  }
                  placeholder={DEFAULT_CONTACT_DETAILS.email}
                  className="w-full px-3.5 py-2.5 text-sm bg-white/70 border border-[#B7B5AE] text-[#252525] focus:outline-none focus:border-[#252525]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#252525] mb-1.5">
                  Instagram
                </label>
                <input
                  type="text"
                  value={contact.instagram}
                  onChange={(e) =>
                    onUpdateContact({ ...contact, instagram: e.target.value })
                  }
                  placeholder={DEFAULT_CONTACT_DETAILS.instagram}
                  className="w-full px-3.5 py-2.5 text-sm bg-white/70 border border-[#B7B5AE] text-[#252525] focus:outline-none focus:border-[#252525]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.12em] text-[#252525] mb-1.5">
                  Location
                </label>
                <input
                  type="text"
                  value={contact.location}
                  onChange={(e) =>
                    onUpdateContact({ ...contact, location: e.target.value })
                  }
                  placeholder={DEFAULT_CONTACT_DETAILS.location}
                  className="w-full px-3.5 py-2.5 text-sm bg-white/70 border border-[#B7B5AE] text-[#252525] focus:outline-none focus:border-[#252525]"
                />
              </div>
            </div>
          </section>

          {/* Image Replacement Section */}
          <section className="pt-6 border-t border-[#B7B5AE]/50">
            <h3 className="text-xs uppercase tracking-[0.18em] text-[#888780] mb-2">
              Replace Portfolio Photography
            </h3>
            <p className="text-xs text-[#888780] mb-4 leading-relaxed">
              Upload your own local photographs to preview them directly inside
              the presentation before exporting to PDF.
            </p>

            <div className="space-y-3">
              {(Object.keys(IMAGE_SLOT_LABELS) as ImageSlotId[]).map((slot) => {
                const meta = IMAGE_SLOT_LABELS[slot];
                const isCustom = images[slot] !== DEFAULT_IMAGES[slot];
                return (
                  <div
                    key={slot}
                    className="p-3.5 border border-[#B7B5AE]/60 bg-white/50 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#252525] truncate">
                        {meta.label}
                      </p>
                      <p className="text-[11px] text-[#888780] truncate">
                        {meta.context}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {isCustom && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateImage(slot, DEFAULT_IMAGES[slot])
                          }
                          className="text-[11px] text-[#888780] hover:text-[#252525] underline cursor-pointer"
                        >
                          Revert
                        </button>
                      )}
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#252525] text-[#F3F0EA] hover:bg-[#3A3A3A] transition-colors cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileChange(slot, e)}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <div className="px-7 py-4 border-t border-[#B7B5AE]/60 flex items-center justify-between">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 text-xs text-[#888780] hover:text-[#252525] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Defaults</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-medium uppercase tracking-[0.14em] bg-[#252525] text-[#F3F0EA] hover:bg-[#3A3A3A] transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
