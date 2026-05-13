import { useState } from 'react';
import { ChevronRight, Lock, Database, Clock, BarChart3, Monitor, Info, AlertTriangle, Loader2, Scissors } from 'lucide-react';
import { utilApi } from '../../lib/tauri';

export type SettingsCategory = 'security' | 'data' | 'business' | 'statistics' | 'display' | 'appInfo';

interface CategoryItem {
  id: SettingsCategory;
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  subtitle: string;
}

// Playful Mint+Peach 카테고리 그룹화
interface CategoryGroup {
  id: string;
  label: string;
  items: CategoryItem[];
}

const groups: CategoryGroup[] = [
  {
    id: 'operation',
    label: '살롱 운영',
    items: [
      {
        id: 'business',
        icon: <Clock className="w-5 h-5" />,
        iconBg: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
        title: '영업 설정',
        subtitle: '영업시간, 휴일',
      },
    ],
  },
  {
    id: 'data',
    label: '데이터',
    items: [
      {
        id: 'data',
        icon: <Database className="w-5 h-5" />,
        iconBg: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
        title: '데이터 관리',
        subtitle: '백업, 내보내기',
      },
      {
        id: 'statistics',
        icon: <BarChart3 className="w-5 h-5" />,
        iconBg: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
        title: '통계',
        subtitle: '예약 통계 및 분석',
      },
    ],
  },
  {
    id: 'security',
    label: '보안',
    items: [
      {
        id: 'security',
        icon: <Lock className="w-5 h-5" />,
        iconBg: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
        title: '앱 잠금',
        subtitle: 'PIN, 생체 인증',
      },
    ],
  },
  {
    id: 'app',
    label: '앱',
    items: [
      {
        id: 'display',
        icon: <Monitor className="w-5 h-5" />,
        iconBg: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
        title: '디스플레이',
        subtitle: '글씨 크기, 버튼 크기, 고대비',
      },
      {
        id: 'appInfo',
        icon: <Info className="w-5 h-5" />,
        iconBg: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400',
        title: '앱 정보',
        subtitle: '버전, 문의',
      },
    ],
  },
];

interface SettingsMainProps {
  onSelectCategory: (category: SettingsCategory) => void;
}

export function SettingsMain({ onSelectCategory }: SettingsMainProps) {
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [resetting, setResetting] = useState(false);

  const handleResetAll = async () => {
    setResetting(true);
    try {
      await utilApi.resetAllData();
      localStorage.clear();
      window.location.reload();
    } catch (err) {
      console.error('Failed to reset:', err);
      alert('초기화에 실패했습니다.');
      setResetting(false);
      setShowResetConfirm(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* 상단 살롱 브랜드 카드 (ink + mint 편집 버튼) */}
      <div
        style={{
          background: 'var(--color-ink)',
          color: '#fff',
          borderRadius: 22,
          padding: '18px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            background: 'linear-gradient(135deg, #86D4B0 0%, #B5E5C9 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-ink)',
            flexShrink: 0,
          }}
        >
          <Scissors className="w-6 h-6" strokeWidth={2} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em' }}>
            언니들의 미용실
          </div>
          <div style={{ fontSize: 12, opacity: 0.7, marginTop: 2 }}>
            운영 중
          </div>
        </div>
        <button
          onClick={() => onSelectCategory('business')}
          style={{
            background: 'var(--color-primary-400)',
            color: 'var(--color-ink)',
            border: 'none',
            borderRadius: 999,
            padding: '7px 14px',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            letterSpacing: '-0.01em',
          }}
        >
          편집
        </button>
      </div>

      {/* 그룹화된 카테고리 목록 */}
      {groups.map((group) => (
        <section key={group.id} className="space-y-2">
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--color-gray-500)',
              letterSpacing: '0.02em',
              padding: '0 4px',
            }}
          >
            {group.label}
          </div>
          <div className="space-y-2">
            {group.items.map((category) => (
              <button
                key={category.id}
                onClick={() => onSelectCategory(category.id)}
                className="w-full card p-4 flex items-center justify-between
                           hover:bg-white/80 dark:hover:bg-gray-800/80
                           active:scale-[0.99] transition-all duration-150"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-2xl ${category.iconBg}`}>
                    {category.icon}
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            ))}
          </div>
        </section>
      ))}

      {/* 모두 초기화 */}
      <div className="pt-2">
        <button
          onClick={() => setShowResetConfirm(true)}
          className="w-full py-3 text-sm text-red-500 dark:text-red-400
                     hover:text-red-600 dark:hover:text-red-300 transition-colors"
        >
          모두 초기화
        </button>
      </div>

      {/* 초기화 확인 모달 */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50"
          onClick={() => !resetting && setShowResetConfirm(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-gray-800 p-6 space-y-4 shadow-xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                모두 초기화
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              예약, 디자이너, 고객, 설정 등 <strong>모든 데이터가 삭제</strong>됩니다.
              이 작업은 되돌릴 수 없습니다.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowResetConfirm(false)}
                disabled={resetting}
                className="btn btn-secondary flex-1"
              >
                취소
              </button>
              <button
                onClick={handleResetAll}
                disabled={resetting}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl
                           bg-red-600 text-white font-medium hover:bg-red-700
                           active:scale-[0.98] transition-all disabled:opacity-50"
              >
                {resetting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  '초기화 실행'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
