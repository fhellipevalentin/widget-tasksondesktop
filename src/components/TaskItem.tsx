import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pencil, Trash2 } from 'lucide-react';
import type { TabTheme, Task } from '../types/task';

interface TaskItemProps {
  task: Task;
  theme: TabTheme;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
}

export function TaskItem({
  task,
  theme,
  onToggle,
  onDelete,
  onRename,
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const commitEdit = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== task.title) {
      onRename(task.id, trimmed);
    } else {
      setDraft(task.title);
    }
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setDraft(task.title);
    setIsEditing(false);
  };

  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, y: -8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 18, scale: 0.96, transition: { duration: 0.18, ease: 'easeIn' } }}
      transition={{
        layout: { type: 'spring', stiffness: 460, damping: 34 },
        opacity: { duration: 0.2 },
        y: { type: 'spring', stiffness: 420, damping: 30 },
      }}
      className="group relative flex items-start gap-2.5 rounded-xl px-2.5 py-2 transition-colors duration-150 hover:bg-white/65"
    >
      {/* Checkbox animado */}
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.done ? `Reabrir "${task.title}"` : `Concluir "${task.title}"`}
        aria-pressed={task.done}
        className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[6px] border-[1.5px] transition-all duration-200 active:scale-90"
        style={{
          backgroundColor: task.done ? theme.accent : 'rgba(255,255,255,0.85)',
          borderColor: task.done ? theme.accent : theme.border,
          boxShadow: task.done ? `0 2px 6px ${theme.tint}` : undefined,
        }}
      >
        <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none">
          <motion.path
            d="M3.5 8.5L6.5 11.5L12.5 4.8"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{
              pathLength: task.done ? 1 : 0,
              opacity: task.done ? 1 : 0,
            }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          />
        </svg>
      </button>

      {/* Título ou campo de edição inline */}
      <div className="min-w-0 flex-1">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                commitEdit();
              } else if (e.key === 'Escape') {
                e.preventDefault();
                cancelEdit();
              }
            }}
            className="w-full rounded-md bg-white px-1.5 py-0.5 text-[13px] font-medium leading-snug outline-none ring-1"
            style={{
              color: theme.ink,
              boxShadow: `0 0 0 2px ${theme.tint}`,
            }}
          />
        ) : (
          <span
            onDoubleClick={() => {
              setDraft(task.title);
              setIsEditing(true);
            }}
            title="Clique duas vezes para editar"
            className={[
              'block select-text break-words text-[13px] font-medium leading-snug transition-all duration-250',
              task.done ? 'line-through opacity-50' : 'opacity-95',
            ].join(' ')}
            style={{ color: theme.ink }}
          >
            {task.title}
          </span>
        )}
      </div>

      {/* Ações rápidas ao passar o mouse */}
      {!isEditing && (
        <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity duration-150 focus-within:opacity-100 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => {
              setDraft(task.title);
              setIsEditing(true);
            }}
            aria-label={`Editar "${task.title}"`}
            title="Editar"
            className="flex h-6 w-6 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-white hover:text-slate-800"
          >
            <Pencil className="h-3 w-3" strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            aria-label={`Excluir "${task.title}"`}
            title="Excluir"
            className="flex h-6 w-6 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-red-500/15 hover:text-red-600"
          >
            <Trash2 className="h-3 w-3" strokeWidth={2} />
          </button>
        </div>
      )}
    </motion.li>
  );
}
