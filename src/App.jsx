import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SLIDES_META } from './data/presentationData';
import ProgressBar from './components/ProgressBar';
import NavigationControls from './components/NavigationControls';
import OverviewModal from './components/OverviewModal';
import BilanModal from './components/BilanModal';
import Slide1Cover from './slides/Slide1Cover';
import Slide2Definition from './slides/Slide2Definition';
import Slide3Structure from './slides/Slide3Structure';
import Slide4Types from './slides/Slide4Types';
import Slide5RulesAudit from './slides/Slide5RulesAudit';
import Slide6Cases from './slides/Slide6Cases';
import Slide7Conclusion from './slides/Slide7Conclusion';

const slideVariants = {
  enter: (direction) => ({
    x: direction >= 0 ? 48 : -48,
    opacity: 0,
    scale: 0.985,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: 'spring', stiffness: 320, damping: 32 },
      opacity: { duration: 0.25 },
      scale: { duration: 0.25 },
    },
  },
  exit: (direction) => ({
    x: direction >= 0 ? -48 : 48,
    opacity: 0,
    scale: 0.985,
    transition: {
      x: { duration: 0.2 },
      opacity: { duration: 0.18 },
    },
  }),
};

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [bilanOpen, setBilanOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalSlides = SLIDES_META.length;
  const currentSlideMeta = SLIDES_META[currentIndex];

  const goToSlide = useCallback(
    (nextIndex) => {
      if (nextIndex < 0 || nextIndex >= totalSlides || nextIndex === currentIndex) return;
      setDirection(nextIndex > currentIndex ? 1 : -1);
      setCurrentIndex(nextIndex);
    },
    [currentIndex, totalSlides]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < totalSlides - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentIndex, totalSlides]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Do not change slides if a modal/dialog is open or user is typing
      const modalOpen = overviewOpen || bilanOpen || Boolean(document.querySelector('[role="dialog"]'));
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      if (e.key === 'f' || e.key === 'F') {
        if (!modalOpen) {
          e.preventDefault();
          toggleFullscreen();
        }
        return;
      }

      if (modalOpen) return;

      if (e.key === 'ArrowRight' || e.key === ' ' || e.code === 'Space' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(totalSlides - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [overviewOpen, bilanOpen, handleNext, handlePrev, goToSlide, totalSlides, toggleFullscreen]);

  const renderSlide = () => {
    switch (currentIndex) {
      case 0:
        return <Slide1Cover onNext={handleNext} onGoTo={goToSlide} />;
      case 1:
        return <Slide2Definition />;
      case 2:
        return <Slide3Structure />;
      case 3:
        return <Slide4Types />;
      case 4:
        return <Slide5RulesAudit />;
      case 5:
        return <Slide6Cases />;
      case 6:
        return (
          <Slide7Conclusion
            onOpenBilan={() => setBilanOpen(true)}
            onRestart={() => goToSlide(0)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#060913] text-slate-100">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute top-1/3 -right-32 h-[26rem] w-[26rem] rounded-full bg-emerald-500/12 blur-[130px]" />
        <div className="absolute -bottom-36 left-1/3 h-[24rem] w-[24rem] rounded-full bg-amber-500/10 blur-[130px]" />
        {/* Subtle technical grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Top Progress & Header */}
      <ProgressBar
        currentIndex={currentIndex}
        totalSlides={totalSlides}
        currentSlideMeta={currentSlideMeta}
        onOpenOverview={() => setOverviewOpen(true)}
        onOpenBilan={() => setBilanOpen(true)}
      />

      {/* Main Slide Viewport */}
      <main className="relative z-10 flex-1 overflow-y-auto overflow-x-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlideMeta.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="min-h-full w-full flex flex-col justify-center"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Controls */}
      <NavigationControls
        currentIndex={currentIndex}
        totalSlides={totalSlides}
        slidesMeta={SLIDES_META}
        onPrev={handlePrev}
        onNext={handleNext}
        onGoTo={goToSlide}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
      />

      {/* Global Modals */}
      <OverviewModal
        isOpen={overviewOpen}
        onClose={() => setOverviewOpen(false)}
        slidesMeta={SLIDES_META}
        currentIndex={currentIndex}
        onSelectSlide={goToSlide}
      />

      <BilanModal isOpen={bilanOpen} onClose={() => setBilanOpen(false)} />
    </div>
  );
}
