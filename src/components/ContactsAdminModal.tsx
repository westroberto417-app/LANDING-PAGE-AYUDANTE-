import {
  Check,
  Copy,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { type FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ACCESS_REQUEST_ROLES,
  type AccessRequestRecord,
  type AccessRequestRole,
  type AccessRequestStatus,
  auth,
  BLUEPRINT_LIMITS,
  db,
  generateRequestId,
  googleProvider,
  handleFirestoreError,
  isPermissionError,
  OperationType,
} from '../firebase';

interface ContactsAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
}

const STATUS_LABELS: Record<AccessRequestStatus, string> = {
  pendiente: 'Pendiente',
  contactado: 'Contactado',
  aprobado: 'Aprobado',
  rechazado: 'Rechazado',
};

const STATUS_CLASSES: Record<AccessRequestStatus, string> = {
  pendiente:
    'border-[#D97706] bg-[#FEF3C7] text-[#92400E] dark:border-[#B45309] dark:bg-[#451A03] dark:text-[#FDE68A]',
  contactado:
    'border-[#2563EB] bg-[#DBEAFE] text-[#1E3A8A] dark:border-[#3B82F6] dark:bg-[#172554] dark:text-[#93C5FD]',
  aprobado:
    'border-[#0F766E] bg-[#CCFBF1] text-[#115E59] dark:border-[#14B8A6] dark:bg-[#042F2E] dark:text-[#5EEAD4]',
  rechazado:
    'border-[#B91C1C] bg-[#FEE2E2] text-[#991B1B] dark:border-[#EF4444] dark:bg-[#450A0A] dark:text-[#FCA5A5]',
};

function formatDateEs(record: AccessRequestRecord): string {
  if (!record.createdAt) return 'Recién registrado';
  try {
    return record.createdAt.toDate().toLocaleString('es-AR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Fecha registrada';
  }
}

function buildWhatsAppHref(rawPhone?: string): string | null {
  if (!rawPhone) return null;
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length < 6) return null;
  return `https://wa.me/${digits}`;
}

