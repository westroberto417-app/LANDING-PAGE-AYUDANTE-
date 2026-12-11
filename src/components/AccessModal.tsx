import { CheckCircle2, Coffee, Loader2, ShieldCheck, X } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  ACCESS_REQUEST_ROLES,
  type AccessRequestRole,
  BLUEPRINT_LIMITS,
  db,
  generateRequestId,
  handleFirestoreError,
  isPermissionError,
  OperationType,
} from '../firebase';

interface AccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AccessModal({ isOpen, onClose }: AccessModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [role, setRole] = useState<AccessRequestRole>('Pastor / Predicador');
  const [church, setChurch] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [, setFatalError] = useState<never | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim().slice(0, BLUEPRINT_LIMITS.MAX_NAME_LENGTH);
    const trimmedEmail = email.trim().slice(0, BLUEPRINT_LIMITS.MAX_EMAIL_LENGTH);
    const trimmedWhatsapp = whatsapp.trim().slice(0, BLUEPRINT_LIMITS.MAX_WHATSAPP_LENGTH);
    const trimmedChurch = church.trim().slice(0, BLUEPRINT_LIMITS.MAX_CHURCH_LENGTH);
    const trimmedNotes = notes.trim().slice(0, BLUEPRINT_LIMITS.MAX_NOTES_LENGTH);

    if (trimmedName.length < BLUEPRINT_LIMITS.MIN_NAME_LENGTH) {
      setError('Por favor, escriba su nombre completo.');
      return;
    }
    if (
      trimmedEmail.length < BLUEPRINT_LIMITS.MIN_EMAIL_LENGTH ||
      !BLUEPRINT_LIMITS.EMAIL_REGEX.test(trimmedEmail)
    ) {
      setError('Ingrese un correo electrónico válido (preferiblemente su cuenta de Google).');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    const requestId = generateRequestId();
    const path = `accessRequests/${requestId}`;

    try {
      await setDoc(doc(db, 'accessRequests', requestId), {
        name: trimmedName,
        email: trimmedEmail,
        whatsapp: trimmedWhatsapp,
        role,
        church: trimmedChurch,
        notes: trimmedNotes,
        status: 'pendiente',
        adminNotes: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setSubmitted(true);
    } catch (err) {
      if (isPermissionError(err)) {
        setFatalError(() => handleFirestoreError(err, OperationType.CREATE, path));
      } else {
        console.error('Error al registrar solicitud de acceso:', err);
        setError(
          'No pudimos registrar su solicitud en este momento. Verifique su conexión e intente nuevamente.'
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError(null);
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/55 p-3 backdrop-blur-xs sm:items-center sm:p-4"
    >
      <div className="card-3d relative my-auto max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-2xl p-5 sm:p-8">
        <button
          type="button"
          aria-label="Cerrar ventana"
          onClick={handleResetAndClose}
          className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#4A3B28] hover:bg-[#F6ECD5] sm:top-4 sm:right-4 dark:text-[#C9B9A6] dark:hover:bg-[#2E241C]"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <p className="pr-8 text-xs font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
              Lanzamiento especial · $20.000 ARS · Garantía de 7 días
            </p>
            <h3
              id="access-modal-title"
              className="mt-1 pr-6 font-serif text-xl font-bold text-[#1D1712] sm:text-2xl dark:text-[#F4EDE2]"
            >
              Solicitar acceso{' '}
              <span className="italic text-[#1E3A8A] dark:text-[#93C5FD]">por lanzamiento</span>
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4A3B28] sm:mt-2 sm:text-sm dark:text-[#C9B9A6]">
              Complete sus datos con su correo de Google para coordinar el único pago de lanzamiento
              ($20.000 pesos argentinos): Sin Límite de tiempo, un solo pago, acceso por siempre a
              todos los módulos, con Garantía total de devolución por 7 días.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
              <div>
                <label
                  htmlFor="req-name"
                  className="block text-xs font-bold text-[#1D1712] dark:text-[#F4EDE2]"
                >
                  Nombre y apellido
                </label>
                <input
                  id="req-name"
                  type="text"
                  maxLength={BLUEPRINT_LIMITS.MAX_NAME_LENGTH}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Pastor Daniel Gómez"
                  className="mt-1 w-full rounded-lg border border-[#D9C498] bg-[#F6ECD5] px-3 py-2 text-sm text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none sm:mt-1.5 sm:px-3.5 sm:py-2.5 dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#F4EDE2] dark:focus:border-[#E5A95C]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label
                    htmlFor="req-email"
                    className="block text-xs font-bold text-[#1D1712] dark:text-[#F4EDE2]"
                  >
                    Correo de Google (acceso)
                  </label>
                  <input
                    id="req-email"
                    type="email"
                    maxLength={BLUEPRINT_LIMITS.MAX_EMAIL_LENGTH}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@gmail.com"
                    className="mt-1 w-full rounded-lg border border-[#D9C498] bg-[#F6ECD5] px-3 py-2 text-sm text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none sm:mt-1.5 sm:px-3.5 sm:py-2.5 dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#F4EDE2] dark:focus:border-[#E5A95C]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="req-whatsapp"
                    className="block text-xs font-bold text-[#1D1712] dark:text-[#F4EDE2]"
                  >
                    WhatsApp (opcional)
                  </label>
                  <input
                    id="req-whatsapp"
                    type="tel"
                    maxLength={BLUEPRINT_LIMITS.MAX_WHATSAPP_LENGTH}
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+54 9 11 ..."
                    className="mt-1 w-full rounded-lg border border-[#D9C498] bg-[#F6ECD5] px-3 py-2 text-sm text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none sm:mt-1.5 sm:px-3.5 sm:py-2.5 dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#F4EDE2] dark:focus:border-[#E5A95C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label
                    htmlFor="req-role"
                    className="block text-xs font-bold text-[#1D1712] dark:text-[#F4EDE2]"
                  >
                    Servicio o perfil
                  </label>
                  <select
                    id="req-role"
                    value={role}
                    onChange={(e) => setRole(e.target.value as AccessRequestRole)}
                    className="mt-1 w-full rounded-lg border border-[#D9C498] bg-[#F6ECD5] px-3 py-2 text-sm text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none sm:mt-1.5 sm:py-2.5 dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#F4EDE2]"
                  >
                    {ACCESS_REQUEST_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="req-church"
                    className="block text-xs font-bold text-[#1D1712] dark:text-[#F4EDE2]"
                  >
                    Congregación (opcional)
                  </label>
                  <input
                    id="req-church"
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.MAX_CHURCH_LENGTH}
                    value={church}
                    onChange={(e) => setChurch(e.target.value)}
                    placeholder="Nombre de su iglesia"
                    className="mt-1 w-full rounded-lg border border-[#D9C498] bg-[#F6ECD5] px-3 py-2 text-sm text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none sm:mt-1.5 sm:px-3.5 sm:py-2.5 dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#F4EDE2]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="req-notes"
                  className="block text-xs font-bold text-[#1D1712] dark:text-[#F4EDE2]"
                >
                  Comentario breve (opcional)
                </label>
                <textarea
                  id="req-notes"
                  rows={2}
                  maxLength={BLUEPRINT_LIMITS.MAX_NOTES_LENGTH}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Cuéntenos brevemente cómo planea utilizar la biblioteca..."
                  className="mt-1 w-full rounded-lg border border-[#D9C498] bg-[#F6ECD5] px-3 py-1.5 text-sm text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none sm:mt-1.5 sm:px-3.5 sm:py-2 dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#F4EDE2]"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                  {error}
                </p>
              )}

              <p className="flex items-center gap-2 text-xs font-semibold text-[#1E3A8A] dark:text-[#E5A95C]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#B68932]" aria-hidden="true" />
                <span>Tu compra es 100% segura y protegida · Garantía de 7 días sin preguntas.</span>
              </p>

              <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleResetAndClose}
                  className="min-h-10 w-full cursor-pointer rounded-lg border border-[#D9C498] bg-[#F6ECD5] px-4 py-2 text-sm font-bold text-[#4A3B28] hover:bg-[#EBD9B2] disabled:opacity-50 sm:w-auto dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#C9B9A6]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#172554] border-b-[3px] bg-[#1E3A8A] px-5 py-2 text-sm font-bold text-white shadow-md hover:bg-[#172554] disabled:cursor-wait disabled:opacity-75 sm:w-auto dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  <span>{isSubmitting ? 'Enviando solicitud...' : 'Enviar solicitud'}</span>
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#0F766E] dark:text-[#5EEAD4]" />
            <h3 className="mt-4 font-serif text-2xl font-bold text-[#1D1712] dark:text-[#F4EDE2]">
              Solicitud registrada
            </h3>
            <p className="mt-2 break-words text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
              Gracias, <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">{name}</strong>.
              Su solicitud para el correo{' '}
              <strong className="font-bold text-[#1E3A8A] dark:text-[#E5A95C]">{email}</strong>{' '}
              ({role}) quedó guardada para revisión del administrador. Pronto nos pondremos en
              contacto para coordinar y habilitar su acceso.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 min-h-10 w-full cursor-pointer rounded-lg border border-[#172554] border-b-[3px] bg-[#1E3A8A] px-6 py-2 text-sm font-bold text-white shadow-md hover:bg-[#172554] sm:w-auto dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
            >
              Volver a la página
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

interface CoffeeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CoffeeModal({ isOpen, onClose }: CoffeeModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="coffee-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/55 p-3 backdrop-blur-xs sm:p-4"
    >
      <div className="card-3d relative my-auto max-h-[88dvh] w-full max-w-md overflow-y-auto rounded-2xl p-5 sm:p-8">
        <button
          type="button"
          aria-label="Cerrar ventana"
          onClick={onClose}
          className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#4A3B28] hover:bg-[#F6ECD5] dark:text-[#C9B9A6] dark:hover:bg-[#2E241C]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D9C498] bg-[#F6ECD5] text-[#9A4D08] dark:border-[#3A2E24] dark:bg-[#1A1410] dark:text-[#E5A95C]">
          <Coffee className="h-5 w-5" aria-hidden="true" />
        </div>

        <h3
          id="coffee-modal-title"
          className="mt-4 font-serif text-2xl font-bold text-[#1D1712] dark:text-[#F4EDE2]"
        >
          Invitá un cafecito
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
          Ayudante del Predicador no cobra suscripciones obligatorias. Dentro de la aplicación
          habilitada encontrará el enlace directo de colaboración voluntaria para ayudar a cubrir el
          alojamiento, las mejoras continuas y el desarrollo de nuevos recursos bíblicos.
        </p>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-10 cursor-pointer rounded-lg border border-[#172554] border-b-[3px] bg-[#1E3A8A] px-5 py-2 text-sm font-bold text-white shadow-md hover:bg-[#172554] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
