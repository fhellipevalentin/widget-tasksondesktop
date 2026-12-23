import { type CSSProperties, type FormEvent, type RefObject, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Plus, Sparkles } from 'lucide-react';
import type { TabId, TabTheme, Task } from '../types/task';
import { TaskItem } from './TaskItem';

interface TaskSheetProps {
  activeTab: TabId;
  direction: number;
  theme: TabTheme;
  tasks: Task[];
  inputRef: RefObject<HTMLInputElement | null>;
  onAddTask: (title: string) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onRenameTask: (id: string, title: string) => void;
  onClearCompleted: () => void;
}

const sheetVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 16 : -16,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -16 : 16,
  }),
};

export function TaskSheet({
  activeTab,
  direction,
  theme,
  tasks,
  inputRef,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onRenameTask,
  onClearCompleted,
}: TaskSheetProps) {
  const [newTitle, setNewTitle] = useState('');

  const { sortedTasks, pendingCount, completedCount, progress } = useMemo(() => {
    const pending = tasks.filter((t) => !t.done).sort((a, b) => b.createdAt - a.createdAt);
    const done = tasks.filter((t) => t.done).sort((a, b) => b.createdAt - a.createdAt);
    const total = tasks.length;
    return {
      sortedTasks: [...pending, ...done],
      pendingCount: pending.length,
      completedCount: done.length,
      progress: total > 0 ? Math.round((done.length / total) * 100) : 0,
    };
  }, [tasks]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    onAddTask(trimmed);
    setNewTitle('');
  };

  // Smoothly align top corners with the outer tabs so the folder edge is continuous
  const cornerClasses =
    activeTab === 'alta'
      ? 'rounded-tr-xl rounded-b-2xl rounded-tl-none'
      : activeTab === 'sugestoes'
        ? 'rounded-tl-xl rounded-b-2xl rounded-tr-none'
        : 'rounded-xl rounded-b-2xl';

  const sheetVars = {
    backgroundColor: theme.sheetBg,
    borderColor: theme.border,
    '--sheet-rule': theme.rule,
    '--sheet-scroll': theme.scroll,
    '--sheet-accent': theme.accent,
    '--sheet-tint': theme.tint,
    '--sheet-border': theme.border,
  } as CSSProperties;

  return (
    <section
      id={`panel-${activeTab}`}
      role="tabpanel"
      aria-labelledby={`tab-${activeTab}`}
      style={sheetVars}
      className={[
        'paper-sheet relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden border transition-[background-color,border-color,border-radius] duration-300 ease-out',
        cornerClasses,
      ].join(' ')}
    >
      {/* Cabeçalho da folha e barra de progresso */}
      <div className="shrink-0 px-4 pt-3.5 pb-2">
        <div className="flex items-start justify-between gap-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="min-w-0"
            >
              <h1
                className="truncate text-[15px] font-bold tracking-tight transition-colors duration-300"
                style={{ color: theme.ink }}
              >
                {theme.label}
              </h1>
              <p
                className="truncate text-[11px] font-medium opacity-75 transition-colors duration-300"
                style={{ color: theme.mutedInk }}
              >
                {theme.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {tasks.length > 0 && (
            <span
              className="mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums transition-colors duration-300"
              style={{
                backgroundColor: theme.tint,
                color: theme.mutedInk,
              }}
            >
              {progress}%
            </span>
          )}
        </div>

        {/* Barra de progresso sutil */}
        <div
          className="mt-2.5 h-1 w-full overflow-hidden rounded-full transition-colors duration-300"
          style={{ backgroundColor: theme.tint }}
        >
          <motion.div
            className="h-full rounded-full"
            initial={false}
            animate={{
              width: `${progress}%`,
              backgroundColor: theme.accent,
            }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          />
        </div>

        {/* Campo de adição rápida */}
        <form onSubmit={handleSubmit} className="mt-3 flex items-center gap-1.5">
          <input
            ref={inputRef}
            id="input-new-task"
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={theme.placeholder}
            maxLength={140}
            className="h-9 min-w-0 flex-1 rounded-xl border bg-white/85 px-3 text-[13px] font-medium outline-none backdrop-blur-sm transition-all duration-200 placeholder:text-slate-400 focus:border-[var(--sheet-accent)] focus:bg-white focus:ring-2 focus:ring-[var(--sheet-tint)]"
            style={{
              borderColor: theme.border,
              color: theme.ink,
            }}
          />
          <button
            id="btn-add-task"
            type="submit"
            disabled={!newTitle.trim()}
            aria-label="Adicionar tarefa"
            title="Adicionar (Enter)"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white transition-all duration-200 hover:brightness-95 active:scale-92 disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              backgroundColor: theme.tabColor,
              boxShadow: newTitle.trim() ? `0 3px 10px ${theme.tint}` : undefined,
            }}
          >
            <Plus className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </form>
      </div>

      {/* Lista de tarefas com transição direcional fluida entre abas */}
      <div className="task-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-2.5 py-1.5">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={activeTab}
            custom={direction}
            variants={sheetVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-full flex-col"
          >
            {sortedTasks.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-4 py-10 text-center">
                <div
                  className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-300"
                  style={{
                    backgroundColor: theme.tint,
                    color: theme.accent,
                  }}
                >
                  {activeTab === 'sugestoes' ? (
                    <Sparkles className="h-5 w-5" strokeWidth={1.9} />
                  ) : (
                    <CheckCircle2 className="h-5 w-5" strokeWidth={1.9} />
                  )}
                </div>
                <p className="text-[13px] font-semibold" style={{ color: theme.ink }}>
                  {theme.emptyTitle}
                </p>
                <p
                  className="mt-0.5 text-[11px] opacity-75"
                  style={{ color: theme.mutedInk }}
                >
                  {theme.emptyHint}
                </p>
              </div>
            ) : (
              <ul className="flex flex-col gap-0.5 pb-2">
                <AnimatePresence initial={false}>
                  {sortedTasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      theme={theme}
                      onToggle={onToggleTask}
                      onDelete={onDeleteTask}
                      onRename={onRenameTask}
                    />
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Rodapé discreto */}
      <footer
        className="flex h-8 shrink-0 items-center justify-between border-t px-4 text-[11px] font-medium transition-colors duration-300"
        style={{
          borderColor: theme.border,
          color: theme.mutedInk,
          backgroundColor: 'rgba(255, 255, 255, 0.35)',
        }}
      >
        <span className="tabular-nums opacity-85">
          {pendingCount} {pendingCount === 1 ? 'pendente' : 'pendentes'}
          {completedCount > 0 && ` · ${completedCount} ${completedCount === 1 ? 'feita' : 'feitas'}`}
        </span>

        {completedCount > 0 ? (
          <button
            id="btn-clear-completed"
            type="button"
            onClick={onClearCompleted}
            className="rounded-md px-1.5 py-0.5 text-[11px] font-semibold transition-colors hover:bg-white/70"
            style={{ color: theme.mutedInk }}
          >
            Limpar feitas
          </button>
        ) : (
          <span className="opacity-50">Ctrl+1–4 abas</span>
        )}
      </footer>
    </section>
  );
}
