import { isTauri } from '@tauri-apps/api/core';
import { getCurrentWindow } from '@tauri-apps/api/window';

export const runningInTauri = (): boolean => {
  try {
    return isTauri();
  } catch {
    return false;
  }
};

export async function getInitialAlwaysOnTop(): Promise<boolean> {
  if (!runningInTauri()) return false;
  try {
    return await getCurrentWindow().isAlwaysOnTop();
  } catch {
    return false;
  }
}

export async function setAlwaysOnTop(pinned: boolean): Promise<void> {
  if (!runningInTauri()) return;
  try {
    await getCurrentWindow().setAlwaysOnTop(pinned);
  } catch (err) {
    console.warn('Não foi possível alterar alwaysOnTop:', err);
  }
}

export async function minimizeWidget(): Promise<void> {
  if (!runningInTauri()) return;
  try {
    await getCurrentWindow().minimize();
  } catch (err) {
    console.warn('Não foi possível minimizar a janela:', err);
  }
}

export async function closeWidget(): Promise<void> {
  if (!runningInTauri()) return;
  try {
    await getCurrentWindow().close();
  } catch (err) {
    console.warn('Não foi possível fechar a janela:', err);
  }
}
