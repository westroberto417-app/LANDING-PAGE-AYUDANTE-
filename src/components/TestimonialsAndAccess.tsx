import { Coffee, MonitorSmartphone, Printer, ShieldCheck, Users } from 'lucide-react';
import { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/landingData';
import { BethlehemStarIcon, ChristmasBranchCorner } from './ChristmasAccents';

interface TestimonialsAndAccessProps {
  onRequestAccess: () => void;
  onOpenCoffeeModal: () => void;
  isChristmas?: boolean;
}

export function TestimonialsAndAccess({
  onRequestAccess,
  onOpenCoffeeModal,
  isChristmas = false,
}: TestimonialsAndAccessProps) {
  const [groupImgError, setGroupImgError] = useState(false);

  return (
    <>
      {/* Key Benefits & Illustrative Testimonials */}
      <section className="border-b border-[#D9C498] bg-[#F2E5C6] py-16 sm:py-24 dark:border-[#3A2E24] dark:bg-[#1A1410]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
                Diseñado para toda la iglesia local
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1D1712] text-balance sm:text-4xl dark:text-[#F4EDE2]">
                Rigor bíblico para el púlpito,{' '}
                <span className="italic text-[#1E3A8A] dark:text-[#93C5FD]">
                  claridad cercana para cada hogar
                </span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3B2F22] dark:text-[#C9B9A6]">
                Ya sea preparando un{' '}
                <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                  sermón expositivo
                </strong>
                , una lección dominical para niños y jóvenes, una célula en casa o un devocional
                personal, cada herramienta responde en segundos con citas bíblicas verificables.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="card-3d overflow-hidden rounded-2xl">
                {!groupImgError ? (
                  <img
                    src="/src/assets/images/small_group_study_1796866307923.jpg"
                    alt="Grupo pequeño de estudio bíblico dialogando alrededor de una mesa de madera con Biblias abiertas y cuadernos de notas"
                    referrerPolicy="no-referrer"
                    onError={() => setGroupImgError(true)}
                    className="aspect-4/3 w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-4/3 items-center justify-center bg-[#EDF6FC] p-8 dark:bg-[#2E241C]">
                    <Users className="h-10 w-10 text-[#1E3A8A] dark:text-[#E5A95C]" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4 Illustrative Profiles 3D Grid */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TESTIMONIALS_DATA.map((item, idx) => {
              const cardVariants = [
                'card-3d-sky',
                'card-3d-amber',
                'card-3d-emerald',
                'card-3d-terracotta',
              ];
              return (
                <article
                  key={item.name}
                  className={`${cardVariants[idx % cardVariants.length]} card-3d-interactive flex flex-col justify-between rounded-2xl p-6 sm:p-7`}
                >
                  <div>
                    <p className="text-xs font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
                      {item.profileLabel}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                      {item.before}
                    </p>
                    <p className="mt-3 font-serif text-base italic font-medium leading-relaxed text-[#1E3A8A] dark:text-[#F4EDE2]">
                      «{item.outcome}»
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#E6D6B5] pt-4 text-xs text-[#4A3B28] dark:border-[#3A2E24] dark:text-[#C9B9A6]">
                    <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                      {item.name}
                    </strong>
                    <span aria-hidden="true" className="mx-2 text-[#9A4D08] dark:text-[#E5A95C]">
                      ·
                    </span>
                    <span className="font-semibold">{item.role}</span>
                    <span aria-hidden="true" className="mx-2 text-[#9A4D08] dark:text-[#E5A95C]">
                      ·
                    </span>
                    <span>{item.organization}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reading Experience & Multi-Device Convenience */}
      <section
        id="acceso"
        className="border-b border-[#D9C498] bg-[#EBD9B2] py-16 sm:py-24 dark:border-[#3A2E24] dark:bg-[#211A14]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-wide text-[#1E3A8A] dark:text-[#E5A95C]">
              Comodidad de lectura y experiencia de uso
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#1D1712] text-balance sm:text-4xl dark:text-[#F4EDE2]">
              Estudie con serenidad{' '}
              <span className="italic text-[#9A4D08] dark:text-[#E5A95C]">
                en cualquier dispositivo y horario
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#3B2F22] dark:text-[#C9B9A6]">
              Pensada para acompañarle desde el escritorio, la tablet en el púlpito o el teléfono
              celular, cuidando su vista y manteniendo sus apuntes siempre ordenados.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="card-3d-sky card-3d-interactive rounded-2xl p-6 sm:p-8">
              <MonitorSmartphone
                className="h-5 w-5 text-[#1E3A8A] dark:text-[#E5A95C]"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-xl font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                Responsive y <span className="text-[#1E3A8A] dark:text-[#93C5FD]">doble modo</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                Fluida en computadora, tablet y celular. Cambie entre tonos claros cálidos / celeste
                pastel y Modo Lectura Nocturna en marrón cálido para estudiar de noche sin fatiga
                visual.
              </p>
            </div>

            <div className="card-3d-amber card-3d-interactive rounded-2xl p-6 sm:p-8">
              <Printer
                className="h-5 w-5 text-[#9A4D08] dark:text-[#E5A95C]"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-serif text-xl font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                Impresión limpia y{' '}
                <span className="text-[#9A4D08] dark:text-[#E5A95C]">navegación por color</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
                Pestañas diferenciadas por color para moverse al instante entre módulos, además de
                copiado e impresión profesional multipágina para su Hoja de Púlpito, guías de célula
                y Cuaderno Personal.
              </p>
            </div>
          </div>

          {/* Voluntary Collaboration 3D Strip */}
          <div
            className={`relative mt-8 flex flex-col justify-between gap-6 overflow-hidden rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8 ${
              isChristmas ? 'card-3d-christmas-pine' : 'card-3d-sky'
            }`}
          >
            {isChristmas && <ChristmasBranchCorner position="top-right" tone="pine" />}

            <div className="relative z-10 flex items-start gap-4">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border bg-[#FFFDF8] shadow-xs dark:bg-[#1A1410] ${
                  isChristmas
                    ? 'border-[#3F7D52] text-[#8B1E24] dark:border-[#4E7A5B] dark:text-[#FDE68A]'
                    : 'border-[#D9C498] text-[#9A4D08] dark:border-[#3A2E24] dark:text-[#E5A95C]'
                }`}
              >
                {isChristmas ? (
                  <BethlehemStarIcon className="h-5 w-5" />
                ) : (
                  <Coffee className="h-5 w-5" aria-hidden="true" />
                )}
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                  Colaboración voluntaria para sostener el proyecto
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#3B2F22] dark:text-[#C9B9A6]">
                  Quienes utilizan la biblioteca y desean contribuir voluntariamente con su
                  mantenimiento disponen del gesto fraterno{' '}
                  <strong className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                    «Invitá un cafecito»
                  </strong>
                  .
                </p>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#garantia-7-dias"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#C2A46D] border-b-[3px] bg-[#FFFDF8] px-3.5 py-2 text-xs font-bold text-[#9A4D08] shadow-sm whitespace-nowrap shrink-0 transition-all hover:-translate-y-0.5 hover:bg-[#FEF3C7] sm:text-sm dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#FDE68A] dark:hover:bg-[#2E241C]"
              >
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Garantía 7 días</span>
              </a>
              <button
                type="button"
                onClick={onOpenCoffeeModal}
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg border border-[#C2A46D] border-b-[3px] bg-[#FFFDF8] px-4 py-2 text-sm font-bold text-[#1D1712] shadow-sm whitespace-nowrap shrink-0 transition-all hover:-translate-y-0.5 hover:bg-[#F6ECD5] dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#F4EDE2] dark:hover:bg-[#2E241C]"
              >
                <Coffee className="h-4 w-4 text-[#9A4D08] dark:text-[#E5A95C]" aria-hidden="true" />
                <span>Invitá un cafecito</span>
              </button>
              <button
                type="button"
                onClick={onRequestAccess}
                className={`inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-b-[3px] px-4 py-2 text-sm font-bold text-white shadow-md whitespace-nowrap shrink-0 transition-all hover:-translate-y-0.5 ${
                  isChristmas
                    ? 'border-[#580F14] bg-[#8B1E24] hover:bg-[#6E1418] dark:border-[#7C2D12] dark:bg-[#991B1B] dark:hover:bg-[#7F1D1D]'
                    : 'border-[#172554] bg-[#1E3A8A] hover:bg-[#172554] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]'
                }`}
              >
                {isChristmas && <BethlehemStarIcon className="h-3.5 w-3.5 text-[#FDE68A]" />}
                <span>Solicitar acceso autorizado</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