export function ContactsAdminModal({
  isOpen,
  onClose,
  authReady,
  user,
  isAdmin,
}: ContactsAdminModalProps) {
  const [contacts, setContacts] = useState<AccessRequestRecord[]>([]);
  const [isLoadingContacts, setIsLoadingContacts] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'todos' | AccessRequestStatus>('todos');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [adminNotesDrafts, setAdminNotesDrafts] = useState<Record<string, string>>({});
  const [showAddForm, setShowAddForm] = useState(false);

  // Manual contact registration form state
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newWhatsapp, setNewWhatsapp] = useState('');
  const [newRole, setNewRole] = useState<AccessRequestRole>('Pastor / Predicador');
  const [newChurch, setNewChurch] = useState('');
  const [newStatus, setNewStatus] = useState<AccessRequestStatus>('pendiente');
  const [newAdminNotes, setNewAdminNotes] = useState('');
  const [addError, setAddError] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const [, setFatalError] = useState<never | null>(null);

  useEffect(() => {
    if (!isOpen || !authReady || !isAdmin) {
      if (!isAdmin) {
        setContacts([]);
      }
      return;
    }

    setIsLoadingContacts(true);
    const path = 'accessRequests';
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const nextList: AccessRequestRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            name: String(data.name ?? ''),
            email: String(data.email ?? ''),
            whatsapp: typeof data.whatsapp === 'string' ? data.whatsapp : '',
            role: (data.role as AccessRequestRole) ?? 'Pastor / Predicador',
            church: typeof data.church === 'string' ? data.church : '',
            notes: typeof data.notes === 'string' ? data.notes : '',
            status: (data.status as AccessRequestStatus) ?? 'pendiente',
            adminNotes: typeof data.adminNotes === 'string' ? data.adminNotes : '',
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null,
          };
        });
        setContacts(nextList);
        setIsLoadingContacts(false);
      },
      (error) => {
        setIsLoadingContacts(false);
        setFatalError(() => handleFirestoreError(error, OperationType.LIST, path));
      }
    );

    return unsubscribe;
  }, [isOpen, authReady, isAdmin]);

  const counts = useMemo(() => {
    return contacts.reduce(
      (acc, c) => {
        acc.total += 1;
        acc[c.status] += 1;
        return acc;
      },
      { total: 0, pendiente: 0, contactado: 0, aprobado: 0, rechazado: 0 }
    );
  }, [contacts]);

  const filteredContacts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return contacts.filter((c) => {
      if (statusFilter !== 'todos' && c.status !== statusFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        (c.church && c.church.toLowerCase().includes(q)) ||
        (c.whatsapp && c.whatsapp.toLowerCase().includes(q)) ||
        c.role.toLowerCase().includes(q)
      );
    });
  }, [contacts, searchTerm, statusFilter]);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Se cerró la ventana de Google antes de completar el ingreso.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('El navegador bloqueó la ventana emergente de Google. Habilítela e intente nuevamente.');
      } else {
        console.error('Auth error:', err);
        setAuthError('No se pudo iniciar sesión con Google. Intente nuevamente.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    setAuthError(null);
    await signOut(auth);
  };

  const handleCopyEmail = async (id: string, email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleStatusChange = async (id: string, nextStatus: AccessRequestStatus) => {
    setBusyId(id);
    const path = `accessRequests/${id}`;
    try {
      await updateDoc(doc(db, 'accessRequests', id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      if (isPermissionError(err)) {
        setFatalError(() => handleFirestoreError(err, OperationType.UPDATE, path));
      } else {
        console.error('Error actualizando estado:', err);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveAdminNotes = async (record: AccessRequestRecord) => {
    const draft = (adminNotesDrafts[record.id] ?? record.adminNotes ?? '')
      .trim()
      .slice(0, BLUEPRINT_LIMITS.MAX_ADMIN_NOTES_LENGTH);
    if (draft === (record.adminNotes ?? '')) return;

    setBusyId(record.id);
    const path = `accessRequests/${record.id}`;
    try {
      await updateDoc(doc(db, 'accessRequests', record.id), {
        adminNotes: draft,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      if (isPermissionError(err)) {
        setFatalError(() => handleFirestoreError(err, OperationType.UPDATE, path));
      } else {
        console.error('Error guardando nota interna:', err);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    const path = `accessRequests/${id}`;
    try {
      await deleteDoc(doc(db, 'accessRequests', id));
      setConfirmDeleteId(null);
    } catch (err) {
      if (isPermissionError(err)) {
        setFatalError(() => handleFirestoreError(err, OperationType.DELETE, path));
      } else {
        console.error('Error eliminando contacto:', err);
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleManualAdd = async (e: FormEvent) => {
    e.preventDefault();
    if (isAdding) return;

    const trimmedName = newName.trim().slice(0, BLUEPRINT_LIMITS.MAX_NAME_LENGTH);
    const trimmedEmail = newEmail.trim().slice(0, BLUEPRINT_LIMITS.MAX_EMAIL_LENGTH);
    const trimmedWhatsapp = newWhatsapp.trim().slice(0, BLUEPRINT_LIMITS.MAX_WHATSAPP_LENGTH);
    const trimmedChurch = newChurch.trim().slice(0, BLUEPRINT_LIMITS.MAX_CHURCH_LENGTH);
    const trimmedAdminNotes = newAdminNotes.trim().slice(0, BLUEPRINT_LIMITS.MAX_ADMIN_NOTES_LENGTH);

    if (trimmedName.length < BLUEPRINT_LIMITS.MIN_NAME_LENGTH) {
      setAddError('Ingrese el nombre completo del contacto.');
      return;
    }
    if (
      trimmedEmail.length < BLUEPRINT_LIMITS.MIN_EMAIL_LENGTH ||
      !BLUEPRINT_LIMITS.EMAIL_REGEX.test(trimmedEmail)
    ) {
      setAddError('Ingrese un correo electrónico válido.');
      return;
    }

    setAddError(null);
    setIsAdding(true);

    const requestId = generateRequestId();
    const path = `accessRequests/${requestId}`;

    try {
      await setDoc(doc(db, 'accessRequests', requestId), {
        name: trimmedName,
        email: trimmedEmail,
        whatsapp: trimmedWhatsapp,
        role: newRole,
        church: trimmedChurch,
        notes: 'Registrado manualmente por el administrador',
        status: newStatus,
        adminNotes: trimmedAdminNotes,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setNewName('');
      setNewEmail('');
      setNewWhatsapp('');
      setNewChurch('');
      setNewAdminNotes('');
      setNewStatus('pendiente');
      setShowAddForm(false);
    } catch (err) {
      if (isPermissionError(err)) {
        setFatalError(() => handleFirestoreError(err, OperationType.CREATE, path));
      } else {
        console.error('Error registrando contacto manual:', err);
        setAddError('No se pudo guardar el contacto. Intente nuevamente.');
      }
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contacts-admin-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-xs sm:items-center sm:p-4"
    >
      <div
        className={`card-3d relative my-auto max-h-[90dvh] w-full overflow-y-auto rounded-2xl p-5 sm:p-7 ${
          isAdmin ? 'max-w-4xl' : 'max-w-md'
        }`}
      >
        <button
          type="button"
          aria-label="Cerrar administración de contactos"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#4A3B28] hover:bg-[#F6ECD5] sm:top-4 sm:right-4 dark:text-[#C9B9A6] dark:hover:bg-[#2E241C]"
        >
          <X className="h-5 w-5" />
        </button>

        {!authReady ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-[#1E3A8A] dark:text-[#E5A95C]" />
            <p className="mt-3 text-sm font-semibold text-[#4A3B28] dark:text-[#C9B9A6]">
              Verificando sesión...
            </p>
          </div>
        ) : !user ? (
          <div className="py-2 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#D9C498] bg-[#F6ECD5] text-[#1E3A8A] dark:border-[#4E3B2C] dark:bg-[#1A1410] dark:text-[#E5A95C]">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mt-4 text-xs font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
              Acceso exclusivo del propietario
            </p>
            <h3
              id="contacts-admin-title"
              className="mt-1 font-serif text-2xl font-bold text-[#1D1712] dark:text-[#F4EDE2]"
            >
              Administración de contactos
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
              Inicie sesión con su cuenta de Google autorizada para consultar quién solicitó acceso
              a <strong className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">Ayudante del Predicador</strong> y
              gestionar cada contacto.
            </p>

            {authError && (
              <p role="alert" className="mt-3 text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                {authError}
              </p>
            )}

            <button
              type="button"
              disabled={authLoading}
              onClick={handleGoogleSignIn}
              className="mt-6 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-[#172554] border-b-[3px] bg-[#1E3A8A] px-5 py-2.5 text-sm font-bold text-white shadow-md hover:bg-[#172554] disabled:opacity-70 dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
            >
              {authLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{authLoading ? 'Conectando con Google...' : 'Ingresar con Google'}</span>
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="py-2 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#FCA5A5] bg-[#FEE2E2] text-[#991B1B] dark:border-[#7F1D1D] dark:bg-[#450A0A] dark:text-[#FCA5A5]">
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3
              id="contacts-admin-title"
              className="mt-4 font-serif text-xl font-bold text-[#1D1712] sm:text-2xl dark:text-[#F4EDE2]"
            >
              Cuenta sin permisos de administrador
            </h3>
            <p className="mt-2 break-words text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
              Ha iniciado sesión como{' '}
              <strong className="font-bold text-[#1D1712] dark:text-[#F4EDE2]">{user.email}</strong>.
              Solo el propietario autorizado puede ver la lista de contactos y solicitudes de acceso.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D9C498] bg-[#F6ECD5] px-4 py-2 text-sm font-bold text-[#4A3B28] hover:bg-[#EBD9B2] dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#C9B9A6]"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Cambiar de cuenta</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-10 cursor-pointer rounded-lg border border-[#172554] border-b-[3px] bg-[#1E3A8A] px-5 py-2 text-sm font-bold text-white shadow-md hover:bg-[#172554] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
              >
                Cerrar
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Admin Header */}
            <div className="flex flex-col gap-3 border-b border-[#E6D6B5] pb-4 pr-10 sm:flex-row sm:items-center sm:justify-between dark:border-[#3A2E24]">
              <div>
                <p className="text-xs font-bold tracking-wide text-[#9A4D08] dark:text-[#E5A95C]">
                  Panel del propietario · {user.email}
                </p>
                <h3
                  id="contacts-admin-title"
                  className="mt-0.5 font-serif text-xl font-bold text-[#1D1712] sm:text-2xl dark:text-[#F4EDE2]"
                >
                  Administración de contactos y solicitudes
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm((prev) => !prev)}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[#172554] border-b-[3px] bg-[#1E3A8A] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm whitespace-nowrap hover:bg-[#172554] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>{showAddForm ? 'Ocultar formulario' : 'Agregar contacto'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D9C498] bg-[#F6ECD5] px-3 py-1.5 text-xs font-bold text-[#4A3B28] whitespace-nowrap hover:bg-[#EBD9B2] dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#C9B9A6] dark:hover:bg-[#2E241C]"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Salir</span>
                </button>
              </div>
            </div>

            {/* Optional Manual Contact Add Form */}
            {showAddForm && (
              <form
                onSubmit={handleManualAdd}
                noValidate
                className="mt-4 rounded-xl border border-[#D9C498] bg-[#F6ECD5] p-4 dark:border-[#4A3B2F] dark:bg-[#1A1410]"
              >
                <p className="text-xs font-bold text-[#1E3A8A] dark:text-[#E5A95C]">
                  Registrar contacto manualmente
                </p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input
                    type="text"
                    placeholder="Nombre y apellido *"
                    maxLength={BLUEPRINT_LIMITS.MAX_NAME_LENGTH}
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-3 py-2 text-xs text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#F4EDE2]"
                  />
                  <input
                    type="email"
                    placeholder="Correo de Google *"
                    maxLength={BLUEPRINT_LIMITS.MAX_EMAIL_LENGTH}
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-3 py-2 text-xs text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#F4EDE2]"
                  />
                  <input
                    type="tel"
                    placeholder="WhatsApp (opcional)"
                    maxLength={BLUEPRINT_LIMITS.MAX_WHATSAPP_LENGTH}
                    value={newWhatsapp}
                    onChange={(e) => setNewWhatsapp(e.target.value)}
                    className="rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-3 py-2 text-xs text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#F4EDE2]"
                  />
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value as AccessRequestRole)}
                    className="rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-3 py-2 text-xs text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#F4EDE2]"
                  >
                    {ACCESS_REQUEST_ROLES.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Congregación (opcional)"
                    maxLength={BLUEPRINT_LIMITS.MAX_CHURCH_LENGTH}
                    value={newChurch}
                    onChange={(e) => setNewChurch(e.target.value)}
                    className="rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-3 py-2 text-xs text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#F4EDE2]"
                  />
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as AccessRequestStatus)}
                    className="rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-3 py-2 text-xs text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#F4EDE2]"
                  >
                    <option value="pendiente">Estado: Pendiente</option>
                    <option value="contactado">Estado: Contactado</option>
                    <option value="aprobado">Estado: Aprobado</option>
                    <option value="rechazado">Estado: Rechazado</option>
                  </select>
                </div>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    placeholder="Nota interna (ej. pagó transferencia, habilitar hoy)"
                    maxLength={BLUEPRINT_LIMITS.MAX_ADMIN_NOTES_LENGTH}
                    value={newAdminNotes}
                    onChange={(e) => setNewAdminNotes(e.target.value)}
                    className="flex-1 rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-3 py-2 text-xs text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#F4EDE2]"
                  />
                  <button
                    type="submit"
                    disabled={isAdding}
                    className="min-h-9 cursor-pointer rounded-lg border border-[#172554] border-b-[3px] bg-[#1E3A8A] px-4 py-1.5 text-xs font-bold text-white whitespace-nowrap hover:bg-[#172554] disabled:opacity-70 dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
                  >
                    {isAdding ? 'Guardando...' : 'Guardar contacto'}
                  </button>
                </div>
                {addError && (
                  <p role="alert" className="mt-2 text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                    {addError}
                  </p>
                )}
              </form>
            )}

            {/* Summary Metrics */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-[#E6D6B5] bg-[#F6ECD5] px-4 py-3 dark:border-[#3A2E24] dark:bg-[#1A1410]">
                <p className="text-xs font-semibold text-[#5B4628] dark:text-[#C9B9A6]">Total</p>
                <p className="mt-0.5 font-serif text-2xl font-bold text-[#1D1712] tabular-nums dark:text-[#F4EDE2]">
                  {counts.total}
                </p>
              </div>
              <div className="rounded-xl border border-[#E6D6B5] bg-[#F6ECD5] px-4 py-3 dark:border-[#3A2E24] dark:bg-[#1A1410]">
                <p className="text-xs font-semibold text-[#9A4D08] dark:text-[#FDE68A]">
                  Pendientes
                </p>
                <p className="mt-0.5 font-serif text-2xl font-bold text-[#9A4D08] tabular-nums dark:text-[#FDE68A]">
                  {counts.pendiente}
                </p>
              </div>
              <div className="rounded-xl border border-[#E6D6B5] bg-[#F6ECD5] px-4 py-3 dark:border-[#3A2E24] dark:bg-[#1A1410]">
                <p className="text-xs font-semibold text-[#1E3A8A] dark:text-[#93C5FD]">
                  Contactados
                </p>
                <p className="mt-0.5 font-serif text-2xl font-bold text-[#1E3A8A] tabular-nums dark:text-[#93C5FD]">
                  {counts.contactado}
                </p>
              </div>
              <div className="rounded-xl border border-[#E6D6B5] bg-[#F6ECD5] px-4 py-3 dark:border-[#3A2E24] dark:bg-[#1A1410]">
                <p className="text-xs font-semibold text-[#0F766E] dark:text-[#5EEAD4]">
                  Aprobados
                </p>
                <p className="mt-0.5 font-serif text-2xl font-bold text-[#0F766E] tabular-nums dark:text-[#5EEAD4]">
                  {counts.aprobado}
                </p>
              </div>
            </div>

            {/* Search & Status Filters */}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6B5434] dark:text-[#A89984]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar por nombre, correo, iglesia o WhatsApp..."
                  className="w-full rounded-lg border border-[#D9C498] bg-[#F6ECD5] py-2 pr-3 pl-9 text-xs text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none sm:text-sm dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#F4EDE2]"
                />
              </div>

              <div
                role="group"
                aria-label="Filtrar por estado"
                className="flex flex-wrap items-center gap-1.5"
              >
                {(['todos', 'pendiente', 'contactado', 'aprobado', 'rechazado'] as const).map(
                  (status) => {
                    const active = statusFilter === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setStatusFilter(status)}
                        className={`min-h-9 cursor-pointer rounded-lg border px-3 py-1 text-xs font-bold whitespace-nowrap transition-colors ${
                          active
                            ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white dark:border-[#B45309] dark:bg-[#B45309]'
                            : 'border-[#D9C498] bg-[#F6ECD5] text-[#4A3B28] hover:bg-[#EBD9B2] dark:border-[#4A3B2F] dark:bg-[#1A1410] dark:text-[#C9B9A6]'
                        }`}
                      >
                        {status === 'todos' ? 'Todos' : STATUS_LABELS[status]}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Contacts Directory */}
            <div className="mt-5 space-y-3">
              {isLoadingContacts ? (
                <div className="flex items-center justify-center gap-2 py-10 text-sm font-semibold text-[#4A3B28] dark:text-[#C9B9A6]">
                  <Loader2 className="h-5 w-5 animate-spin text-[#1E3A8A] dark:text-[#E5A95C]" />
                  <span>Cargando solicitudes...</span>
                </div>
              ) : filteredContacts.length === 0 ? (
                <div className="rounded-xl border border-[#E6D6B5] bg-[#F6ECD5] p-8 text-center dark:border-[#3A2E24] dark:bg-[#1A1410]">
                  <p className="font-serif text-lg font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                    {contacts.length === 0
                      ? 'Todavía no hay solicitudes registradas'
                      : 'No hay coincidencias con este filtro'}
                  </p>
                  <p className="mt-1.5 text-xs text-[#4A3B28] sm:text-sm dark:text-[#C9B9A6]">
                    {contacts.length === 0
                      ? 'Cada vez que alguien complete el formulario «Solicitar acceso», sus datos aparecerán aquí.'
                      : 'Pruebe cambiando el texto de búsqueda o el filtro de estado.'}
                  </p>
                </div>
              ) : (
                filteredContacts.map((item) => {
                  const waHref = buildWhatsAppHref(item.whatsapp);
                  const noteDraft = adminNotesDrafts[item.id] ?? item.adminNotes ?? '';
                  const noteChanged = noteDraft.trim() !== (item.adminNotes ?? '');

                  return (
                    <article
                      key={item.id}
                      className="rounded-xl border border-[#D4BC8B] bg-[#F6ECD5] p-4 shadow-xs dark:border-[#4A3B2F] dark:bg-[#1A1410]"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                            <h4 className="font-serif text-lg font-bold text-[#1D1712] dark:text-[#F4EDE2]">
                              {item.name}
                            </h4>
                            <span
                              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-bold ${STATUS_CLASSES[item.status]}`}
                            >
                              {STATUS_LABELS[item.status]}
                            </span>
                          </div>

                          <p className="mt-1 text-xs font-semibold text-[#5B4628] dark:text-[#C9B9A6]">
                            <span>{item.role}</span>
                            {item.church && (
                              <>
                                <span aria-hidden="true" className="mx-1.5 text-[#9A4D08]">
                                  ·
                                </span>
                                <span>{item.church}</span>
                              </>
                            )}
                            <span aria-hidden="true" className="mx-1.5 text-[#9A4D08]">
                              ·
                            </span>
                            <span className="tabular-nums">{formatDateEs(item)}</span>
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          <select
                            aria-label={`Cambiar estado de ${item.name}`}
                            disabled={busyId === item.id}
                            value={item.status}
                            onChange={(e) =>
                              handleStatusChange(item.id, e.target.value as AccessRequestStatus)
                            }
                            className="min-h-9 cursor-pointer rounded-lg border border-[#C2A46D] bg-[#FFFDF8] px-2.5 py-1 text-xs font-bold text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none dark:border-[#5E4735] dark:bg-[#261D16] dark:text-[#F4EDE2]"
                          >
                            <option value="pendiente">Pendiente</option>
                            <option value="contactado">Contactado</option>
                            <option value="aprobado">Aprobado</option>
                            <option value="rechazado">Rechazado</option>
                          </select>

                          {confirmDeleteId === item.id ? (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={busyId === item.id}
                                onClick={() => handleDelete(item.id)}
                                className="min-h-9 cursor-pointer rounded-lg bg-[#B91C1C] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#991B1B]"
                              >
                                Confirmar
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="min-h-9 cursor-pointer rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-2.5 py-1 text-xs font-bold text-[#4A3B28] dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#C9B9A6]"
                              >
                                Cancelar
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              aria-label={`Eliminar solicitud de ${item.name}`}
                              onClick={() => setConfirmDeleteId(item.id)}
                              className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-2.5 py-1 text-xs font-bold text-[#991B1B] hover:bg-[#FEE2E2] dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#FCA5A5] dark:hover:bg-[#450A0A]"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Eliminar</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Contact Channels */}
                      <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs">
                        <a
                          href={`mailto:${item.email}`}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-3 py-1.5 font-bold text-[#1E3A8A] break-all hover:bg-[#EDF6FC] dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#93C5FD]"
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{item.email}</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => handleCopyEmail(item.id, item.email)}
                          className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-3 py-1.5 font-bold text-[#4A3B28] hover:bg-[#EBD9B2] dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#C9B9A6]"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copiar correo</span>
                            </>
                          )}
                        </button>

                        {item.whatsapp &&
                          (waHref ? (
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#0F766E] bg-[#CCFBF1] px-3 py-1.5 font-bold text-[#115E59] hover:bg-[#99F6E4] dark:border-[#14B8A6] dark:bg-[#042F2E] dark:text-[#5EEAD4]"
                            >
                              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span className="tabular-nums">WhatsApp: {item.whatsapp}</span>
                            </a>
                          ) : (
                            <span className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-3 py-1.5 font-bold text-[#4A3B28] dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#C9B9A6]">
                              Tel: {item.whatsapp}
                            </span>
                          ))}
                      </div>

                      {item.notes && (
                        <p className="mt-3 break-words rounded-lg border border-[#E6D6B5] bg-[#FFFDF8] px-3 py-2 text-xs leading-relaxed text-[#3B2F22] dark:border-[#3A2E24] dark:bg-[#261D16] dark:text-[#D6C7B5]">
                          <strong className="font-bold text-[#9A4D08] dark:text-[#E5A95C]">
                            Mensaje del interesado:
                          </strong>{' '}
                          {item.notes}
                        </p>
                      )}

                      {/* Internal Admin Notes */}
                      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                        <input
                          type="text"
                          aria-label={`Nota interna para ${item.name}`}
                          maxLength={BLUEPRINT_LIMITS.MAX_ADMIN_NOTES_LENGTH}
                          value={noteDraft}
                          onChange={(e) =>
                            setAdminNotesDrafts((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          placeholder="Agregar nota interna (ej. transferencia verificada, acceso enviado)..."
                          className="flex-1 rounded-lg border border-[#D9C498] bg-[#FFFDF8] px-3 py-1.5 text-xs text-[#1D1712] focus:border-[#1E3A8A] focus:outline-none dark:border-[#4A3B2F] dark:bg-[#261D16] dark:text-[#F4EDE2]"
                        />
                        {noteChanged && (
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={() => handleSaveAdminNotes(item)}
                            className="min-h-8 cursor-pointer rounded-lg bg-[#1E3A8A] px-3 py-1 text-xs font-bold text-white whitespace-nowrap hover:bg-[#172554] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
                          >
                            Guardar nota
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
