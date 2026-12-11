import { useLanguage } from "@/context/LanguageContext";

export function FloatingCTA({ onOpenModal }: { onOpenModal: () => void }) {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-5 end-5 z-40 md:hidden">
      <button
        type="button"
        onClick={onOpenModal}
        data-testid="button-floating-cta"
        className="relative bg-primary text-black font-bold px-5 py-3 rounded-full text-sm shadow-[0_0_24px_rgba(0,212,255,0.5)] active:scale-95 transition-all duration-200 flex items-center gap-2 min-h-[44px]"
      >
        <span className="w-2 h-2 rounded-full bg-black/70" aria-hidden="true" />
        <span>{t.floatingCta}</span>
      </button>
    </div>
  );
}
