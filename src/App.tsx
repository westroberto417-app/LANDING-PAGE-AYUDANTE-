import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { AccessModal, CoffeeModal } from './components/AccessModal';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ContactsAdminModal } from './components/ContactsAdminModal';
import { FaqSection } from './components/FaqSection';
import { HeroSection } from './components/HeroSection';
import { InteractivePreviews } from './components/InteractivePreviews';
import { ModulesSection } from './components/ModulesSection';
import { Navbar } from './components/Navbar';
import { PromoVideoSection } from './components/PromoVideoSection';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { TestimonialsAndAccess } from './components/TestimonialsAndAccess';
import { auth, db, isAdminUser } from './firebase';

export type DesignPreset = 'clasico' | 'navideno';

const DESIGN_PRESET_STORAGE_KEY = 'ayudante_design_preset';
const NIGHT_MODE_STORAGE_KEY = 'ayudante_night_mode';

export default function App() {
  const [isNightMode, setIsNightMode] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(NIGHT_MODE_STORAGE_KEY);
      if (saved === 'false') return false;
      return true;
    } catch {
      return true;
    }
  });
  const [designPreset, setDesignPreset] = useState<DesignPreset>(() => {
    try {
      const saved = window.localStorage.getItem(DESIGN_PRESET_STORAGE_KEY);
      return saved === 'clasico' ? 'clasico' : 'navideno';
    } catch {
      return 'navideno';
    }
  });
  const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);
  const [isCoffeeModalOpen, setIsCoffeeModalOpen] = useState(false);
  const [isContactsAdminOpen, setIsContactsAdminOpen] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [pendingCount, setPendingCount] = useState(0);

  const isAdmin = isAdminUser(user);
  const isChristmas = designPreset === 'navideno';

  useEffect(() => {
    try {
      window.localStorage.setItem(NIGHT_MODE_STORAGE_KEY, String(isNightMode));
    } catch {
      // Ignore storage failures
    }
  }, [isNightMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(DESIGN_PRESET_STORAGE_KEY, designPreset);
    } catch {
      // Ignore storage failures
    }
  }, [designPreset]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isNightMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isNightMode]);

  useEffect(() => {
    const checkAdminHashOrQuery = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        if (window.location.hash === '#admin' || params.has('admin')) {
          setIsContactsAdminOpen(true);
        }
      } catch {
        // Ignore URL parsing errors
      }
    };
    checkAdminHashOrQuery();
    window.addEventListener('hashchange', checkAdminHashOrQuery);
    return () => window.removeEventListener('hashchange', checkAdminHashOrQuery);
  }, []);

  useEffect(() => {
    if (!authReady || !isAdmin) {
      setPendingCount(0);
      return;
    }

    const q = query(collection(db, 'accessRequests'), where('status', '==', 'pendiente'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setPendingCount(snapshot.size);
      },
      (err) => {
        console.error('Error escuchando solicitudes pendientes:', err);
      }
    );

    return unsubscribe;
  }, [authReady, isAdmin]);

  return (
    <div className="min-h-screen bg-[#F2E5C6] text-[#1D1712] transition-colors duration-200 dark:bg-[#1A1410] dark:text-[#F4EDE2]">
      <Navbar
        onRequestAccess={() => setIsAccessModalOpen(true)}
        onOpenContactsAdmin={() => setIsContactsAdminOpen(true)}
        isAdmin={isAdmin}
        pendingCount={pendingCount}
      />

      <main>
        <HeroSection
          isNightMode={isNightMode}
          onToggleNightMode={() => setIsNightMode((prev) => !prev)}
          designPreset={designPreset}
          onChangeDesignPreset={setDesignPreset}
          onRequestAccess={() => setIsAccessModalOpen(true)}
          onOpenContactsAdmin={() => setIsContactsAdminOpen(true)}
          isAdmin={isAdmin}
          pendingCount={pendingCount}
        />

        <PromoVideoSection
          onRequestAccess={() => setIsAccessModalOpen(true)}
          isChristmas={isChristmas}
        />

        <BeforeAfterSection />

        <ModulesSection />

        <InteractivePreviews />

        <TestimonialsAndAccess
          onRequestAccess={() => setIsAccessModalOpen(true)}
          onOpenCoffeeModal={() => setIsCoffeeModalOpen(true)}
          isChristmas={isChristmas}
        />

        <FaqSection
          onRequestAccess={() => setIsAccessModalOpen(true)}
          onOpenCoffeeModal={() => setIsCoffeeModalOpen(true)}
          onOpenContactsAdmin={() => setIsContactsAdminOpen(true)}
          isAdmin={isAdmin}
          pendingCount={pendingCount}
          isChristmas={isChristmas}
        />
      </main>

      <AccessModal
        isOpen={isAccessModalOpen}
        onClose={() => setIsAccessModalOpen(false)}
      />

      <CoffeeModal
        isOpen={isCoffeeModalOpen}
        onClose={() => setIsCoffeeModalOpen(false)}
      />

      <ContactsAdminModal
        isOpen={isContactsAdminOpen}
        onClose={() => setIsContactsAdminOpen(false)}
        authReady={authReady}
        user={user}
        isAdmin={isAdmin}
      />

      <ScrollToTopButton />
    </div>
  );
}
