import React, { Suspense, useEffect, useState, ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { InquireModal } from "@/components/InquireModal";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { CSSFallbackBackground } from "@/components/CSSFallbackBackground";
import { ConsentBanner } from "@/components/ConsentBanner";

const LazyModernBackground = React.lazy(() =>
  import("@/components/ModernBackground").then((m) => ({
    default: m.ModernBackground,
  })),
);

export function PageLayout({
  children,
  currentPath,
  onModalStateChange,
}: {
  children: ReactNode | ((ctx: { openModal: () => void }) => ReactNode);
  currentPath?: string;
  onModalStateChange?: (open: boolean) => void;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [clientReady, setClientReady] = useState(false);

  useEffect(() => {
    setClientReady(true);
  }, []);

  const handleOpenModal = () => {
    setModalOpen(true);
    onModalStateChange?.(true);
  };

  const handleOpenChange = (open: boolean) => {
    setModalOpen(open);
    onModalStateChange?.(open);
  };

  return (
    <div className="min-h-screen text-foreground font-sans relative selection:bg-primary/25 flex flex-col">
      {clientReady && <ScrollProgressBar />}
      <CSSFallbackBackground />
      {clientReady && (
        <Suspense fallback={null}>
          <LazyModernBackground />
        </Suspense>
      )}

      <Navbar onOpenModal={handleOpenModal} />

      <main id="main-content" className="relative z-10 flex-grow">
        {typeof children === "function" ? children({ openModal: handleOpenModal }) : children}
      </main>

      <Footer />

      <InquireModal open={modalOpen} onOpenChange={handleOpenChange} sourcePath={currentPath} />
      {clientReady && <ConsentBanner />}
    </div>
  );
}
