import { BookMarked, Check, Compass, Search, X } from 'lucide-react';
import { useState } from 'react';
import { SEARCH_DEMO_SAMPLES } from '../data/landingData';

export function BeforeAfterSection() {
  const [activeSampleId, setActiveSampleId] = useState<string>(SEARCH_DEMO_SAMPLES[0].id);
  const activeSample =
    SEARCH_DEMO_SAMPLES.find((item) => item.id === activeSampleId) ?? SEARCH_DEMO_SAMPLES[0];

  const beforeItems = [
    'Abrir múltiples sitios, concordancias impresas y PDFs desconectados para revisar un solo versículo.',
    'Perder tiempo cargando capítulos completos cuando solo necesita analizar un versículo puntual o un rango breve.',
    'Anotaciones sueltas en cuadernos o teléfonos que resultan difíciles de encontrar el domingo antes de predicar.',
    'Términos hebreos, griegos o costumbres antiguas explicados con tecnicismos difíciles de transmitir a la iglesia.',
  ];

  const afterItems = [
    'Buscador global unificado por tema, palabra, personaje o pregunta de vida con citas bíblicas verificables al pie.',
    'Filtro exacto por Libro, Capítulo y Versículo(s) opcionales («16», «1-6» o «1,3,5») para ir directo al texto necesario.',
    'Cuaderno Personal organizado por categorías (Exégesis, Promesa, Historia, Aplicación y Homilética) con salto al pasaje.',
    '7 Capas de Sabiduría, Comparador Paralelo y Hoja de Púlpito listos para explicar la Palabra con fidelidad y sencillez.',
  ];

  return (
    <section
      id="propuesta"
      className="border-b border-[#D9C498] bg-[#EBD9B2] py-16 sm:py-24 dark:border-[#3A2E24] dark:bg-[#211A14]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Problem / Solution Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
            Propósito ministerial y ahorro de tiempo
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1D1712] text-balance sm:text-4xl dark:text-[#F4EDE2]">
            Menos horas en fuentes dispersas,{' '}
            <span className="italic text-[#1E3A8A] dark:text-[#93C5FD]">
              más tiempo en oración y exposición fiel
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#3B2F22] dark:text-[#C9B9A6]">
            Preparar un sermón, una clase de Escuela Bíblica o una reunión de célula exige{' '}
            <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
              rigor con el texto sagrado
            </strong>{' '}
            y cercanía con las personas. Ayudante del Predicador ordena la investigación bíblica en
            un flujo sereno, verificable y pensado para el ministerio real.
          </p>
        </div>

        {/* Before vs After 3D Comparison Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
          <div className="card-3d-terracotta card-3d-interactive rounded-2xl p-6 sm:p-8">
            <div className="text-center">
              <p className="text-xs font-bold tracking-wide text-[#9C4221] dark:text-[#A89984]">
                Método tradicional fragmentado
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                Antes: preparación{' '}
                <span className="italic text-[#9C4221] dark:text-[#C9B9A6]">dispersa y lenta</span>
              </h3>
            </div>
            <ul className="mt-6 space-y-4 border-t border-[#E6C7B5] pt-5 dark:border-[#3A2E24]">
              {beforeItems.map((text) => (
                <li
                  key={text}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]"
                >
                  <X
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C] dark:text-[#8C7A68]"
                    aria-hidden="true"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-3d-sky card-3d-interactive rounded-2xl p-6 sm:p-8">
            <div className="text-center">
              <p className="text-xs font-bold tracking-wide text-[#1E3A8A] dark:text-[#E5A95C]">
                Flujo integrado en un mismo lugar
              </p>
              <h3 className="mt-2 font-serif text-2xl font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                Con{' '}
                <span className="text-[#1E3A8A] dark:text-[#93C5FD]">Ayudante del Predicador</span>
              </h3>
            </div>
            <ul className="mt-6 space-y-4 border-t border-[#B7D8EE] pt-5 dark:border-[#4A392B]">
              {afterItems.map((text) => (
                <li
                  key={text}
                  className="flex items-start gap-3 text-sm font-medium leading-relaxed text-[#14213D] dark:text-[#F4EDE2]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A] dark:text-[#E5A95C]"
                    aria-hidden="true"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3-Step Theological Study Workflow */}
        <div className="mt-14">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold tracking-wide text-[#1E3A8A] dark:text-[#E5A95C]">
              Metodología ordenada de estudio
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#1D1712] sm:text-3xl dark:text-[#F4EDE2]">
              De la lectura inicial al púlpito en{' '}
              <span className="italic text-[#9A4D08] dark:text-[#E5A95C]">tres pasos claros</span>
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="card-3d-amber card-3d-interactive rounded-2xl p-6 text-center">
              <p className="font-serif text-2xl font-bold text-[#9A4D08] tabular-nums dark:text-[#E5A95C]">
                01.
              </p>
              <h4 className="mt-2 font-serif text-lg font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                Ubique el pasaje exacto
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                Filtre por libro, capítulo y versículo puntual o rango (como{' '}
                <strong className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">1-6</strong> o{' '}
                <strong className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">1,3,5</strong>) o
                consulte el buscador global por tema y pregunta de vida.
              </p>
            </div>

            <div className="card-3d-sky card-3d-interactive rounded-2xl p-6 text-center">
              <p className="font-serif text-2xl font-bold text-[#1E3A8A] tabular-nums dark:text-[#93C5FD]">
                02.
              </p>
              <h4 className="mt-2 font-serif text-lg font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                Profundice con sabiduría visual
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                Recorra las{' '}
                <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                  7 Capas de Sabiduría
                </strong>
                , compare cuatro o más traducciones en paralelo y revise el léxico hebreo o griego
                con claridad pastoral.
              </p>
            </div>

            <div className="card-3d-emerald card-3d-interactive rounded-2xl p-6 text-center">
              <p className="font-serif text-2xl font-bold text-[#0F766E] tabular-nums dark:text-[#E5A95C]">
                03.
              </p>
              <h4 className="mt-2 font-serif text-lg font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                Enseñe con Hoja de Púlpito
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                Estructure el bosquejo según su público y duración, guarde sus notas en el
                Cuaderno Personal y predique con lectura limpia o impresión multipágina.
              </p>
            </div>
          </div>
        </div>

        {/* Section A: Inicio & Busqueda Inteligente Unificada */}
        <div className="card-3d mt-14 rounded-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A8A] dark:text-[#E5A95C]">
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Inicio y Búsqueda Inteligente Unificada</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-bold text-[#1D1712] text-balance sm:text-[1.65rem] dark:text-[#F4EDE2]">
                Encuentre un pasaje puntual o una{' '}
                <span className="italic text-[#9A4D08] dark:text-[#E5A95C]">
                  respuesta bíblica en segundos
                </span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                Desde la pantalla inicial accede al{' '}
                <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                  buscador global
                </strong>{' '}
                por tema, palabra, personaje o pregunta de vida, al buscador rápido por Libro,
                Capítulo y Versículo(s) opcionales y a la Verdad profunda del día.
              </p>

              <div className="mt-6 space-y-4 border-t border-[#E6D6B5] pt-5 dark:border-[#3A2E24]">
                <div className="flex items-start gap-3">
                  <Compass
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9A4D08] dark:text-[#E5A95C]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      Filtro por versículo puntual, rango o selección
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Escriba <span className="font-bold tabular-nums">16</span>,{' '}
                      <span className="font-bold tabular-nums">1-6</span> o{' '}
                      <span className="font-bold tabular-nums">1,3,5</span> para estudiar solo el
                      tramo requerido sin cargar capítulos enteros.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <BookMarked
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9A4D08] dark:text-[#E5A95C]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                      Verdad profunda del día y accesos por color
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      Cada mañana recibe una meditación breve anclada en la Escritura junto a
                      pestañas diferenciadas por color para saltar directo a cada módulo.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Search Demo Surface (clean hairline divider, no double-card nesting) */}
            <div className="border-t border-[#E6D6B5] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-[#3A2E24]">
              <p className="text-xs font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
                Pruebe ejemplos reales del buscador unificado:
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {SEARCH_DEMO_SAMPLES.map((sample) => {
                  const isSelected = sample.id === activeSample.id;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => setActiveSampleId(sample.id)}
                      className={`min-h-9 cursor-pointer rounded-md border px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-150 ${
                        isSelected
                          ? 'border-[#172554] border-b-[3px] bg-[#1E3A8A] text-white shadow-sm dark:border-[#7C2D12] dark:bg-[#B45309]'
                          : 'border-[#D9C498] bg-[#F6ECD5] text-[#1D1712] hover:bg-[#EDF6FC] dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#D6C7B5] dark:hover:bg-[#2E241C]'
                      }`}
                    >
                      {sample.queryLabel}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-[#E6D6B5] pt-5 dark:border-[#3A2E24]">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A3B28] dark:text-[#C9B9A6]">
                  <span className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                    {activeSample.type}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#9A4D08] dark:text-[#E5A95C]">
                    {activeSample.passageRef}
                  </span>
                </div>

                <p className="mt-3 font-serif text-lg leading-relaxed text-[#1D1712] dark:text-[#F4EDE2]">
                  {activeSample.summary}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#3B2F22] dark:text-[#D6C7B5]">
                  <strong className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                    Matiz bíblico:{' '}
                  </strong>
                  {activeSample.keyInsight}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E6D6B5] pt-3 text-xs text-[#4A3B28] dark:border-[#3A2E24] dark:text-[#C9B9A6]">
                  <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                    Citas verificables:
                  </strong>
                  {activeSample.citations.map((cite, idx) => (
                    <span key={cite} className="font-semibold text-[#1E3A8A] dark:text-[#E5A95C]">
                      {cite}
                      {idx < activeSample.citations.length - 1 && (
                        <span aria-hidden="true" className="ml-2 text-[#9A4D08] dark:text-[#C9B9A6]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
