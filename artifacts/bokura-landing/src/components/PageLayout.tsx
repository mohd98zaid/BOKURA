import React, { Suspense, useEffect, useState, ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingCTA } from "@/components/FloatingCTA";
import { InquireModal } from "@/components/InquireModal";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { CSSFallbackBackground } from "@/components/CSSFallbackBackground";
import { ConsentBanner } from "@/components/ConsentBanner";

const LazyThreeBackground = React.lazy(() =>
  import("@/components/ThreeBackground").then((m) => ({
    default: m.ThreeBackground,
  })),
);

export function PageLayout({
  children,
  currentPath,
  onModalStateChange,
}: {
  children: ReactNode;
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
    <div className="min-h-screen bg-[#050508] text-foreground font-sans relative selection:bg-primary/30 flex flex-col">
      {clientReady && <ScrollProgressBar />}
      <CSSFallbackBackground />
      {clientReady && (
        <Suspense fallback={null}>
          <LazyThreeBackground />
        </Suspense>
      )}

      <Navbar onOpenModal={handleOpenModal} />

      <main id="main-content" className="flex-grow">
        {children}
      </main>

      <Footer />

      <FloatingCTA onOpenModal={handleOpenModal} />
      <InquireModal open={modalOpen} onOpenChange={handleOpenChange} sourcePath={currentPath} />
      {clientReady && <ConsentBanner />}
    </div>
  );
}
