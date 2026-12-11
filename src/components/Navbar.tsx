import { Menu, X } from 'lucide-react';
import { type MouseEvent, useState } from 'react';

interface NavbarProps {
  onRequestAccess: () => void;
  onOpenContactsAdmin: () => void;
  isAdmin: boolean;
  pendingCount: number;
}

export function Navbar({
  onRequestAccess,
  onOpenContactsAdmin,
  isAdmin,
  pendingCount,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleScrollTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { href: '#video-promocional', label: 'Video' },
    { href: '#propuesta', label: 'Propuesta' },
    { href: '#modulos', label: 'Módulos' },
    { href: '#vistas', label: 'Vista previa' },
    { href: '#preguntas', label: 'Preguntas' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#D9C498] bg-[#F6ECD5]/95 shadow-sm backdrop-blur-sm dark:border-[#3A2E24] dark:bg-[#1A1410]/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Balancing spacer on mobile/tablet so the brand plaque sits centered */}
        <div className="w-9 shrink-0 sm:w-11 lg:hidden" aria-hidden="true" />

        {/* Zone 1: Single text element wordmark inside defined 3D plaque */}
        <a
          href="#inicio"
          onClick={handleScrollTop}
          title="Ir arriba de todo"
          className="brand-plaque-3d brand-title-shadow inline-flex min-h-11 max-w-[calc(100vw-7.25rem)] shrink-0 items-center justify-center truncate rounded-xl px-3 py-2 text-center font-serif text-[17px] font-extrabold tracking-tight text-[#162D6E] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] min-[380px]:text-lg sm:max-w-none sm:px-5 sm:text-xl lg:text-xl xl:text-2xl dark:text-[#FDE68A] dark:focus-visible:outline-[#E5A95C]"
        >
          Ayudante del Predicador
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-6 text-sm font-semibold text-[#3B2F22] lg:flex dark:text-[#D6C7B5]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1E3A8A] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] dark:hover:text-[#F4EDE2] dark:focus-visible:outline-[#E5A95C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestAccess}
            className="hidden min-h-10 cursor-pointer items-center justify-center rounded-lg border border-[#172554] border-b-[3px] bg-[#1E3A8A] px-4 py-2 text-sm font-bold text-white shadow-md whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#172554] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] sm:inline-flex dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E] dark:focus-visible:outline-[#E5A95C]"
          >
            Solicitar acceso
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-[#D9C498] bg-[#FFFDF8] text-[#1D1712] shadow-xs transition-colors hover:bg-[#EDF6FC] lg:hidden dark:border-[#3A2E24] dark:bg-[#261D16] dark:text-[#F4EDE2] dark:hover:bg-[#2E241C]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#D9C498] bg-[#F6ECD5] px-4 py-4 lg:hidden dark:border-[#3A2E24] dark:bg-[#1A1410]">
          <nav aria-label="Navegación móvil" className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[#1D1712] hover:bg-[#FFFDF8] dark:text-[#F4EDE2] dark:hover:bg-[#2A2018]"
              >
                {link.label}
              </a>
            ))}
            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContactsAdmin();
                }}
                className="flex min-h-11 cursor-pointer items-center justify-between rounded-md px-3 text-left text-sm font-bold text-[#9A4D08] hover:bg-[#FFFDF8] dark:text-[#E5A95C] dark:hover:bg-[#2A2018]"
              >
                <span>Administrar solicitudes</span>
                {pendingCount > 0 ? (
                  <span className="inline-flex min-w-5 items-center justify-center rounded-md bg-[#B45309] px-1.5 py-0.5 text-xs font-extrabold text-white tabular-nums dark:bg-[#E5A95C] dark:text-[#1A1410]">
                    {pendingCount} pendiente{pendingCount === 1 ? '' : 's'}
                  </span>
                ) : (
                  <span className="text-xs font-semibold opacity-80">Activo</span>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestAccess();
              }}
              className="mt-2 min-h-11 w-full cursor-pointer rounded-lg border-b-[3px] border-[#172554] bg-[#1E3A8A] px-4 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#172554] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
            >
              Solicitar acceso autorizado
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
