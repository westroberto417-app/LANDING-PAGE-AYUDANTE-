import {
  BookOpen,
  Columns2,
  FolderHeart,
  Layers,
  Mic,
  NotebookPen,
  ScrollText,
} from 'lucide-react';
import { useState } from 'react';
import {
  DISCOVER_TOOLS,
  FIVE_VISUAL_MODES,
  KIT_MINISTERIAL_ITEMS,
} from '../data/landingData';

type ModuleTabId =
  | 'descubrir'
  | 'pasajes'
  | 'comparador'
  | 'sermones'
  | 'kit'
  | 'cuaderno';

interface ModuleTabConfig {
  id: ModuleTabId;
  label: string;
  accentClass: string;
  activeBgClass: string;
}

const MODULE_TABS: ModuleTabConfig[] = [
  {
    id: 'descubrir',
    label: 'Descubrir (9)',
    accentClass: 'text-[#1E3A8A] dark:text-[#93C5FD]',
    activeBgClass:
      'bg-[#1E3A8A] text-white border-[#172554] border-b-[3px] shadow-md dark:bg-[#2563EB] dark:border-[#1D4ED8]',
  },
  {
    id: 'pasajes',
    label: 'Pasajes',
    accentClass: 'text-[#0F766E] dark:text-[#5EEAD4]',
    activeBgClass:
      'bg-[#0F766E] text-white border-[#115E59] border-b-[3px] shadow-md dark:bg-[#0D9488] dark:border-[#0F766E]',
  },
  {
    id: 'comparador',
    label: 'Comparador',
    accentClass: 'text-[#0369A1] dark:text-[#7DD3FC]',
    activeBgClass:
      'bg-[#0369A1] text-white border-[#075985] border-b-[3px] shadow-md dark:bg-[#0284C7] dark:border-[#0369A1]',
  },
  {
    id: 'sermones',
    label: 'Sermones y EBD',
    accentClass: 'text-[#9A4D08] dark:text-[#FBBF24]',
    activeBgClass:
      'bg-[#B45309] text-white border-[#78350F] border-b-[3px] shadow-md dark:bg-[#D97706] dark:border-[#B45309]',
  },
  {
    id: 'kit',
    label: 'Kit Ministerial (8)',
    accentClass: 'text-[#4338CA] dark:text-[#A5B4FC]',
    activeBgClass:
      'bg-[#4338CA] text-white border-[#312E81] border-b-[3px] shadow-md dark:bg-[#4F46E5] dark:border-[#3730A3]',
  },
  {
    id: 'cuaderno',
    label: 'Cuaderno Personal',
    accentClass: 'text-[#7C2D12] dark:text-[#FDBA74]',
    activeBgClass:
      'bg-[#7C2D12] text-white border-[#431407] border-b-[3px] shadow-md dark:bg-[#9A3412] dark:border-[#7C2D12]',
  },
];

