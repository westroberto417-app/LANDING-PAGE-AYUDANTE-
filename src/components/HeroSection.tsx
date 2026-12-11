import { ArrowRight, BookOpen, Check, Moon, Palette, ShieldCheck, Sun, Users } from 'lucide-react';
import { useState } from 'react';
import type { DesignPreset } from '../App';
import { BethlehemStarIcon, ChristmasBranchCorner } from './ChristmasAccents';

interface HeroSectionProps {
  isNightMode: boolean;
  onToggleNightMode: () => void;
  designPreset: DesignPreset;
  onChangeDesignPreset: (preset: DesignPreset) => void;
  onRequestAccess: () => void;
  onOpenContactsAdmin: () => void;
  isAdmin: boolean;
  pendingCount: number;
}

export function HeroSection({
  isNightMode,
  onToggleNightMode,
  designPreset,
  onChangeDesignPreset,
  onRequestAccess,
  onOpenContactsAdmin,
  isAdmin,
  pendingCount,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const isChristmas = designPreset === 'navideno';

  const summaryHighlights = [
    {
      value: '66 Libros',
      label: 'Antiguo y Nuevo Testamento con filtro puntual',
      cardTone: 'card-3d-sky',
      valueColor: 'text-[#1E3A8A] dark:text-[#E5A95C]',
    },
    {
      value: '9 Herramientas',
      label: 'Módulo Descubrir con 5 modos visuales',
      cardTone: 'card-3d-amber',
      valueColor: 'text-[#9A4D08] dark:text-[#E5A95C]',
    },
    {
      value: '4+ Versiones',
      label: 'Comparador paralelo y texto original',
      cardTone: 'card-3d-emerald',
      valueColor: 'text-[#0F766E] dark:text-[#E5A95C]',
    },
    {
      value: '8 Recursos',
      label: 'Kit Ministerial práctico y Hoja de Púlpito',
      cardTone: 'card-3d-terracotta',
      valueColor: 'text-[#9C4221] dark:text-[#E5A95C]',
    },
  ];

  const heroImageSrc = isChristmas
    ? '/src/assets/images/christmas_bible_candlelight_1796913549999.jpg'
    : '/src/assets/images/hero_study_desk_1796866309397.jpg';

  const heroImageAlt = isChristmas
    ? 'Biblia abierta iluminada por vela de bronce y ramas de pino natural en mesa de estudio navideño'
    : 'Biblia de estudio abierta sobre un escritorio de madera junto a un cuaderno de bosquejo homilético y luz natural de mañana';

  return (
    <section
      id="inicio"
      className="border-b border-[#D9C498] bg-gradient-to-b from-[#F6ECD5] via-[#F2E5C6] to-[#EBD9B2] pt-8 pb-16 sm:pt-12 sm:pb-20 dark:border-[#3A2E24] dark:from-[#1A1410] dark:via-[#1E1712] dark:to-[#1A1410]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Reading Mode, Design Preset & Admin Workspace Toolbar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#D9C498] pb-4 dark:border-[#32271F]">
          <p className="text-xs font-semibold tracking-wide text-[#5B4628] dark:text-[#C9B9A6]">
            <span>Escrituras Canónicas</span>
            <span aria-hidden="true" className="mx-2 text-[#9A4D08] dark:text-[#E5A95C]">
              ·
            </span>
            <span>RVR1960 / NTV / LBLA / TLA</span>
            <span aria-hidden="true" className="mx-2 text-[#9A4D08] dark:text-[#E5A95C]">
              ·
            </span>
            <span>Hebreo Masorético y Griego Koiné</span>
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenContactsAdmin}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#C2A46D] border-b-[3px] bg-[#FFFDF8] px-3.5 py-1.5 text-xs font-bold text-[#1E3A8A] shadow-sm whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#EDF6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:border-[#4E3B2C] dark:bg-[#241C16] dark:text-[#FDE68A] dark:hover:bg-[#2E241C] dark:focus-visible:outline-[#E5A95C]"
              >
                <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Administrar solicitudes</span>
                {pendingCount > 0 ? (
                  <span className="inline-flex min-w-5 items-center justify-center rounded-md bg-[#B45309] px-1.5 py-0.5 text-[11px] font-extrabold text-white tabular-nums dark:bg-[#E5A95C] dark:text-[#1A1410]">
                    {pendingCount}
                  </span>
                ) : (
                  <span className="text-[11px] font-semibold opacity-80">(Activo)</span>
                )}
              </button>
            )}

            <div
              role="group"
              aria-label="Estilo visual"
              className="inline-flex items-center rounded-lg border border-[#C2A46D] bg-[#FFFDF8] p-1 shadow-sm dark:border-[#3E3024] dark:bg-[#241C16]"
            >
              <button
                type="button"
                onClick={() => onChangeDesignPreset('clasico')}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  designPreset === 'clasico'
                    ? 'bg-[#1E3A8A] text-white shadow-xs dark:bg-[#B45309]'
                    : 'text-[#5B4628] hover:text-[#1E3A8A] dark:text-[#C9B9A6] dark:hover:text-[#F4EDE2]'
                }`}
              >
                <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                Diseño clásico
              </button>
              <button
                type="button"
                onClick={() => onChangeDesignPreset('navideno')}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  designPreset === 'navideno'
                    ? 'bg-[#8B1E24] text-[#FFFDF8] shadow-xs'
                    : 'text-[#5B4628] hover:text-[#8B1E24] dark:text-[#C9B9A6] dark:hover:text-[#FDE68A]'
                }`}
              >
                <BethlehemStarIcon className="h-3.5 w-3.5" />
                Toque navideño
              </button>
            </div>

            <div
              role="group"
              aria-label="Modo de lectura"
              className="inline-flex items-center rounded-lg border border-[#C2A46D] bg-[#FFFDF8] p-1 shadow-sm dark:border-[#3E3024] dark:bg-[#241C16]"
            >
              <button
                type="button"
                onClick={() => isNightMode && onToggleNightMode()}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  !isNightMode
                    ? 'bg-[#1E3A8A] text-white shadow-xs'
                    : 'text-[#C9B9A6] hover:text-[#F4EDE2]'
                }`}
              >
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                Modo claro cálido
              </button>
              <button
                type="button"
                onClick={() => !isNightMode && onToggleNightMode()}
                className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isNightMode
                    ? 'bg-[#B45309] text-white shadow-xs'
                    : 'text-[#5B4628] hover:text-[#1E3A8A]'
                }`}
              >
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                Lectura nocturna
              </button>
            </div>
          </div>
        </div>

        {/* Hero Proposition */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
              Biblioteca bíblica{' '}
              <span className="font-serif italic font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
                y preparación homilética
              </span>
            </p>

            <h1
              className="mt-3 font-serif font-bold tracking-tight text-[#1D1712] text-balance dark:text-[#F4EDE2]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.4rem)', lineHeight: 1.13 }}
            >
              Estudie la Palabra con{' '}
              <span className="text-[#1D4ED8] dark:text-[#93C5FD]">profundidad bíblica</span> y{' '}
              <span className="italic text-[#B45309] dark:text-[#E5A95C]">
                predique con claridad
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3B2F22] sm:text-lg dark:text-[#D6C7B5]">
              <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                Biblioteca de estudio bíblico,
              </strong>{' '}
              comparación de traducciones, contexto histórico,{' '}
              <strong className="font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                sabiduría visual
              </strong>{' '}
              y preparación homilética en un mismo espacio ordenado.
            </p>

            {/* Hero Primary Callout Box */}
            <div
              className={`relative mt-5 overflow-hidden rounded-xl p-5 ${
                isChristmas ? 'card-3d-christmas-pine' : 'card-3d-amber'
              }`}
            >
              {isChristmas && <ChristmasBranchCorner position="top-right" tone="pine" />}

              {isChristmas && (
                <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#8B1E24] dark:text-[#FDE68A]">
                  <BethlehemStarIcon className="h-3.5 w-3.5" />
                  <span>Edición especial de Navidad · Al servicio del púlpito</span>
                </p>
              )}

              <p className="relative z-10 text-sm leading-relaxed text-[#3B2F22] dark:text-[#D6C7B5]">
                Diseñada para{' '}
                <strong className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                  pastores, maestros de Escuela Bíblica (EBD), líderes de células, jóvenes y todo
                  creyente
                </strong>
                .{' '}
                <span className="font-semibold text-[#9A4D08] dark:text-[#E5A95C]">
                  100% fundamentada en las Escrituras canónicas
                </span>{' '}
                y Biblias de estudio clásicas reconocidas (Diario Vivir, Scofield, Amplificada y
                Ryrie), sin sesgos ajenos a la sana doctrina.
              </p>

              <ul className="relative z-10 mt-4 space-y-2 border-t border-[#E6D6B5] pt-4 text-xs font-semibold text-[#1D1712] sm:text-sm dark:border-[#3A2E24] dark:text-[#F4EDE2]">
                <li className="flex items-center gap-2.5">
                  <Check
                    className={`h-4 w-4 shrink-0 ${
                      isChristmas
                        ? 'text-[#166534] dark:text-[#86EFAC]'
                        : 'text-[#0F766E] dark:text-[#E5A95C]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>Ahorre horas semanales con búsquedas y filtros por versículo exacto</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check
                    className={`h-4 w-4 shrink-0 ${
                      isChristmas
                        ? 'text-[#166534] dark:text-[#86EFAC]'
                        : 'text-[#0F766E] dark:text-[#E5A95C]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>Exégesis en Hebreo Masorético, Griego Koiné y 4+ versiones en paralelo</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check
                    className={`h-4 w-4 shrink-0 ${
                      isChristmas
                        ? 'text-[#166534] dark:text-[#86EFAC]'
                        : 'text-[#0F766E] dark:text-[#E5A95C]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>Bosquejos, Hoja de Púlpito con cronómetro e impresión profesional</span>
                </li>
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestAccess}
                className={`inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border border-b-[4px] px-6 py-3 text-sm font-bold text-white shadow-lg whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  isChristmas
                    ? 'border-[#580F14] bg-[#8B1E24] hover:bg-[#6E1418] focus-visible:outline-[#8B1E24] dark:border-[#7C2D12] dark:bg-[#991B1B] dark:hover:bg-[#7F1D1D]'
                    : 'border-[#172554] bg-[#1E3A8A] hover:bg-[#172554] focus-visible:outline-[#1E3A8A] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E] dark:focus-visible:outline-[#E5A95C]'
                }`}
              >
                {isChristmas && <BethlehemStarIcon className="h-4 w-4 text-[#FDE68A]" />}
                <span>Solicitar acceso autorizado</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#video-promocional"
                className="inline-flex min-h-12 items-center rounded-lg border border-[#C2A46D] border-b-[3px] bg-[#FFFDF8] px-5 py-3 text-sm font-bold text-[#1E3A8A] shadow-md whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#EDF6FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] dark:border-[#4A392B] dark:bg-[#261D16] dark:text-[#F4EDE2] dark:hover:bg-[#2E241C]"
              >
                Ver video de presentación
              </a>

              <a
                href="#garantia-7-dias"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-[#C2A46D] border-b-[3px] bg-[#FFFDF8] px-4 py-3 text-xs font-bold text-[#9A4D08] shadow-sm whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FEF3C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A4D08] sm:text-sm dark:border-[#4A392B] dark:bg-[#261D16] dark:text-[#FDE68A] dark:hover:bg-[#2E241C]"
              >
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Oferta $20.000 · Garantía 7 días</span>
              </a>
            </div>
          </div>

          {/* Dominant 16:9 / Stretched 3D Editorial Frame */}
          <div className="lg:col-span-6">
            <div className="card-3d flex h-full flex-col overflow-hidden rounded-2xl">
              {!imgError ? (
                <img
                  src={heroImageSrc}
                  alt={heroImageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-video w-full object-cover lg:flex-1"
                />
              ) : (
                <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F6ECD5] to-[#EBD9B2] p-8 text-center lg:flex-1 dark:from-[#2E241C] dark:to-[#1A1410]">
                  <BookOpen className="h-10 w-10 text-[#1E3A8A] dark:text-[#E5A95C]" />
                  <p className="font-serif text-lg font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                    Mesa de estudio bíblico y preparación homilética
                  </p>
                </div>
              )}

              <div className="border-t border-[#E6D6B5] bg-[#FFFDF8] px-6 py-4 dark:border-[#3A2E24] dark:bg-[#261D16]">
                {isChristmas ? (
                  <>
                    <p className="font-serif text-base italic font-medium text-[#8B1E24] dark:text-[#FDE68A]">
                      «Porque os ha nacido hoy, en la ciudad de David, un Salvador, que es CRISTO
                      el Señor.»
                    </p>
                    <p className="mt-1.5 text-xs font-bold tracking-wide text-[#166534] dark:text-[#C9B9A6]">
                      Lucas 2:11 · RVR1960 · Tiempo de Navidad
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-serif text-base italic font-medium text-[#1E3A8A] dark:text-[#E5A95C]">
                      «Procura con diligencia presentarte a Dios aprobado, como obrero que no tiene
                      de qué avergonzarse, que usa bien la palabra de verdad.»
                    </p>
                    <p className="mt-1.5 text-xs font-bold tracking-wide text-[#9A4D08] dark:text-[#C9B9A6]">
                      2 Timoteo 2:15 · RVR1960
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column 3D Plaque Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summaryHighlights.map((item) => (
            <div key={item.value} className={`${item.cardTone} card-3d-interactive rounded-xl px-6 py-5`}>
              <p className={`font-serif text-2xl font-bold tabular-nums ${item.valueColor}`}>
                {item.value}
              </p>
              <p className="mt-1.5 text-sm font-medium leading-snug text-[#4A3B28] dark:text-[#D6C7B5]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
