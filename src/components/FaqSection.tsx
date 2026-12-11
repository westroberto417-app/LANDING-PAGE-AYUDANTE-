import { ArrowRight, BookCheck, Check, ChevronDown, Lock, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { FAQ_DATA } from '../data/landingData';
import {
  BethlehemStarIcon,
  ChristmasBranchCorner,
  ChristmasPineDivider,
} from './ChristmasAccents';

interface FaqSectionProps {
  onRequestAccess: () => void;
  onOpenCoffeeModal: () => void;
  onOpenContactsAdmin: () => void;
  isAdmin: boolean;
  pendingCount: number;
  isChristmas?: boolean;
}

export function FaqSection({
  onRequestAccess,
  onOpenCoffeeModal,
  onOpenContactsAdmin,
  isAdmin,
  pendingCount,
  isChristmas = false,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [christmasImgError, setChristmasImgError] = useState(false);

  return (
    <>
      {/* FAQ Section */}
      <section
        id="preguntas"
        className="border-b border-[#D9C498] bg-[#F2E5C6] py-16 sm:py-24 dark:border-[#3A2E24] dark:bg-[#1A1410]"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
              Preguntas frecuentes
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1D1712] text-balance sm:text-4xl dark:text-[#F4EDE2]">
              Dudas habituales sobre el{' '}
              <span className="italic text-[#1E3A8A] dark:text-[#93C5FD]">
                estudio, la doctrina y el acceso
              </span>
            </h2>
          </div>

          <div className="card-3d mt-10 divide-y divide-[#E6D6B5] overflow-hidden rounded-2xl dark:divide-[#3A2E24]">
            {FAQ_DATA.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F6ECD5] dark:hover:bg-[#2E241C]"
                  >
                    <span className="font-serif text-base font-bold text-[#1D1712] sm:text-lg dark:text-[#F4EDE2]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#9A4D08] transition-transform duration-150 dark:text-[#E5A95C] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Conversion CTA Section & Doctrinal Seal */}
      <section className="border-b border-[#D9C498] bg-[#EBD9B2] py-16 sm:py-20 dark:border-[#3A2E24] dark:bg-[#211A14]">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          {/* Doctrinal Fidelity Seal 3D Plaque */}
          <div className="card-3d rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#D4BC8B] bg-[#F6ECD5] text-[#1E3A8A] shadow-sm dark:border-[#4E3B2C] dark:bg-[#1A1410] dark:text-[#E5A95C]">
                <BookCheck className="h-7 w-7" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
                  Compromiso doctrinal e integridad bíblica
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold text-[#1D1712] sm:text-2xl dark:text-[#F4EDE2]">
                  100% fundamentada en las{' '}
                  <span className="italic text-[#1E3A8A] dark:text-[#93C5FD]">
                    Escrituras canónicas y Biblias de estudio clásicas
                  </span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                  Cada estudio, análisis léxico y bosquejo respeta fielmente las traducciones
                  reconocidas (<strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">RVR1960, NVI, NTV, LBLA, TLA</strong>), los textos originales{' '}
                  <strong className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                    Hebreo Masorético y Griego Koiné
                  </strong>{' '}
                  y notas clásicas de estudio (<strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">Diario Vivir, Scofield, Amplificada y Ryrie</strong>), sin fuentes ajenas a la sana doctrina.
                </p>
              </div>
            </div>
          </div>

          {/* Launch Opportunity 3D Plaque */}
          <div id="oferta-lanzamiento" className="card-3d overflow-hidden rounded-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Offer Narrative & Centered Prominent Pricing */}
              <div
                className={`relative flex min-w-0 flex-col items-center justify-center overflow-hidden p-6 text-center text-white sm:p-8 lg:col-span-7 lg:p-10 ${
                  isChristmas
                    ? 'card-3d-christmas-crimson rounded-none border-0'
                    : 'bg-[#162D6E] dark:bg-[#2C2117]'
                }`}
              >
                {isChristmas && (
                  <>
                    <ChristmasBranchCorner position="top-left" tone="gold" />
                    <ChristmasBranchCorner position="top-right" tone="gold" />
                  </>
                )}

                <p className="relative z-10 inline-flex items-center justify-center gap-1.5 text-xs font-bold tracking-wide text-[#FDE68A] sm:text-sm">
                  {isChristmas && <BethlehemStarIcon className="h-4 w-4" />}
                  <span>
                    {isChristmas
                      ? 'Oportunidad única · Especial de Navidad'
                      : 'Oportunidad única · Especial por lanzamiento'}
                  </span>
                </p>

                <h2 className="relative z-10 mt-2.5 max-w-xl font-serif text-2xl font-bold tracking-tight text-balance sm:mt-3 sm:text-4xl dark:text-[#F4EDE2]">
                  Acceda a toda la Biblioteca{' '}
                  <span className="italic text-[#FDE68A]">sin límite de tiempo</span>
                </h2>

                <div className="relative z-10 my-5 flex w-full flex-col items-center justify-center border-y border-white/25 py-5 sm:my-6 sm:py-6">
                  <span className="font-serif text-5xl font-extrabold tracking-tight text-white tabular-nums drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-7xl">
                    $20.000
                  </span>
                  <span className="mt-2 text-sm font-extrabold tracking-wide text-[#FDE68A] sm:text-base">
                    Pesos Argentinos · Un solo pago
                  </span>
                  <span className="mt-1 text-xs font-bold text-[#CFE8F8] sm:text-sm dark:text-[#D6C7B5]">
                    Sin Límite de tiempo · Acceso por siempre
                  </span>
                </div>

                <p className="relative z-10 max-w-xl text-sm leading-relaxed text-[#EDF6FC] sm:text-base dark:text-[#D6C7B5]">
                  <strong className="font-bold text-white">
                    Por un valor ínfimo y pequeño
                  </strong>
                  , acceda a toda esta súper Biblioteca de sabiduría y conocimiento bíblico:{' '}
                  <strong className="font-bold text-[#FDE68A]">
                    Sin Límite de tiempo, un solo pago, acceso por siempre
                  </strong>{' '}
                  a todos los módulos del programa, sin cuotas mensuales.
                </p>

                {isChristmas && <ChristmasPineDivider className="relative z-10 mt-4" />}

                <p className="relative z-10 mt-3 max-w-xl font-serif text-sm italic leading-relaxed text-[#FDE68A] sm:text-base">
                  «Comience a usarla y de seguro terminará recomendándola a otros. Transformará su
                  manera de presentar la Biblia usando estas herramientas bíblicas de profundidad.»
                </p>

                <div className="relative z-10 mt-6 flex w-full flex-col items-center justify-center gap-3 sm:mt-7">
                  <button
                    type="button"
                    onClick={onRequestAccess}
                    className={`inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-b-[4px] px-5 py-3 text-sm font-bold shadow-lg transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:px-7 sm:text-base ${
                      isChristmas
                        ? 'border-[#D4AF37] bg-[#FFFDF8] text-[#7C1920] hover:bg-[#FEF3C7] dark:border-[#B48332] dark:bg-[#FDE68A] dark:text-[#3A0A0E] dark:hover:bg-[#FCD34D]'
                        : 'border-[#D9C498] bg-[#FFFDF8] text-[#1E3A8A] hover:bg-[#EDF6FC] dark:border-[#7C2D12] dark:bg-[#B45309] dark:text-white dark:hover:bg-[#92400E]'
                    }`}
                  >
                    {isChristmas && <BethlehemStarIcon className="h-4 w-4 shrink-0" />}
                    <span>Solicitar acceso por lanzamiento</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <a
                    href="#garantia-7-dias"
                    className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#FDE68A]/60 bg-white/10 px-4 py-2 text-xs font-bold text-[#FDE68A] transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A] sm:text-sm"
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Garantía de 7 días · Compra 100% segura</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Christmas Study Visual + Everything Included */}
              <div className="flex min-w-0 flex-col justify-between bg-[#FFFDF8] dark:bg-[#261D16] lg:col-span-5">
                {isChristmas && !christmasImgError && (
                  <div className="relative overflow-hidden border-b border-[#E6D6B5] dark:border-[#3A2E24]">
                    <img
                      src="/src/assets/images/christmas_nativity_scroll_1796913550023.jpg"
                      alt="Biblia de estudio abierta junto a velas navideñas, ramas de pino, olivo y estrella dorada de Belén"
                      referrerPolicy="no-referrer"
                      onError={() => setChristmasImgError(true)}
                      className="aspect-4/3 w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-center p-5 sm:p-8">
                  <p className="text-xs font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
                    Qué incluye su acceso por siempre
                  </p>
                  <h3 className="mt-1.5 font-serif text-lg font-bold text-[#1D1712] sm:text-xl dark:text-[#F4EDE2]">
                    Todos los módulos habilitados sin límite de tiempo
                  </h3>

                  <ul className="mt-5 space-y-3 border-t border-[#E6D6B5] pt-5 text-sm font-medium text-[#3B2F22] dark:border-[#3A2E24] dark:text-[#D6C7B5]">
                    <li className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isChristmas
                            ? 'text-[#166534] dark:text-[#86EFAC]'
                            : 'text-[#1E3A8A] dark:text-[#E5A95C]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>Búsqueda inteligente unificada y filtro rápido por versículo o rango</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isChristmas
                            ? 'text-[#166534] dark:text-[#86EFAC]'
                            : 'text-[#1E3A8A] dark:text-[#E5A95C]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>Módulo Descubrir completo: 9 herramientas y 5 modos visuales</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isChristmas
                            ? 'text-[#166534] dark:text-[#86EFAC]'
                            : 'text-[#1E3A8A] dark:text-[#E5A95C]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>Pasajes: 66 libros, léxico original Hebreo/Griego y Biblias clásicas</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isChristmas
                            ? 'text-[#166534] dark:text-[#86EFAC]'
                            : 'text-[#1E3A8A] dark:text-[#E5A95C]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>Comparador paralelo de 4 o más traducciones simultáneas</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isChristmas
                            ? 'text-[#166534] dark:text-[#86EFAC]'
                            : 'text-[#1E3A8A] dark:text-[#E5A95C]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>Sermones, Maestro de EBD, Hoja de Púlpito y Kit Ministerial (8 recursos)</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isChristmas
                            ? 'text-[#166534] dark:text-[#86EFAC]'
                            : 'text-[#1E3A8A] dark:text-[#E5A95C]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>Cuaderno Personal privado, impresión multipágina y modo nocturno</span>
                    </li>
                  </ul>

                  <p className="mt-5 border-t border-[#E6D6B5] pt-4 text-xs font-semibold text-[#5B4628] dark:border-[#3A2E24] dark:text-[#C9B9A6]">
                    Sin Límite de tiempo: un solo pago de{' '}
                    <span className="font-bold text-[#1E3A8A] tabular-nums dark:text-[#E5A95C]">
                      $20.000 ARS
                    </span>
                    , acceso por siempre y Garantía de 7 días 100% protegida.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 7-Day Guarantee 3D Plaque */}
          <div
            id="garantia-7-dias"
            className="card-3d-guarantee relative mx-auto max-w-2xl overflow-hidden rounded-2xl p-6 text-center sm:p-10"
          >
            {isChristmas && (
              <>
                <ChristmasBranchCorner position="top-left" tone="pine" />
                <ChristmasBranchCorner position="top-right" tone="pine" />
              </>
            )}

            {/* Circular 7 DÍAS Seal */}
            <div className="relative z-10 mx-auto flex h-24 w-24 flex-col items-center justify-center rounded-full border-[4px] border-[#B68932] bg-[#0F2147] text-white shadow-lg dark:border-[#D4AF37] dark:bg-[#162D6E]">
              <span className="font-serif text-4xl font-extrabold leading-none tabular-nums">
                7
              </span>
              <span className="mt-0.5 text-[11px] font-extrabold tracking-widest">DÍAS</span>
            </div>

            <h3 className="relative z-10 mt-6 font-serif text-2xl font-extrabold tracking-tight text-[#0F2147] sm:text-3xl dark:text-[#FDE68A]">
              Garantía de 7 días
            </h3>

            <p className="relative z-10 mx-auto mt-3 max-w-lg text-base leading-relaxed text-[#4A3B28] sm:text-lg dark:text-[#D6C7B5]">
              Explora el material con calma. Si en 7 días sientes que no es para ti, te devolvemos
              el 100% de tu dinero, sin preguntas ni complicaciones.
            </p>

            <div className="relative z-10 mt-6 inline-flex items-center justify-center gap-2 text-sm font-bold text-[#0F2147] sm:text-base dark:text-[#F4EDE2]">
              <ShieldCheck
                className="h-5 w-5 shrink-0 text-[#B68932] dark:text-[#E5A95C]"
                aria-hidden="true"
              />
              <span>Tu compra es 100% segura y protegida.</span>
            </div>

            <div className="relative z-10 mt-6 flex justify-center">
              <button
                type="button"
                onClick={onRequestAccess}
                className={`inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-b-[4px] px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 sm:w-auto ${
                  isChristmas
                    ? 'border-[#580F14] bg-[#8B1E24] hover:bg-[#6E1418] dark:border-[#7C2D12] dark:bg-[#991B1B] dark:hover:bg-[#7F1D1D]'
                    : 'border-[#172554] bg-[#1E3A8A] hover:bg-[#172554] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]'
                }`}
              >
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Solicitar acceso con Garantía de 7 días</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Institutional Footer */}
      <footer className="bg-[#F6ECD5] py-10 dark:bg-[#1A1410]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#D9C498] pb-8 md:flex-row md:items-center dark:border-[#3A2E24]">
            <div>
              <p className="font-serif text-lg font-bold text-[#1E3A8A] dark:text-[#F4EDE2]">
                Ayudante del Predicador
              </p>
              <p className="mt-1 text-xs font-medium text-[#4A3B28] dark:text-[#C9B9A6]">
                Biblioteca de estudio bíblico, comparación de traducciones, contexto histórico,
                sabiduría visual y preparación homilética.
              </p>
            </div>

            <nav
              aria-label="Enlaces del pie de página"
              className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#4A3B28] dark:text-[#C9B9A6]"
            >
              <a href="#propuesta" className="hover:text-[#1E3A8A] dark:hover:text-[#F4EDE2]">
                Propuesta
              </a>
              <a href="#modulos" className="hover:text-[#1E3A8A] dark:hover:text-[#F4EDE2]">
                Módulos
              </a>
              <a href="#vistas" className="hover:text-[#1E3A8A] dark:hover:text-[#F4EDE2]">
                Vista previa
              </a>
              <a href="#acceso" className="hover:text-[#1E3A8A] dark:hover:text-[#F4EDE2]">
                Acceso privado
              </a>
              <button
                type="button"
                onClick={onOpenCoffeeModal}
                className="cursor-pointer font-bold text-[#9A4D08] hover:underline dark:text-[#E5A95C]"
              >
                Invitá un cafecito
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={onOpenContactsAdmin}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-bold text-[#1E3A8A] hover:underline dark:text-[#93C5FD]"
                >
                  <span>Administrar solicitudes</span>
                  {pendingCount > 0 ? (
                    <span className="rounded bg-[#B45309] px-1.5 py-0.5 text-[10px] font-extrabold text-white tabular-nums dark:bg-[#E5A95C] dark:text-[#1A1410]">
                      {pendingCount}
                    </span>
                  ) : (
                    <span>(Activo)</span>
                  )}
                </button>
              )}
            </nav>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-2 text-xs font-medium text-[#4A3B28] sm:flex-row sm:items-center dark:text-[#A89984]">
            <p>
              Creado, diseñado y estructurado por West Esteban - Desarrollo y Programación Google AI
              Studio - Año 2026
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <p className="font-bold text-[#1E3A8A] dark:text-[#E5A95C]">
                100% basado en las Escrituras canónicas
              </p>
              {!isAdmin && (
                <button
                  type="button"
                  onClick={onOpenContactsAdmin}
                  title="Acceso exclusivo para que el propietario administre las solicitudes"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#D9C498] bg-[#FFFDF8]/70 px-2.5 py-1 text-xs font-semibold text-[#5B4628] transition-colors hover:bg-[#FFFDF8] hover:text-[#1E3A8A] dark:border-[#3A2E24] dark:bg-[#241C16] dark:text-[#C9B9A6] dark:hover:text-[#FDE68A]"
                >
                  <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Administrar solicitudes (Propietario)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
