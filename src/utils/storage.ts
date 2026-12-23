import type { TabId, Task } from '../types/task';
import { TAB_ORDER, createSeedTasks } from '../config/tabs';

const TASKS_STORAGE_KEY = 'fichario-widget:tasks:v1';
const ACTIVE_TAB_STORAGE_KEY = 'fichario-widget:active-tab:v1';

export function loadTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(TASKS_STORAGE_KEY);
    if (raw === null) {
      return createSeedTasks();
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return createSeedTasks();
    }
    return parsed.filter(
      (item): item is Task =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as Task).id === 'string' &&
        typeof (item as Task).title === 'string' &&
        typeof (item as Task).done === 'boolean' &&
        TAB_ORDER.includes((item as Task).category) &&
        typeof (item as Task).createdAt === 'number',
    );
  } catch {
    return createSeedTasks();
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function loadActiveTab(): TabId {
  try {
    const stored = window.localStorage.getItem(ACTIVE_TAB_STORAGE_KEY) as TabId | null;
    if (stored && TAB_ORDER.includes(stored)) {
      return stored;
    }
  } catch {
    // Fallback to default tab
  }
  return 'alta';
}

export function saveActiveTab(tab: TabId): void {
  try {
    window.localStorage.setItem(ACTIVE_TAB_STORAGE_KEY, tab);
  } catch {
    // Ignore storage failures
  }
}

export function createTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
