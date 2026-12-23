import { GripHorizontal, Minus, Pin, X } from 'lucide-react';
import type { TabTheme } from '../types/task';

interface TitleBarProps {
  theme: TabTheme;
  pinned: boolean;
  onTogglePin: () => void;
  onMinimize: () => void;
  onClose: () => void;
}

export function TitleBar({
  theme,
  pinned,
  onTogglePin,
  onMinimize,
  onClose,
}: TitleBarProps) {
  return (
    <header className="mb-1.5 flex h-7 items-center justify-between gap-2 px-1">
      {/* Região de arrasto discreta (Tauri v2) */}
      <div
        data-tauri-drag-region
        className="flex h-full min-w-0 flex-1 cursor-grab items-center gap-1.5 rounded-full bg-white/75 px-2.5 text-slate-600 backdrop-blur-md transition-colors duration-300 active:cursor-grabbing"
        style={{
          boxShadow: '0 1px 3px rgba(15, 23, 42, 0.08)',
        }}
        title="Arraste para mover o widget"
      >
        <GripHorizontal
          data-tauri-drag-region
          className="h-3.5 w-3.5 shrink-0 opacity-50"
          strokeWidth={2}
        />
        <span
          data-tauri-drag-region
          className="truncate text-[11px] font-semibold tracking-tight text-slate-700"
        >
          Fichário
        </span>
        <span
          data-tauri-drag-region
          className="ml-0.5 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300"
          style={{ backgroundColor: theme.tabColor }}
        />
      </div>

      {/* Botões minimalistas fora da área de arrasto para cliques confiáveis */}
      <div
        className="flex h-full shrink-0 items-center gap-0.5 rounded-full bg-white/75 px-1 backdrop-blur-md"
        style={{
          boxShadow: '0 1px 3px rgba(15, 23, 42, 0.08)',
        }}
      >
        <button
          id="btn-toggle-pin"
          type="button"
          onClick={onTogglePin}
          aria-pressed={pinned}
          aria-label={pinned ? 'Desafixar do topo' : 'Fixar no topo'}
          title={pinned ? 'Desafixar do topo' : 'Fixar no topo'}
          className="flex h-5 w-5 items-center justify-center rounded-full transition-all duration-200 hover:bg-slate-900/10 active:scale-90"
          style={{
            backgroundColor: pinned ? theme.tint : undefined,
            color: pinned ? theme.mutedInk : '#475569',
          }}
        >
          <Pin
            className={
              pinned
                ? 'h-3 w-3 fill-current transition-transform duration-200'
                : 'h-3 w-3 rotate-45 opacity-70 transition-transform duration-200'
            }
            strokeWidth={2}
          />
        </button>

        <button
          id="btn-minimize"
          type="button"
          onClick={onMinimize}
          aria-label="Minimizar janela"
          title="Minimizar"
          className="flex h-5 w-5 items-center justify-center rounded-full text-slate-600 transition-all duration-200 hover:bg-slate-900/10 hover:text-slate-900 active:scale-90"
        >
          <Minus className="h-3 w-3" strokeWidth={2.2} />
        </button>

        <button
          id="btn-close"
          type="button"
          onClick={onClose}
          aria-label="Fechar widget"
          title="Fechar"
          className="flex h-5 w-5 items-center justify-center rounded-full text-slate-600 transition-all duration-200 hover:bg-red-500 hover:text-white active:scale-90"
        >
          <X className="h-3 w-3" strokeWidth={2.2} />
        </button>
      </div>
    </header>
  );
}