export function ModulesSection() {
  const [activeTab, setActiveTab] = useState<ModuleTabId>('descubrir');
  const [activeVisualModeId, setActiveVisualModeId] = useState<string>(FIVE_VISUAL_MODES[0].id);
  const [manuscriptsImgError, setManuscriptsImgError] = useState(false);
  const [pulpitImgError, setPulpitImgError] = useState(false);
  const [atlasImgError, setAtlasImgError] = useState(false);
  const [parallelImgError, setParallelImgError] = useState(false);

  const activeVisualMode =
    FIVE_VISUAL_MODES.find((m) => m.id === activeVisualModeId) ?? FIVE_VISUAL_MODES[0];

  return (
    <section
      id="modulos"
      className="border-b border-[#D9C498] bg-[#F2E5C6] py-16 sm:py-24 dark:border-[#3A2E24] dark:bg-[#1A1410]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
            Arquitectura completa de la aplicación
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1D1712] text-balance sm:text-4xl dark:text-[#F4EDE2]">
            Seis módulos diseñados para cada etapa del{' '}
            <span className="italic text-[#1E3A8A] dark:text-[#93C5FD]">
              estudio y la predicación
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#3B2F22] dark:text-[#C9B9A6]">
            Navegue mediante{' '}
            <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
              pestañas diferenciadas por color
            </strong>{' '}
            para pasar sin fricción del estudio contextual a la exégesis, la comparación de versiones
            y la hoja final de púlpito.
          </p>
        </div>

        {/* Color-Differentiated Module Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Módulos de Ayudante del Predicador"
          className="mt-8 flex flex-wrap gap-2.5 border-b border-[#D9C498] pb-5 dark:border-[#3A2E24]"
        >
          {MODULE_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-10 cursor-pointer rounded-lg border px-4 py-2 text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] ${
                  isSelected
                    ? tab.activeBgClass
                    : `border-[#D9C498] border-b-[3px] bg-[#FFFDF8] shadow-xs hover:-translate-y-0.5 hover:bg-[#EDF6FC] dark:border-[#3A2E24] dark:bg-[#261D16] dark:hover:bg-[#2E241C] ${tab.accentClass}`
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Module Panel Content */}
        <div className="mt-8">
          {/* 1. DESCUBRIR */}
          {activeTab === 'descubrir' && (
            <div className="space-y-8">
              {/* Highlight: Tool 01 with 5 Visual Modes + Editorial Photo */}
              <div className="card-3d grid grid-cols-1 items-stretch gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#1E3A8A] dark:text-[#E5A95C]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    <span>Módulo Descubrir · Herramienta 01 destacada</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-[#1D1712] sm:text-[1.75rem] dark:text-[#F4EDE2]">
                    Capas y Preguntas:{' '}
                    <span className="italic text-[#9A4D08] dark:text-[#E5A95C]">
                      5 Modos Visuales
                    </span>{' '}
                    para todo público
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                    Transforme cualquier pasaje o tema bíblico en cinco formatos claros y{' '}
                    <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                      exportables (copiar, imprimir o guardar en el cuaderno)
                    </strong>
                    .
                  </p>

                  {/* 5 Modes Interactive Switcher */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {FIVE_VISUAL_MODES.map((mode) => {
                      const active = mode.id === activeVisualMode.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setActiveVisualModeId(mode.id)}
                          className={`min-h-9 cursor-pointer rounded-md border px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                            active
                              ? 'border-[#1E3A8A] border-b-[3px] bg-[#EDF6FC] text-[#1E3A8A] shadow-xs dark:border-[#E5A95C] dark:bg-[#382B21] dark:text-[#F4EDE2]'
                              : 'border-[#D9C498] bg-[#F6ECD5] text-[#4A3B28] hover:text-[#1D1712] dark:border-[#3A2E24] dark:bg-[#1A1410] dark:text-[#C9B9A6]'
                          }`}
                        >
                          {mode.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 border-t border-[#E6D6B5] pt-5 dark:border-[#3A2E24]">
                    <p className="font-serif text-lg font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      {activeVisualMode.label}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#9A4D08] dark:text-[#E5A95C]">
                      {activeVisualMode.subtitle}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm font-medium text-[#1D1712] dark:text-[#D6C7B5]">
                      {activeVisualMode.items.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col justify-between border-t border-[#E6D6B5] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-[#3A2E24]">
                  <div className="overflow-hidden rounded-xl border border-[#D9C498] shadow-md dark:border-[#3A2E24]">
                    {!manuscriptsImgError ? (
                      <img
                        src="/src/assets/images/biblical_manuscripts_scene_1796866307608.jpg"
                        alt="Pergaminos antiguos y manuscritos bíblicos sobre una mesa de cedro iluminada por luz natural"
                        referrerPolicy="no-referrer"
                        onError={() => setManuscriptsImgError(true)}
                        className="aspect-4/3 w-full object-cover"
                      />
                    ) : (
                      <div className="flex aspect-4/3 items-center justify-center bg-[#EDF6FC] p-6 text-center dark:bg-[#2E241C]">
                        <ScrollText className="h-10 w-10 text-[#1E3A8A] dark:text-[#E5A95C]" />
                      </div>
                    )}
                  </div>
                  <div className="mt-5">
                    <p className="font-serif text-lg font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                      Contexto histórico,{' '}
                      <span className="text-[#1E3A8A] dark:text-[#93C5FD]">
                        manuscritos y entorno visual
                      </span>
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Desde los{' '}
                      <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                        Rollos del Mar Muerto (Qumrán)
                      </strong>
                      , Códice Sinaítico, Vaticano y Septuaginta hasta láminas ampliables y Atlas
                      Bíblico interactivo para enseñar con respaldo real.
                    </p>
                  </div>
                </div>
              </div>

              {/* Complete 9 Tools 3D Directory Grid */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {DISCOVER_TOOLS.map((tool) => (
                  <article
                    key={tool.number}
                    className="card-3d card-3d-interactive rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold tracking-wide text-[#9A4D08] tabular-nums dark:text-[#E5A95C]">
                        Herramienta {tool.number}
                      </p>
                      <span className="h-0.5 w-8 bg-[#C2A46D] dark:bg-[#5E4735]" aria-hidden="true" />
                    </div>
                    <h4 className="mt-2.5 font-serif text-xl font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                      {tool.title}
                    </h4>
                    <p className="mt-2 text-sm font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      {tool.summary}
                    </p>
                    <p className="mt-2.5 border-t border-[#E6D6B5] pt-2.5 text-sm leading-relaxed text-[#4A3B28] dark:border-[#3A2E24] dark:text-[#C9B9A6]">
                      {tool.detail}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 2. PASAJES */}
          {activeTab === 'pasajes' && (
            <div className="card-3d grid grid-cols-1 gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Módulo Pasajes · Estudio bíblico y exegético profundo</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#1D1712] sm:text-[1.75rem] dark:text-[#F4EDE2]">
                  Lectura enfocada,{' '}
                  <span className="italic text-[#0F766E] dark:text-[#5EEAD4]">
                    análisis interlineal
                  </span>{' '}
                  y comentario por versículo
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                  Explore los <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">66 libros canónicos</strong> con filtro por Antiguo y Nuevo Testamento y filtro
                  exacto por versículo o rango específico (p. ej. 16, 1-6 o 1,3,5), pudiendo volver
                  al capítulo completo con un solo clic.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E6D6B5] pt-6 sm:grid-cols-2 dark:border-[#3A2E24]">
                  <div>
                    <p className="font-serif text-lg font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      Traducciones y Biblias de estudio
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Cambio instantáneo entre RVR1960, Diario Vivir / NTV, TLA y Texto Original
                      Hebreo/Griego, más gestor para incorporar LBLA, BTX 3ª Ed., RV2004, Scofield,
                      Ryrie Ampliada y Amplificada.
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-lg font-bold text-[#9A4D08] dark:text-[#E5A95C]">
                      Análisis léxico palabra por palabra
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Interlineal claro con término original en hebreo o griego, transliteración
                      sencilla y matiz contextual sin abrumar al lector.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E6D6B5] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-[#3A2E24]">
                <div className="mb-5 overflow-hidden rounded-xl border border-[#D9C498] shadow-md dark:border-[#3A2E24]">
                  {!atlasImgError ? (
                    <img
                      src="/src/assets/images/promo_biblical_atlas_study_1796881256850.jpg"
                      alt="Atlas bíblico histórico abierto junto a un léxico griego del Nuevo Testamento y una Biblia de estudio"
                      referrerPolicy="no-referrer"
                      onError={() => setAtlasImgError(true)}
                      className="aspect-video w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-video items-center justify-center bg-[#EDF6FC] p-6 dark:bg-[#2E241C]">
                      <BookOpen className="h-9 w-9 text-[#0F766E] dark:text-[#5EEAD4]" />
                    </div>
                  )}
                </div>
                <p className="text-xs font-bold tracking-wide text-[#1E3A8A] dark:text-[#E5A95C]">
                  Flujo del pasaje al púlpito
                </p>
                <ul className="mt-4 space-y-3.5 text-sm text-[#3B2F22] dark:text-[#D6C7B5]">
                  <li>
                    <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                      Explicación acotada:
                    </strong>{' '}
                    el análisis se enfoca estrictamente en los versículos filtrados.
                  </li>
                  <li>
                    <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                      Comentario y preguntas:
                    </strong>{' '}
                    Comentario Bíblico integrado más preguntas interactivas sobre el pasaje.
                  </li>
                  <li>
                    <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                      Salto directo:
                    </strong>{' '}
                    botón «Preparar Sermón» para trasladar el texto al editor homilético.
                  </li>
                  <li>
                    <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                      Notas categorizadas:
                    </strong>{' '}
                    guarde apuntes en Exégesis, Promesa, Historia, Aplicación u Homilética.
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* 3. COMPARADOR */}
          {activeTab === 'comparador' && (
            <div className="card-3d grid grid-cols-1 items-stretch gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0369A1] dark:text-[#7DD3FC]">
                  <Columns2 className="h-4 w-4" aria-hidden="true" />
                  <span>Módulo Comparador · Análisis paralelo de versiones</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#1D1712] sm:text-[1.75rem] dark:text-[#F4EDE2]">
                  Cuatro o más traducciones y el{' '}
                  <span className="italic text-[#0369A1] dark:text-[#7DD3FC]">
                    texto original frente a frente
                  </span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                  Observe en columnas paralelas cómo traduce cada versión el mismo versículo o rango
                  seleccionado. El sistema resalta automáticamente las diferencias de énfasis respecto
                  a su traducción base y explica el porqué lingüístico de cada matiz.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E6D6B5] pt-6 sm:grid-cols-3 dark:border-[#3A2E24]">
                  <div>
                    <p className="font-serif text-lg font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      Columnas simultáneas
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Compare RVR1960, NTV, LBLA, TLA y el texto original sin cambiar de pestaña ni
                      perder el hilo del pasaje.
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-lg font-bold text-[#9A4D08] dark:text-[#E5A95C]">
                      Resaltado de matices
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Identifique al instante dónde una traducción opta por literalidad formal y otra
                      por equivalencia dinámica más cotidiana.
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-lg font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      Filtro puntual de versículos
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Aplique el mismo filtro por versículo o rango para comparar exactamente las líneas
                      que va a exponer en el púlpito.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-[#E6D6B5] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-[#3A2E24]">
                <div className="overflow-hidden rounded-xl border border-[#D9C498] shadow-md dark:border-[#3A2E24]">
                  {!parallelImgError ? (
                    <img
                      src="/src/assets/images/promo_parallel_bibles_1796881256699.jpg"
                      alt="Tres Biblias de estudio abiertas en paralelo sobre mesa de madera para comparar pasajes"
                      referrerPolicy="no-referrer"
                      onError={() => setParallelImgError(true)}
                      className="aspect-video w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-video items-center justify-center bg-[#EDF6FC] p-6 dark:bg-[#2E241C]">
                      <Columns2 className="h-9 w-9 text-[#0369A1] dark:text-[#7DD3FC]" />
                    </div>
                  )}
                </div>
                <div className="mt-5">
                  <p className="font-serif text-lg font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                    Fidelidad y claridad{' '}
                    <span className="text-[#0369A1] dark:text-[#7DD3FC]">al comparar versiones</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                    Contraste la cadencia clásica de RVR1960 con la precisión literal de LBLA y la
                    cercanía de NTV o TLA en una sola lectura.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 4. SERMONES Y EBD */}
          {activeTab === 'sermones' && (
            <div className="card-3d grid grid-cols-1 items-stretch gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-sm font-bold text-[#9A4D08] dark:text-[#FBBF24]">
                  <Mic className="h-4 w-4" aria-hidden="true" />
                  <span>Módulo Sermones y EBD · Homilética, Escuela Bíblica y Púlpito</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#1D1712] sm:text-[1.75rem] dark:text-[#F4EDE2]">
                  Del bosquejo estructurado a la{' '}
                  <span className="italic text-[#1E3A8A] dark:text-[#93C5FD]">
                    Hoja de Púlpito
                  </span>{' '}
                  lista para ministrar
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E6D6B5] pt-6 sm:grid-cols-2 dark:border-[#3A2E24]">
                  <div>
                    <p className="font-serif text-lg font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      Creador de Bosquejos a medida
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Defina libro, capítulo y versículo(s) opcionales, el público (congregación
                      general, culto de mujeres, jóvenes, matrimonios, fechas especiales, nuevos
                      creyentes, líderes), duración (15, 30, 45 o 60 min) y estilo (práctico,
                      expositivo, costumbres hebreas o evangelístico).
                    </p>
                  </div>

                  <div>
                    <p className="font-serif text-lg font-bold text-[#9A4D08] dark:text-[#E5A95C]">
                      Modo Púlpito («Hoja de Púlpito»)
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Vista limpia de lectura en atril con tamaño de letra ajustable, cronómetro
                      opcional, introducción, puntos, ilustraciones, aplicaciones, conclusión,
                      oración de cierre e impresión profesional multipágina.
                    </p>
                  </div>

                  <div>
                    <p className="font-serif text-lg font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      Biblioteca y Maestro de EBD
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Sermones listos para predicar (incluyendo ocasiones especiales y culto de
                      mujeres) más desarrollo de clases de Escuela Bíblica organizadas por edades.
                    </p>
                  </div>

                  <div>
                    <p className="font-serif text-lg font-bold text-[#9A4D08] dark:text-[#E5A95C]">
                      Materiales y Planes de Lectura
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Series y guías de varias sesiones para grupos pequeños y devocionales, junto
                      a planes anuales de lectura bíblica con registro de progreso.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-[#E6D6B5] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-[#3A2E24]">
                <div className="overflow-hidden rounded-xl border border-[#D9C498] shadow-md dark:border-[#3A2E24]">
                  {!pulpitImgError ? (
                    <img
                      src="/src/assets/images/pulpit_lectern_notes_1796866307664.jpg"
                      alt="Biblia abierta y hoja impresa de predicación sobre un púlpito de madera iluminado por la luz de la mañana"
                      referrerPolicy="no-referrer"
                      onError={() => setPulpitImgError(true)}
                      className="aspect-4/3 w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-4/3 items-center justify-center bg-[#EDF6FC] p-6 text-center dark:bg-[#2E241C]">
                      <Mic className="h-10 w-10 text-[#B45309] dark:text-[#E5A95C]" />
                    </div>
                  )}
                </div>
                <div className="mt-5">
                  <p className="font-serif text-lg font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                    Pensado para el <span className="text-[#9A4D08] dark:text-[#E5A95C]">atril y el aula</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                    Imprima su Hoja de Púlpito con saltos de página limpios o lea directamente desde
                    una tablet en modo lectura cálida sin distracciones.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 5. KIT MINISTERIAL */}
          {activeTab === 'kit' && (
            <div className="space-y-6">
              <div className="card-3d rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2 text-sm font-bold text-[#4338CA] dark:text-[#A5B4FC]">
                  <FolderHeart className="h-4 w-4" aria-hidden="true" />
                  <span>Módulo Kit Ministerial · 8 recursos prácticos para el líder</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#1D1712] sm:text-[1.75rem] dark:text-[#F4EDE2]">
                  Herramientas concretas para{' '}
                  <span className="italic text-[#4338CA] dark:text-[#A5B4FC]">
                    servir cada semana en la iglesia local
                  </span>
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {KIT_MINISTERIAL_ITEMS.map((item) => (
                  <div
                    key={item.index}
                    className="card-3d card-3d-interactive rounded-2xl p-5"
                  >
                    <p className="text-xs font-bold tracking-wide text-[#4338CA] tabular-nums dark:text-[#A5B4FC]">
                      Recurso {item.index}
                    </p>
                    <h4 className="mt-1.5 font-serif text-lg font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                      {item.title}
                    </h4>
                    <p className="mt-2 border-t border-[#E6D6B5] pt-2 text-sm leading-relaxed text-[#4A3B28] dark:border-[#3A2E24] dark:text-[#C9B9A6]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. CUADERNO PERSONAL */}
          {activeTab === 'cuaderno' && (
            <div className="card-3d grid grid-cols-1 gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-sm font-bold text-[#7C2D12] dark:text-[#FDBA74]">
                  <NotebookPen className="h-4 w-4" aria-hidden="true" />
                  <span>Módulo Cuaderno Personal · Archivo privado de estudio</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-bold text-[#1D1712] sm:text-[1.75rem] dark:text-[#F4EDE2]">
                  Todas sus notas,{' '}
                  <span className="italic text-[#9A4D08] dark:text-[#FDBA74]">
                    estudios temáticos y promesas
                  </span>{' '}
                  ordenadas por categoría
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                  Guarde estudios temáticos generados desde «Descubrir» junto con sus apuntes
                  personales por versículo. Busque por palabra clave, filtre por categoría{' '}
                  <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                    (Exégesis, Promesa, Historia, Aplicación u Homilética)
                  </strong>
                  , genere síntesis temáticas, imprima sus compilaciones o salte con un clic al
                  pasaje bíblico original.
                </p>
              </div>

              <div className="border-t border-[#E6D6B5] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-[#3A2E24]">
                <p className="text-xs font-bold tracking-wide text-[#7C2D12] dark:text-[#FDBA74]">
                  Categorías integradas de estudio
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm font-bold text-[#1E3A8A] dark:text-[#F4EDE2]">
                  <div className="border-b border-[#E6D6B5] pb-2 dark:border-[#3A2E24]">Exégesis</div>
                  <div className="border-b border-[#E6D6B5] pb-2 dark:border-[#3A2E24]">Promesa</div>
                  <div className="border-b border-[#E6D6B5] pb-2 dark:border-[#3A2E24]">Historia</div>
                  <div className="border-b border-[#E6D6B5] pb-2 dark:border-[#3A2E24]">Aplicación</div>
                  <div className="col-span-2 text-[#9A4D08] dark:text-[#E5A95C]">
                    Homilética y Síntesis Temáticas
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
