import { ReactNode } from 'react';
import { Sidebar } from '../navigation/Sidebar';

interface DesktopLayoutProps {
  children: ReactNode;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function DesktopLayout({ children, currentPage, onNavigate }: DesktopLayoutProps) {
  return (
    <div className="fixed inset-0 flex" style={{ background: 'var(--color-bg)' }}>
      {/* Fixed Sidebar */}
      <Sidebar currentPage={currentPage} onNavigate={onNavigate} />

      {/* Main Content */}
      <main
        className="flex-1 ml-64 px-8 pb-8 overflow-y-auto"
        style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 20px)' }}
      >
        <div className="max-w-6xl mx-auto animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}
