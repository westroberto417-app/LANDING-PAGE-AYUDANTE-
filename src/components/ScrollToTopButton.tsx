import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 320);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Subir arriba"
      title="Subir arriba"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={`fixed right-4 bottom-5 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#172554] border-b-[4px] bg-[#1E3A8A] text-[#FFFDF8] shadow-[0_12px_24px_-5px_rgba(23,37,84,0.55),0_4px_10px_-2px_rgba(72,48,14,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#162D6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] sm:right-6 sm:bottom-6 sm:h-12 sm:w-12 dark:border-[#7C2D12] dark:border-b-[#451A03] dark:bg-[#B45309] dark:text-[#FFFDF8] dark:shadow-[0_14px_28px_-5px_rgba(0,0,0,0.85)] dark:hover:bg-[#92400E] dark:focus-visible:outline-[#E5A95C] ${
        isVisible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
