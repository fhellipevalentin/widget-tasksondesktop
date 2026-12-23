import { TAB_CONFIG, TAB_ORDER } from '../config/tabs';
import type { TabId } from '../types/task';

interface FolderTabsProps {
  activeTab: TabId;
  pendingCounts: Record<TabId, number>;
  onSelectTab: (tab: TabId) => void;
}

export function FolderTabs({
  activeTab,
  pendingCounts,
  onSelectTab,
}: FolderTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Categorias de tarefas"
      className="@container relative z-20 flex items-end gap-1"
    >
      {TAB_ORDER.map((tabId) => {
        const tab = TAB_CONFIG[tabId];
        const isActive = tabId === activeTab;
        const count = pendingCounts[tabId];

        return (
          <button
            key={tabId}
            id={`tab-${tabId}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${tabId}`}
            aria-label={`${tab.label} (${count} ${count === 1 ? 'pendente' : 'pendentes'})`}
            title={tab.label}
            onClick={() => onSelectTab(tabId)}
            className={[
              'group relative flex min-w-0 flex-auto items-center justify-center gap-1 overflow-hidden rounded-t-lg px-2 text-center transition-all duration-250 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
              isActive
                ? 'z-30 h-[38px] border border-b-0 pb-[1px] font-semibold'
                : 'z-10 h-[30px] border border-b-0 border-white/25 font-medium text-white shadow-[inset_0_-4px_8px_rgba(0,0,0,0.12)] hover:h-[33px]',
            ].join(' ')}
            style={
              isActive
                ? {
                    backgroundColor: tab.sheetBg,
                    borderColor: tab.border,
                    color: tab.ink,
                    // Overlap 2px onto the sheet below so there is zero dividing border line
                    marginBottom: '-2px',
                    paddingBottom: '2px',
                  }
                : {
                    backgroundColor: tab.tabColor,
                    marginBottom: '0px',
                  }
            }
          >
            {/* Faixa colorida no topo da aba ativa para preservar a identidade cromática */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 transition-all duration-250"
              style={{
                height: isActive ? '4px' : '0px',
                backgroundColor: tab.tabColor,
              }}
            />

            {/* Rótulo compacto no tamanho padrão (380px) e completo quando redimensionado */}
            <span className="truncate text-[11px] leading-none tracking-tight @min-[490px]:hidden">
              {tab.shortLabel}
            </span>
            <span className="hidden truncate text-[11px] leading-none tracking-tight @min-[490px]:inline">
              {tab.label}
            </span>

            {count > 0 && (
              <span
                className="inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full px-1 text-[10px] font-bold leading-none tabular-nums transition-colors duration-250"
                style={
                  isActive
                    ? {
                        backgroundColor: tab.tint,
                        color: tab.mutedInk,
                      }
                    : {
                        backgroundColor: 'rgba(255, 255, 255, 0.28)',
                        color: '#ffffff',
                      }
                }
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
