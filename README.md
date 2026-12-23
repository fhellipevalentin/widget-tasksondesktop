# Fichário de Tarefas — Desktop Widget

Widget leve e discreto de tarefas para Windows inspirado em um fichário físico com abas coloridas. Construído com **Tauri v2**, **React**, **TypeScript**, **Tailwind CSS v4** e **Framer Motion**.

## Aparência

<img width="536" height="500" alt="image" src="https://github.com/user-attachments/assets/91a368a3-db93-41f7-95e5-11d2eccd1f2a" />

## Recursos

- **Janela flutuante sem bordas (`tauri.conf.json`):** `decorations: false`, `transparent: true`, `shadow: false` (sombra suave via CSS), tamanho inicial `380x500 px` e redimensionável.
- **Barra de arrasto discreta:** `data-tauri-drag-region` no topo com botões minimalistas para **fixar no topo (`alwaysOnTop`)**, **minimizar** e **fechar**.
- **Abas coloridas conectadas à folha:**
  - **Alta Relevância** (`#ef4444` / fundo `#fef2f2`)
  - **Baixa Relevância** (`#f59e0b` / fundo `#fffbeb`)
  - **Opcionais** (`#3b82f6` / fundo `#eff6ff`)
  - **Sugestões** (`#10b981` / fundo `#ecfdf5`)
- **Animações fluidas:** transição direcional ao alternar entre abas, checkmark SVG animado, reordenação suave das concluídas e remoção animada.
- **Persistência local:** tarefas e aba ativa salvas automaticamente em `localStorage`.
- **Atalhos de teclado:**
  - `Ctrl+1` a `Ctrl+4`: alterna entre as abas.
  - `Ctrl+N`: foca o campo de nova tarefa.
  - Duplo clique em uma tarefa: edição rápida inline (`Enter` salva, `Esc` cancela).

## Estrutura

```text
├── src/
│   ├── components/
│   │   ├── FolderTabs.tsx   # Abas físicas coloridas conectadas à folha
│   │   ├── TaskItem.tsx     # Item com checkbox animado, edição inline e exclusão
│   │   ├── TaskSheet.tsx    # Folha pastel, progresso, input e transições
│   │   └── TitleBar.tsx     # Barra de arrasto e controles da janela
│   ├── config/tabs.ts       # Paleta das abas e tarefas iniciais
│   ├── types/task.ts        # Tipos TabId, Task e TabTheme
│   ├── utils/storage.ts     # Persistência em localStorage
│   ├── utils/windowControls.ts # Wrappers seguros da API de janela do Tauri v2
│   └── App.tsx
└── src-tauri/
    ├── capabilities/default.json # Permissões (arrastar, fixar, minimizar, fechar)
    ├── icons/                    # Ícones gerados para Windows/macOS/Linux
    ├── src/lib.rs
    ├── src/main.rs
    ├── Cargo.toml
    └── tauri.conf.json
```

## Como executar no Windows

### Pré-requisitos
- Node.js 18+
- Rust (via `rustup`) e Build Tools do Visual Studio (C++)
- WebView2 (já presente no Windows 10/11)

### Desenvolvimento
```bash
npm install
npm run tauri dev
```

### Build de produção (Windows)
```bash
npm run tauri build
```

> Também é possível rodar apenas o frontend no navegador com `npm run dev` (os controles de janela do Tauri funcionam com fallback seguro fora do desktop).
