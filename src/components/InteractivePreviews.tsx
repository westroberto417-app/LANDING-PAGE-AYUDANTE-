import {
  BookCopy,
  Check,
  Columns2,
  Copy,
  Layers,
  Mic,
  Minus,
  Pause,
  Play,
  Plus,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { COMPARATOR_VERSIONS_DEMO, WISDOM_LAYERS_DEMO } from '../data/landingData';

type PreviewMode = 'capas' | 'comparador' | 'pulpito';

export function InteractivePreviews() {
  const [previewMode, setPreviewMode] = useState<PreviewMode>('capas');

  // 7 Capas state
  const [selectedLayerIdx, setSelectedLayerIdx] = useState(0);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Comparador state
  const [baseVersionCode, setBaseVersionCode] = useState<string>('RVR1960');

  // Modo Pulpito state
  const [pulpitFontSize, setPulpitFontSize] = useState<number>(17);
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const triggerNotice = (msg: string) => {
    setActionNotice(msg);
    window.setTimeout(() => {
      setActionNotice((current) => (current === msg ? null : current));
    }, 2600);
  };

  const handleCopyWisdom = async () => {
    const layer = WISDOM_LAYERS_DEMO[selectedLayerIdx];
    const text = `Filipenses 4:6-7 — ${layer.layerNumber}: ${layer.title}\n${layer.content}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
      triggerNotice('Capa copiada al portapapeles.');
    } catch {
      triggerNotice('Texto preparado para copiar.');
    }
  };

  const activeLayer = WISDOM_LAYERS_DEMO[selectedLayerIdx];

  return (
    <section
      id="vistas"
      className="border-b border-[#D9C498] bg-[#EBD9B2] py-16 sm:py-24 dark:border-[#3A2E24] dark:bg-[#211A14]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
              Vista previa interactiva
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1D1712] text-balance sm:text-4xl dark:text-[#F4EDE2]">
              Explore por dentro cómo trabaja{' '}
              <span className="italic text-[#1E3A8A] dark:text-[#93C5FD]">cada pantalla</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3B2F22] dark:text-[#C9B9A6]">
              Pruebe las tres herramientas más consultadas por predicadores y maestros: las{' '}
              <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                7 Capas de Sabiduría
              </strong>
              , el Comparador Paralelo y la Hoja de Púlpito con cronómetro real.
            </p>
          </div>

          {/* Switcher between 3 mockups */}
          <div
            role="tablist"
            aria-label="Vistas previas interactivas"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#C2A46D] bg-[#FFFDF8] p-1.5 shadow-md dark:border-[#3A2E24] dark:bg-[#1A1410]"
          >
            <button
              role="tab"
              type="button"
              aria-selected={previewMode === 'capas'}
              onClick={() => setPreviewMode('capas')}
              className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                previewMode === 'capas'
                  ? 'bg-[#1E3A8A] text-white shadow-xs dark:bg-[#B45309]'
                  : 'text-[#3B2F22] hover:bg-[#F6ECD5] dark:text-[#C9B9A6] dark:hover:bg-[#2A2018]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              7 Capas de Sabiduría
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={previewMode === 'comparador'}
              onClick={() => setPreviewMode('comparador')}
              className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                previewMode === 'comparador'
                  ? 'bg-[#1E3A8A] text-white shadow-xs dark:bg-[#B45309]'
                  : 'text-[#3B2F22] hover:bg-[#F6ECD5] dark:text-[#C9B9A6] dark:hover:bg-[#2A2018]'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
              Comparador Paralelo
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={previewMode === 'pulpito'}
              onClick={() => setPreviewMode('pulpito')}
              className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                previewMode === 'pulpito'
                  ? 'bg-[#1E3A8A] text-white shadow-xs dark:bg-[#B45309]'
                  : 'text-[#3B2F22] hover:bg-[#F6ECD5] dark:text-[#C9B9A6] dark:hover:bg-[#2A2018]'
              }`}
            >
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
              Modo Púlpito
            </button>
          </div>
        </div>

        {/* Interactive 3D Mockup Frame */}
        <div className="card-3d mt-8 overflow-hidden rounded-2xl">
          {/* Mockup Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9C498] bg-[#EDF6FC] px-6 py-4 dark:border-[#3A2E24] dark:bg-[#2D2219]">
            <div className="text-xs font-bold tracking-wide text-[#1E3A8A] dark:text-[#E5A95C]">
              {previewMode === 'capas' && 'Descubrir · Filipenses 4:6-7 · 7 Capas de Sabiduría'}
              {previewMode === 'comparador' && 'Comparador · Romanos 12:2 · 4 Versiones + Texto Original'}
              {previewMode === 'pulpito' && 'Sermones · Hoja de Púlpito · Salmos 23:1-3'}
            </div>

            {actionNotice && (
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] dark:text-[#5EEAD4]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{actionNotice}</span>
              </div>
            )}
          </div>

          {/* 1. MOCKUP: 7 CAPAS DE SABIDURIA */}
          {previewMode === 'capas' && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="border-b border-[#E6D6B5] bg-[#F6ECD5] p-4 lg:col-span-4 lg:border-r lg:border-b-0 dark:border-[#3A2E24] dark:bg-[#1E1712]">
                <p className="px-2 pb-3 text-xs font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
                  Seleccione una capa de estudio
                </p>
                <div className="space-y-1.5">
                  {WISDOM_LAYERS_DEMO.map((layer, index) => {
                    const active = index === selectedLayerIdx;
                    return (
                      <button
                        key={layer.layerNumber}
                        type="button"
                        onClick={() => setSelectedLayerIdx(index)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-left text-sm transition-all ${
                          active
                            ? 'border border-[#B7D8EE] border-b-[3px] bg-[#EDF6FC] font-bold text-[#1E3A8A] shadow-sm dark:border-[#594433] dark:bg-[#382B21] dark:text-[#F4EDE2]'
                            : 'font-medium text-[#3B2F22] hover:bg-[#FFFDF8] dark:text-[#C9B9A6] dark:hover:bg-[#2A2018]'
                        }`}
                      >
                        <span className="truncate">{layer.title}</span>
                        <span className="text-xs font-bold text-[#9A4D08] tabular-nums shrink-0 dark:text-[#E5A95C]">
                          {layer.layerNumber}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-6 sm:p-8 lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#9A4D08] tabular-nums dark:text-[#E5A95C]">
                      {activeLayer.layerNumber} · Filipenses 4:6-7
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#1E3A8A] dark:text-[#F4EDE2]">
                      {activeLayer.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyWisdom}
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#D9C498] border-b-2 bg-[#F6ECD5] px-3 py-1.5 text-xs font-bold text-[#1D1712] hover:bg-[#EDF6FC] dark:border-[#3A2E24] dark:bg-[#1A1410] dark:text-[#F4EDE2]"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copiar
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerNotice('Vista lista para imprimir en formato limpio.')}
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#D9C498] border-b-2 bg-[#F6ECD5] px-3 py-1.5 text-xs font-bold text-[#1D1712] hover:bg-[#EDF6FC] dark:border-[#3A2E24] dark:bg-[#1A1410] dark:text-[#F4EDE2]"
                    >
                      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                      Imprimir
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerNotice('Guardado en Cuaderno Personal (Exégesis).')}
                      className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#172554] border-b-2 bg-[#1E3A8A] px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:bg-[#172554] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
                    >
                      <BookCopy className="h-3.5 w-3.5" aria-hidden="true" />
                      Guardar en cuaderno
                    </button>
                  </div>
                </div>

                <p className="mt-5 font-serif text-lg leading-relaxed text-[#1D1712] dark:text-[#F4EDE2]">
                  {activeLayer.content}
                </p>

                <div className="mt-6 border-t border-[#E6D6B5] pt-4 text-xs leading-relaxed text-[#4A3B28] dark:border-[#3A2E24] dark:text-[#C9B9A6]">
                  <strong className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                    Texto bíblico de referencia (RVR1960):{' '}
                  </strong>
                  «Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios
                  en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo
                  entendimiento, guardará vuestros corazones y vuestros pensamientos en Cristo Jesús.»
                </div>
              </div>
            </div>
          )}

          {/* 2. MOCKUP: COMPARADOR PARALELO */}
          {previewMode === 'comparador' && (
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6D6B5] pb-5 dark:border-[#3A2E24]">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                    Romanos 12:2 en{' '}
                    <span className="italic text-[#1E3A8A] dark:text-[#93C5FD]">
                      4 traducciones paralelas
                    </span>
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#4A3B28] dark:text-[#C9B9A6]">
                    Elija una versión base para resaltar diferencias de énfasis y vocabulario.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#9A4D08] dark:text-[#E5A95C]">
                    Versión base:
                  </span>
                  {COMPARATOR_VERSIONS_DEMO.map((ver) => (
                    <button
                      key={ver.code}
                      type="button"
                      onClick={() => setBaseVersionCode(ver.code)}
                      className={`min-h-8 cursor-pointer rounded-md border px-2.5 py-1 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                        baseVersionCode === ver.code
                          ? 'border-[#172554] border-b-2 bg-[#1E3A8A] text-white shadow-xs dark:border-[#7C2D12] dark:bg-[#B45309]'
                          : 'border-[#D9C498] bg-[#F6ECD5] text-[#3B2F22] hover:bg-[#EDF6FC] dark:border-[#3A2E24] dark:bg-[#1A1410] dark:text-[#D6C7B5]'
                      }`}
                    >
                      {ver.code}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                {COMPARATOR_VERSIONS_DEMO.map((ver) => {
                  const isBase = ver.code === baseVersionCode;
                  return (
                    <div
                      key={ver.code}
                      className={`flex flex-col justify-between p-4 transition-colors ${
                        isBase
                          ? 'rounded-xl border border-[#B7D8EE] border-b-[3px] bg-[#EDF6FC] shadow-sm dark:border-[#E5A95C] dark:bg-[#2D2219]'
                          : 'border-t border-[#E6D6B5] pt-4 md:border-t-0 md:border-l md:pl-4 dark:border-[#3A2E24]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                            {ver.code}
                          </p>
                          {isBase && (
                            <span className="text-[11px] font-bold text-[#9A4D08] dark:text-[#E5A95C]">
                              Base activa
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-semibold text-[#5B4628] dark:text-[#C9B9A6]">
                          {ver.name}
                        </p>
                        <p className="mt-3 font-serif text-sm leading-relaxed text-[#1D1712] dark:text-[#F4EDE2]">
                          «{ver.text}»
                        </p>
                      </div>

                      <p className="mt-4 border-t border-[#D9C498] pt-3 text-xs leading-relaxed text-[#4A3B28] dark:border-[#3A2E24] dark:text-[#C9B9A6]">
                        {ver.emphasisNote}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-[#E6D6B5] pt-4 text-xs leading-relaxed text-[#3B2F22] dark:border-[#3A2E24] dark:text-[#D6C7B5]">
                <strong className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                  Texto original Griego Koiné · Matiz clave:{' '}
                </strong>
                «Metamorphóō» (μεταμορφόω, «transformaos») está en modo imperativo presente pasivo:
                una transformación continua obrada por el Espíritu mediante la renovación («anakainōsis»)
                de la mente, opuesta a amoldarse («sysjematízō») a la forma pasajera de este siglo.
              </div>
            </div>
          )}

          {/* 3. MOCKUP: MODO PULPITO */}
          {previewMode === 'pulpito' && (
            <div className="p-6 sm:p-8">
              {/* Pulpit Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6D6B5] pb-4 dark:border-[#3A2E24]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold text-[#5B4628] dark:text-[#C9B9A6]">
                    Tamaño de letra en atril:
                  </span>
                  <div className="inline-flex items-center gap-1 rounded-md border border-[#D9C498] bg-[#F6ECD5] p-1 dark:border-[#3A2E24] dark:bg-[#1A1410]">
                    <button
                      type="button"
                      aria-label="Reducir tamaño de letra"
                      onClick={() => setPulpitFontSize((s) => Math.max(14, s - 2))}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#1D1712] hover:bg-[#FFFDF8] dark:text-[#F4EDE2] dark:hover:bg-[#2E241C]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-2 text-xs font-bold text-[#1E3A8A] tabular-nums dark:text-[#F4EDE2]">
                      {pulpitFontSize}px
                    </span>
                    <button
                      type="button"
                      aria-label="Aumentar tamaño de letra"
                      onClick={() => setPulpitFontSize((s) => Math.min(24, s + 2))}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#1D1712] hover:bg-[#FFFDF8] dark:text-[#F4EDE2] dark:hover:bg-[#2E241C]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Live Preaching Timer */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="rounded-md border border-[#D9C498] bg-[#F6ECD5] px-3 py-1.5 text-sm font-bold text-[#1E3A8A] tabular-nums dark:border-[#3A2E24] dark:bg-[#1A1410] dark:text-[#E5A95C]">
                    {formatTime(elapsedSeconds)} / 30:00
                  </div>
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#172554] border-b-2 bg-[#1E3A8A] px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#172554] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        Pausar
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        Iniciar cronómetro
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Reiniciar cronómetro"
                    onClick={() => {
                      setTimerRunning(false);
                      setElapsedSeconds(0);
                    }}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-md border border-[#D9C498] bg-[#F6ECD5] px-2.5 py-1.5 text-xs font-bold text-[#4A3B28] hover:bg-[#EDF6FC] dark:border-[#3A2E24] dark:bg-[#1A1410] dark:text-[#C9B9A6]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerNotice('Hoja de Púlpito lista para impresión multipágina.')}
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[#D9C498] bg-[#F6ECD5] px-3 py-1.5 text-xs font-bold text-[#1D1712] hover:bg-[#EDF6FC] dark:border-[#3A2E24] dark:bg-[#1A1410] dark:text-[#F4EDE2]"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    Imprimir hoja
                  </button>
                </div>
              </div>

              {/* Clean Podium Reading Sheet */}
              <div
                className="mx-auto mt-6 max-w-3xl"
                style={{ fontSize: `${pulpitFontSize}px`, lineHeight: 1.65 }}
              >
                <p className="text-xs font-bold text-[#9A4D08] dark:text-[#E5A95C]">
                  Congregación general · Estilo Expositivo · 30 minutos
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                  El cuidado fiel del Pastor en tiempos de escasez (Salmos 23:1-3)
                </h3>

                <div className="mt-5 space-y-4 text-[#1D1712] dark:text-[#F4EDE2]">
                  <div>
                    <p className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      Introducción
                    </p>
                    <p>
                      David no escribe este salmo desde la comodidad teórica, sino desde la
                      experiencia de quien conoció el desierto y el cuidado constante de Dios.
                    </p>
                  </div>

                  <div>
                    <p className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      I. Relación personal antes que provisión («Jehová es mi pastor»)
                    </p>
                    <p>
                      La suficiencia del creyente no nace de lo que acumula, sino de a quién
                      pertenece. El verbo hebreo «roí» subraya una presencia activa y cercana.
                    </p>
                  </div>

                  <div>
                    <p className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      II. Descanso y restauración del alma («Confortará mi alma»)
                    </p>
                    <p>
                      Ilustración: Así como el pastor de Judea guía al rebaño antes del calor del
                      mediodía hacia aguas quietas, Cristo devuelve el aliento al corazón fatigado.
                    </p>
                  </div>

                  <div className="border-t border-[#E6D6B5] pt-4 dark:border-[#3A2E24]">
                    <p className="font-bold text-[#9A4D08] dark:text-[#E5A95C]">
                      Aplicación y Oración de Cierre
                    </p>
                    <p className="font-serif italic">
                      Señor, enséñanos a descansar bajo tu dirección hoy y a caminar por tus sendas
                      de justicia para gloria de tu nombre. Amén.
                    </p>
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
