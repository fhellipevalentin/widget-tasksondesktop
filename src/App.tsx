import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FolderTabs } from './components/FolderTabs';
import { TaskSheet } from './components/TaskSheet';
import { TitleBar } from './components/TitleBar';
import { TAB_CONFIG, TAB_ORDER } from './config/tabs';
import type { TabId, Task } from './types/task';
import {
  createTaskId,
  loadActiveTab,
  loadTasks,
  saveActiveTab,
  saveTasks,
} from './utils/storage';
import {
  closeWidget,
  getInitialAlwaysOnTop,
  minimizeWidget,
  setAlwaysOnTop,
} from './utils/windowControls';

export function App() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [activeTab, setActiveTab] = useState<TabId>(() => loadActiveTab());
  const [direction, setDirection] = useState(0);
  const [pinned, setPinned] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const theme = TAB_CONFIG[activeTab];

  // Sincroniza estado inicial de alwaysOnTop quando rodando dentro do Tauri
  useEffect(() => {
    void getInitialAlwaysOnTop().then(setPinned);
  }, []);

  // Persiste tarefas e aba ativa localmente
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    saveActiveTab(activeTab);
  }, [activeTab]);

  const handleSelectTab = useCallback(
    (nextTab: TabId) => {
      if (nextTab === activeTab) return;
      const currentIndex = TAB_ORDER.indexOf(activeTab);
      const nextIndex = TAB_ORDER.indexOf(nextTab);
      setDirection(nextIndex > currentIndex ? 1 : -1);
      setActiveTab(nextTab);
    },
    [activeTab],
  );

  // Atalhos rápidos de teclado (Ctrl+1..4 para trocar abas, Ctrl+N para nova tarefa)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const digitIndex = ['1', '2', '3', '4'].indexOf(e.key);
      if (digitIndex !== -1) {
        e.preventDefault();
        handleSelectTab(TAB_ORDER[digitIndex]);
      } else if (e.key.toLowerCase() === 'n') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSelectTab]);

  const pendingCounts = useMemo(() => {
    const counts: Record<TabId, number> = {
      alta: 0,
      baixa: 0,
      opcional: 0,
      sugestoes: 0,
    };
    for (const task of tasks) {
      if (!task.done) {
        counts[task.category] += 1;
      }
    }
    return counts;
  }, [tasks]);

  const activeTasks = useMemo(
    () => tasks.filter((task) => task.category === activeTab),
    [tasks, activeTab],
  );

  const handleTogglePin = async () => {
    const next = !pinned;
    setPinned(next);
    await setAlwaysOnTop(next);
  };

  const handleAddTask = (title: string) => {
    const newTask: Task = {
      id: createTaskId(),
      title,
      done: false,
      category: activeTab,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleRenameTask = (id: string, title: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, title } : task)),
    );
  };

  const handleClearCompleted = () => {
    setTasks((prev) =>
      prev.filter((task) => !(task.category === activeTab && task.done)),
    );
  };

  return (
    <main className="flex h-full w-full flex-col p-2.5">
      <div className="binder-shadow flex min-h-0 flex-1 flex-col">
        <TitleBar
          theme={theme}
          pinned={pinned}
          onTogglePin={() => {
            void handleTogglePin();
          }}
          onMinimize={() => {
            void minimizeWidget();
          }}
          onClose={() => {
            void closeWidget();
          }}
        />

        <FolderTabs
          activeTab={activeTab}
          pendingCounts={pendingCounts}
          onSelectTab={handleSelectTab}
        />

        <TaskSheet
          activeTab={activeTab}
          direction={direction}
          theme={theme}
          tasks={activeTasks}
          inputRef={inputRef}
          onAddTask={handleAddTask}
          onToggleTask={handleToggleTask}
          onDeleteTask={handleDeleteTask}
          onRenameTask={handleRenameTask}
          onClearCompleted={handleClearCompleted}
        />
      </div>
    </main>
  );
}

export default App;
