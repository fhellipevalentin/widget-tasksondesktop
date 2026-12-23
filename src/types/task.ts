export type TabId = 'alta' | 'baixa' | 'opcional' | 'sugestoes';

export interface Task {
  id: string;
  title: string;
  done: boolean;
  category: TabId;
  createdAt: number;
}

export interface TabTheme {
  id: TabId;
  label: string;
  shortLabel: string;
  subtitle: string;
  placeholder: string;
  emptyTitle: string;
  emptyHint: string;
  /** Primary color used on the folder tab */
  tabColor: string;
  /** Slightly darker shade on inactive hover */
  tabHover: string;
  /** Pastel background for the connected sheet and active tab body */
  sheetBg: string;
  /** Soft border around the sheet and active tab */
  border: string;
  /** Accent color for focus rings, checkboxes, and progress bar */
  accent: string;
  /** Soft translucent badge/tint background */
  tint: string;
  /** High-contrast heading ink */
  ink: string;
  /** Muted secondary text ink */
  mutedInk: string;
  /** Very subtle ruled paper line color */
  rule: string;
  /** Scrollbar thumb tint */
  scroll: string;
}
