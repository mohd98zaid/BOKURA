import { useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useLanguage } from "@/context/LanguageContext";
import { InquiryForm } from "@/components/InquiryForm";
import { trackAnalyticsEvent } from "@/lib/analytics";

export function InquireModal({
  open,
  onOpenChange,
  sourcePath,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sourcePath?: string;
}) {
  const { t, lang } = useLanguage();

  useEffect(() => {
    if (open) {
      trackAnalyticsEvent("inquiry_form_open", { lang, page_path: sourcePath });
    }
  }, [open, lang, sourcePath]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="liquid-glass-static border-white/[0.12] sm:max-w-[600px] p-0 overflow-hidden bg-[#0B111E]">
        <div className="absolute inset-0 mesh-gradient opacity-40 z-0" />
        <div className="relative z-10 p-5 sm:p-7">
          <DialogHeader className="mb-4">
            <DialogTitle className="text-xl sm:text-2xl font-display text-white">
              {t.modal.title}
            </DialogTitle>
            <DialogDescription className="text-gray-300 text-xs sm:text-sm leading-relaxed">
              {t.modal.subtitle}
            </DialogDescription>
          </DialogHeader>

          <InquiryForm sourcePath={sourcePath} idPrefix="modal-inq" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
