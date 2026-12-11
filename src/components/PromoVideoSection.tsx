import { ArrowRight, BookOpen, Pause, Play, RotateCcw, ShieldCheck, SkipBack, SkipForward } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { BethlehemStarIcon } from './ChristmasAccents';

interface PromoScene {
  id: number;
  chapter: string;
  title: string;
  narration: string;
  highlight: string;
  image: string;
  alt: string;
}

const PROMO_SCENES: PromoScene[] = [
  {
    id: 1,
    chapter: 'Escena 01',
    title: 'Estudie la Escritura con profundidad y orden',
    narration:
      'Ayudante del Predicador reúne biblioteca bíblica, comparación de traducciones y preparación homilética en un solo lugar fiel a la Sana Doctrina.',
    highlight: '66 libros canónicos · Acceso rápido por versículo o rango',
    image: '/src/assets/images/hero_study_desk_1796866309397.jpg',
    alt: 'Biblia de estudio abierta junto a un cuaderno de bosquejo homilético en escritorio de madera',
  },
  {
    id: 2,
    chapter: 'Escena 02',
    title: '7 Capas de Sabiduría, Léxico Original y Atlas',
    narration:
      'Comprenda cada pasaje desde su contexto histórico y geográfico hasta las raíces en Hebreo Masorético y Griego Koiné, explicado en lenguaje claro.',
    highlight: '9 herramientas en Descubrir · 5 modos visuales exportables',
    image: '/src/assets/images/promo_biblical_atlas_study_1796881256850.jpg',
    alt: 'Atlas histórico bíblico abierto junto a un léxico de griego del Nuevo Testamento y una Biblia de cuero',
  },
  {
    id: 3,
    chapter: 'Escena 03',
    title: 'Respaldo histórico en manuscritos y costumbres',
    narration:
      'Enriquezca sus predicaciones con datos de Qumrán, códices antiguos, costumbres hebreas y láminas ampliables del entorno bíblico.',
    highlight: 'Rollos del Mar Muerto · Diccionario, Enciclopedia y Quién es Quién',
    image: '/src/assets/images/biblical_manuscripts_scene_1796866307608.jpg',
    alt: 'Pergaminos antiguos y manuscritos bíblicos sobre una mesa de cedro iluminada por luz natural',
  },
  {
    id: 4,
    chapter: 'Escena 04',
    title: 'Comparador paralelo y Biblias de estudio clásicas',
    narration:
      'Compare en columnas paralelas RVR1960, NTV, LBLA, TLA y el texto original, destacando matices de traducción al instante.',
    highlight: 'Diario Vivir · Scofield · Amplificada · Ryrie',
    image: '/src/assets/images/promo_parallel_bibles_1796881256699.jpg',
    alt: 'Tres Biblias de estudio abiertas en paralelo sobre mesa de madera con notas al margen',
  },
  {
    id: 5,
    chapter: 'Escena 05',
    title: 'Del bosquejo estructurado a la Hoja de Púlpito',
    narration:
      'Cree bosquejos por público, duración y estilo, predique con cronómetro y tamaño de letra ajustable e imprima en formato multipágina.',
    highlight: 'Modo Púlpito · Creador de Bosquejos · Biblioteca de Sermones',
    image: '/src/assets/images/pulpit_lectern_notes_1796866307664.jpg',
    alt: 'Biblia abierta y hoja de predicación impresa sobre un púlpito de madera iluminado por la mañana',
  },
  {
    id: 6,
    chapter: 'Escena 06',
    title: 'Equipamiento semanal para EBD, células y líderes',
    narration:
      'Incluye guías para grupos pequeños, clases de Escuela Bíblica por edades, Cuaderno Personal categorizado y 8 recursos del Kit Ministerial.',
    highlight: 'Plan anual 52 domingos · Ofrenda · Checklist de Púlpito',
    image: '/src/assets/images/small_group_study_1796866307923.jpg',
    alt: 'Grupo pequeño de estudio bíblico compartiendo alrededor de una mesa con Biblias abiertas',
  },
];

const SCENE_DURATION_MS = 5500;

interface PromoVideoSectionProps {
  onRequestAccess: () => void;
  isChristmas?: boolean;
}

