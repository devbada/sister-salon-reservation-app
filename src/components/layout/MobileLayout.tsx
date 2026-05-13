import { ReactNode } from 'react';
import { BottomTabs } from '../navigation/BottomTabs';
import { useModal } from '../../contexts/ModalContext';

interface MobileLayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
  onResetTab?: (page: string) => void;
}

export function MobileLayout({ children, currentPage, onNavigate, onResetTab }: MobileLayoutProps) {
  const { isModalOpen } = useModal();

  return (
    <div className="fixed inset-0 flex flex-col" style={{ background: 'var(--color-bg)' }}>
      {/* Header */}
      <header
        className="flex-shrink-0"
        style={{
          paddingTop: 'max(env(safe-area-inset-top, 0px), 36px)',
          background: 'rgba(255, 255, 255, 0.92)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--color-line)',
        }}
      >
        <div className="flex items-center justify-between h-14 px-4">
          <div className="flex items-center gap-2.5">
            <img src="/icon.png" alt="Sisters Salon" className="w-8 h-8 rounded-lg shadow-sm flex-shrink-0" />
            <div>
              <h1 className="text-base font-bold logo-text leading-tight">
                언니들의 미용실
              </h1>
              <p className="text-[10px] text-gray-500 dark:text-gray-400">
                Reservation
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - adjust bottom padding based on modal state */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden px-5 py-4 pb-24">
        <div className="animate-fade-in max-w-lg mx-auto">
          {children}
        </div>
      </main>

      {/* Bottom Navigation - hide when modal is open */}
      <BottomTabs
        currentPage={currentPage}
        onNavigate={onNavigate}
        onResetTab={onResetTab}
        hidden={isModalOpen}
      />
    </div>
  );
}