export function PromoVideoSection({ onRequestAccess, isChristmas = false }: PromoVideoSectionProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [tickProgress, setTickProgress] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (!isPlaying) return;

    const stepMs = 100;
    const increment = stepMs / SCENE_DURATION_MS;

    const timer = window.setInterval(() => {
      setTickProgress((prev) => {
        if (prev + increment >= 1) {
          setCurrentIdx((idx) => (idx + 1) % PROMO_SCENES.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleSelectScene = (index: number) => {
    setCurrentIdx(index);
    setTickProgress(0);
  };

  const handlePrev = () => {
    setCurrentIdx((idx) => (idx - 1 + PROMO_SCENES.length) % PROMO_SCENES.length);
    setTickProgress(0);
  };

  const handleNext = () => {
    setCurrentIdx((idx) => (idx + 1) % PROMO_SCENES.length);
    setTickProgress(0);
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setTickProgress(0);
    setIsPlaying(true);
  };

  const handleSeekBar = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.min(0.999, Math.max(0, (e.clientX - rect.left) / rect.width));
    const exactScene = ratio * PROMO_SCENES.length;
    const sceneIndex = Math.floor(exactScene);
    const sceneFraction = exactScene - sceneIndex;
    setCurrentIdx(sceneIndex);
    setTickProgress(sceneFraction);
  };

  const activeScene = PROMO_SCENES[currentIdx];
  const totalSeconds = Math.round((PROMO_SCENES.length * SCENE_DURATION_MS) / 1000);
  const currentElapsedSec = Math.min(
    totalSeconds,
    Math.round(((currentIdx + tickProgress) * SCENE_DURATION_MS) / 1000),
  );

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section
      id="video-promocional"
      className="border-b border-[#D9C498] bg-[#F6ECD5] py-16 sm:py-20 dark:border-[#3A2E24] dark:bg-[#1E1712]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
              Presentación visual · Recorrido guiado
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1D1712] text-balance sm:text-4xl dark:text-[#F4EDE2]">
              Descubra en acción cómo{' '}
              <span className="italic text-[#1E3A8A] dark:text-[#93C5FD]">
                Ayudante del Predicador
              </span>{' '}
              fortalece su ministerio
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <a
              href="#garantia-7-dias"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[#C2A46D] border-b-[3px] bg-[#FFFDF8] px-4 py-2 text-xs font-bold text-[#9A4D08] shadow-sm whitespace-nowrap shrink-0 transition-all hover:-translate-y-0.5 hover:bg-[#FEF3C7] sm:text-sm dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#FDE68A] dark:hover:bg-[#2E241C]"
            >
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Garantía de 7 días</span>
            </a>

            <button
              type="button"
              onClick={onRequestAccess}
              className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-b-[3px] px-5 py-2.5 text-sm font-bold text-white shadow-md whitespace-nowrap shrink-0 transition-all hover:-translate-y-0.5 ${
                isChristmas
                  ? 'border-[#580F14] bg-[#8B1E24] hover:bg-[#6E1418] dark:border-[#7C2D12] dark:bg-[#991B1B] dark:hover:bg-[#7F1D1D]'
                  : 'border-[#172554] bg-[#1E3A8A] hover:bg-[#172554] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]'
              }`}
            >
              {isChristmas && <BethlehemStarIcon className="h-4 w-4 text-[#FDE68A]" />}
              <span>Solicitar acceso ahora</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3D Video Theater Plaque */}
        <div className="card-3d mt-8 overflow-hidden rounded-2xl">
          {/* 16:9 Pure Visual Presentation Stage (zero overlapping text on mobile) */}
          <div className="relative aspect-video w-full overflow-hidden bg-[#14100C]">
            {PROMO_SCENES.map((scene, index) => {
              const isCurrent = index === currentIdx;
              const zoomScale = isCurrent ? 1 + tickProgress * 0.05 : 1;
              return (
                <div
                  key={scene.id}
                  aria-hidden={!isCurrent}
                  className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                    isCurrent ? 'z-10 opacity-100' : 'z-0 opacity-0'
                  }`}
                >
                  {!failedImages[scene.id] ? (
                    <img
                      src={scene.image}
                      alt={scene.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [scene.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-150 ease-linear"
                      style={{ transform: `scale(${zoomScale.toFixed(4)})` }}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#2C2117] to-[#14100C] p-8 text-center">
                      <BookOpen className="h-10 w-10 text-[#E5A95C]" />
                      <p className="font-serif text-xl font-bold text-[#F4EDE2]">{scene.title}</p>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Subtle top bar gradient only for single-line scene index */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-16 bg-gradient-to-b from-black/70 to-transparent"
            />

            <div className="absolute top-3 left-4 right-4 z-30 flex items-center justify-between gap-3 text-xs font-bold text-white sm:top-4 sm:left-6 sm:right-6">
              <span className="truncate tracking-wide text-[#FDE68A]">
                {activeScene.chapter} · Ayudante del Predicador
              </span>
              <span className="shrink-0 tabular-nums text-white/95">
                {currentIdx + 1} / {PROMO_SCENES.length}
              </span>
            </div>
          </div>

          {/* Clickable Interactive Video Progress Bar (GPU transform scaleX) */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Progreso de la presentación"
            aria-valuemin={0}
            aria-valuemax={totalSeconds}
            aria-valuenow={currentElapsedSec}
            onClick={handleSeekBar}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') handleNext();
              if (e.key === 'ArrowLeft') handlePrev();
            }}
            className="h-2 w-full cursor-pointer bg-[#D9C498] dark:bg-[#3A2E24]"
          >
            <div
              className="h-full w-full origin-left bg-[#1E3A8A] transition-transform duration-100 dark:bg-[#E5A95C]"
              style={{
                transform: `scaleX(${(currentIdx + tickProgress) / PROMO_SCENES.length})`,
              }}
            />
          </div>

          {/* Dedicated Editorial Narration Panel Below Video (Zero Overlap on All Viewports) */}
          <div className="border-b border-[#E6D6B5] bg-[#FFFDF8] px-5 py-5 sm:px-8 sm:py-6 dark:border-[#3A2E24] dark:bg-[#261D16]">
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
                {activeScene.highlight}
              </p>
              <h3 className="font-serif text-xl font-bold text-[#1E3A8A] sm:text-2xl dark:text-[#F4EDE2]">
                {activeScene.title}
              </h3>
              <p className="mt-1 max-w-4xl text-sm leading-relaxed text-[#3B2F22] sm:text-base dark:text-[#D6C7B5]">
                {activeScene.narration}
              </p>
            </div>
          </div>

          {/* Player Transport Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6D6B5] bg-[#FAF3E3] px-4 py-3.5 sm:px-6 dark:border-[#3A2E24] dark:bg-[#211913]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#172554] border-b-2 bg-[#1E3A8A] px-4 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-[#172554] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    Pausar presentación
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Reproducir presentación
                  </>
                )}
              </button>

              <button
                type="button"
                aria-label="Escena anterior"
                onClick={handlePrev}
                className="inline-flex min-h-10 min-w-10 cursor-pointer items-center justify-center rounded-lg border border-[#D9C498] bg-[#FFFDF8] text-[#1D1712] hover:bg-[#EDF6FC] dark:border-[#3A2E24] dark:bg-[#1A1410] dark:text-[#F4EDE2]"
              >
                <SkipBack className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Siguiente escena"
                onClick={handleNext}
                className="inline-flex min-h-10 min-w-10 cursor-pointer items-center justify-center rounded-lg border border-[#D9C498] bg-[#FFFDF8] text-[#1D1712] hover:bg-[#EDF6FC] dark:border-[#3A2E24] dark:bg-[#1A1410] dark:text-[#F4EDE2]"
              >
                <SkipForward className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Reiniciar presentación"
                onClick={handleRestart}
                className="inline-flex min-h-10 min-w-10 cursor-pointer items-center justify-center rounded-lg border border-[#D9C498] bg-[#FFFDF8] text-[#1D1712] hover:bg-[#EDF6FC] dark:border-[#3A2E24] dark:bg-[#1A1410] dark:text-[#F4EDE2]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="text-xs font-bold text-[#4A3B28] tabular-nums dark:text-[#C9B9A6]">
              {formatDuration(currentElapsedSec)} / {formatDuration(totalSeconds)}
            </div>
          </div>

          {/* 6 Clickable Scene Chapter Thumbnails */}
          <div className="grid grid-cols-2 gap-3 bg-[#F6ECD5] p-4 sm:grid-cols-3 lg:grid-cols-6 dark:bg-[#1A1410]">
            {PROMO_SCENES.map((scene, idx) => {
              const isActive = idx === currentIdx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleSelectScene(idx)}
                  className={`group flex cursor-pointer flex-col overflow-hidden rounded-lg border text-left transition-all ${
                    isActive
                      ? 'border-[#1E3A8A] border-b-[3px] bg-[#EDF6FC] shadow-sm dark:border-[#E5A95C] dark:bg-[#2D2219]'
                      : 'border-[#D9C498] bg-[#FFFDF8] opacity-85 hover:opacity-100 dark:border-[#3A2E24] dark:bg-[#261D16]'
                  }`}
                >
                  <div className="aspect-video w-full overflow-hidden bg-[#261D16]">
                    {!failedImages[scene.id] ? (
                      <img
                        src={scene.image}
                        alt={scene.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <BookOpen className="h-5 w-5 text-[#E5A95C]" />
                      </div>
                    )}
                  </div>
                  <div className="p-2.5">
                    <p className="text-[11px] font-bold text-[#9A4D08] tabular-nums dark:text-[#E5A95C]">
                      {scene.chapter}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-snug text-[#1D1712] dark:text-[#F4EDE2]">
                      {scene.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
