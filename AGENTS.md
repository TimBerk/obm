# OBM Editor — AGENTS.md

## Проект

| Параметр | Значение |
|----------|---------|
| Название | OBM Editor |
| Описание | Интерактивный редактор Open Business Model Canvas |
| Методология | Остервальдер & Пинье |
| Стек | React 18 + Vite 5 + Zustand 4 + dnd-kit 6 |
| Язык | JavaScript (JSDoc-типы, без TypeScript) |
| Dev-порт | 3000 |
| Node.js | 20+ |

---

## Структура проекта

```
obm-editor/
├── src/
│   ├── App.jsx                  # Корень: layout, модалки, горячие клавиши
│   ├── main.jsx                 # ReactDOM.createRoot
│   ├── data.js                  # BLOCKS[], TEMPLATES{}, BLOCK_BG, BLOCK_BC
│   ├── styles.css               # CSS-переменные, темы, все компоненты
│   │
│   ├── components/
│   │   ├── index.js             # barrel export
│   │   ├── TextArea.jsx         # auto-resize textarea
│   │   ├── StickyCard.jsx       # карточка (edit/delete/drag-handle)
│   │   ├── CanvasBlock.jsx      # блок OBM + DndContext + SortableContext
│   │   ├── ExportSurface.jsx    # скрытый 1920×1080 слой для html-to-image
│   │   ├── Topbar.jsx           # шапка: заголовок, undo/redo, кнопки
│   │   ├── TemplateModal.jsx    # выбор шаблона
│   │   └── ExportModal.jsx      # PNG / PDF экспорт
│   │
│   ├── store/
│   │   ├── index.js             # barrel export
│   │   ├── canvasStore.js       # CRUD карточек, reorderCards, undo/redo
│   │   └── uiStore.js           # theme ('light'|'dark'), modals
│   │
│   ├── types/
│   │   └── canvas.js            # @typedef Canvas, StickyCard, BlockDef
│   │
│   └── utils/
│       ├── uid.js               # nanoid-like ID генератор
│       ├── canvas.js            # mkCard(), mkCanvas(), snap() для undo
│       └── export.js            # captureCanvas(theme), exportPng, exportPdf
│
├── AGENTS.md                    # этот файл
├── Makefile                     # команды разработки и Docker
├── Dockerfile                   # multi-stage: deps → builder → nginx runner
├── docker-compose.yml           # сервис на порту 3000
├── .dockerignore
├── .gitignore
├── index.html
├── vite.config.js
└── package.json
```

---

## Типы данных (JSDoc)

```js
/**
 * @typedef {Object} StickyCard
 * @property {string} id       - уникальный ID (uid())
 * @property {string} text     - текст карточки
 */

/**
 * @typedef {Object} Canvas
 * @property {string} title               - название холста
 * @property {number} ts                  - timestamp последнего изменения
 * @property {Object.<string, StickyCard[]>} blocks  - ключ → массив карточек
 */

/**
 * @typedef {Object} BlockDef
 * @property {string} key    - уникальный ключ блока (camelCase)
 * @property {string} name   - отображаемое название
 * @property {string} emoji  - иконка
 * @property {string} hint   - подсказка для пустого состояния
 * @property {string} cls    - CSS-класс позиционирования в grid
 */
```

---

## 9 блоков OBM Canvas

| key                     | name                     | grid-позиция    |
|-------------------------|--------------------------|-----------------|
| `keyPartners`           | Ключевые партнёры        | col 1, rows 1-2 |
| `keyActivities`         | Ключевые активности      | col 2, row 1    |
| `valuePropositions`     | Ценностные предложения   | col 3, rows 1-2 |
| `customerRelationships` | Отношения с клиентами    | col 4, row 1    |
| `customerSegments`      | Потребительские сегменты | col 5, rows 1-2 |
| `keyResources`          | Ключевые ресурсы         | col 2, row 2    |
| `channels`              | Каналы поставки          | col 4, row 2    |
| `costStructure`         | Структура затрат         | col 1-2 bottom  |
| `revenueStreams`        | Источники доходов        | col 3-5 bottom  |

---

## Zustand Stores

### canvasStore

```js
// state
cv: Canvas          // текущий холст
hist: Canvas[]      // история для undo (макс 50)
fut: Canvas[]       // стек для redo

// actions
load(cv)                          // загрузить холст (шаблон/восстановление)
setTitle(title)                   // переименовать холст
addCard(blockKey, text?)          // добавить карточку
updateCard(blockKey, id, text)    // обновить текст
deleteCard(blockKey, id)          // удалить карточку
reorderCards(blockKey, newCards)  // сохранить новый порядок после D&D
undo()                            // отменить
redo()                            // повторить
```

### uiStore

```js
// state
theme: 'light' | 'dark'    // текущая тема
showTemplate: boolean       // видимость модалки шаблонов
showExport: boolean         // видимость модалки экспорта

// actions
toggleTheme()
setShowTemplate(v)
setShowExport(v)
```

---

## Drag & Drop (dnd-kit)

Реализован в `CanvasBlock.jsx`:

```
CanvasBlock
  └── DndContext (onDragEnd → reorderCards)
        └── SortableContext (items = card ids, verticalListSortingStrategy)
              └── SortableCard (useSortable)
                    └── StickyCard (dragHandleRef, dragHandleProps)
```

- **Sensor**: `PointerSensor` с `activationConstraint: { distance: 5 }`
- **Handle**: span `.card-grip` с `touch-action: none`
- `dragHandleRef` → `setActivatorNodeRef`, `dragHandleProps` → `{ ...attributes, ...listeners }`

---

## Export

```js
// utils/export.js

captureCanvas(theme: 'light'|'dark'): Promise<string>
// 1. Находит #obm-export-surface
// 2. Устанавливает visibility:visible, opacity:1, zIndex:9999
// 3. Ждёт document.fonts.ready
// 4. Двойной вызов toPng() — первый прогревает кеш шрифтов
// 5. Возвращает dataUrl, скрывает элемент обратно

exportPng(title, theme)   // скачивает .png
exportPdf(title, theme)   // jsPDF A4 landscape, вставляет png
```

**`ExportSurface`** получает `theme` пропом и применяет:
- `BLOCK_BG` / `BLOCK_BG_DARK` — фон блоков
- `BLOCK_BC` / `BLOCK_BC_DARK` — бордер блоков
- Карточки: `rgba(255,255,255,0.88)` (light) / `rgba(255,255,255,0.07)` (dark)

---

## Темизация

CSS-переменные в `styles.css`:

```css
:root {               /* светлая тема */
  --bg: #f5f4f0;
  --surface: #ffffff;
  --text: #28251d;
  --muted: #7a7974;
  --faint: #bab9b4;
  --border: rgba(0,0,0,0.1);
  --primary: #01696f;
  --radius: 8px;
  --tr: 180ms ease;
}
[data-theme="dark"] { /* тёмная тема */
  --bg: #141312;
  --surface: #1c1b19;
  --text: #cdccca;
  --muted: #797876;
  --faint: #5a5957;
  --border: rgba(255,255,255,0.08);
  --primary: #4f98a3;
}
```

Тема хранится в `uiStore.theme`, применяется как `data-theme` на `<html>`.

---

## Горячие клавиши (App.jsx)

| Сочетание | Действие |
|-----------|---------|
| `Ctrl+Z` | `canvasStore.undo()` |
| `Ctrl+Y` | `canvasStore.redo()` |
| `Ctrl+E` | `uiStore.setShowExport(true)` |
| `Escape` | закрыть открытую модалку |

---

## Makefile

```bash
make dev             # vite dev → :3000
make build           # vite build → /dist
make preview         # preview /dist → :3000
make install         # npm install
make docker-up       # docker compose up --build -d → :3000
make docker-down     # docker compose down
make docker-rebuild  # down + build --no-cache + up
make docker-logs     # docker compose logs -f
make clean           # rm -rf dist node_modules
make help            # показать все команды
```

---

## Docker

```dockerfile
# deps    — npm ci (кешируется до изменения package-lock.json)
# builder — vite build (~4-5 сек)
# runner  — nginx:1.27-alpine (только /dist)
```

Порт: `3000` (проксируется nginx на 80 внутри контейнера).

---

## Правила для агента

1. **Не переименовывай** `obm-export-surface` — это ID ищется в `export.js`
2. **Не добавляй localStorage** — iframe-sandbox блокирует; используй in-memory
3. **При добавлении нового блока** — обновляй `data.js` (BLOCKS[]) и `ExportSurface.jsx` (TOP7/BOT2)
4. **Экспорт всегда получает `theme`** — не убирай проп из `<ExportSurface>` и `ExportModal`
5. **Новые карточки** — создавай через `mkCard()` из `utils/canvas.js`
6. **Все изменения canvas** — через `snap()` для сохранения undo-истории
7. **CSS** — все отступы/размеры через CSS-переменные (`--radius`, `--tr`, `--primary` и т.д.)
8. **Drag handle** — `touch-action: none` и `user-select: none` обязательны на `.card-grip`

---

## Часто используемые паттерны

### Добавить новый тип модалки
```js
// uiStore.js — добавить флаг
showMyModal: false,
setShowMyModal: (v) => set({ showMyModal: v }),

// App.jsx — подключить
const showMyModal = useUIStore(s => s.showMyModal)
// + <MyModal onClose={() => setShowMyModal(false)} />
```

### Добавить новое действие в store
```js
// canvasStore.js
myAction: (key, payload) => {
  const cv = get().cv
  const blocks = { ...cv.blocks, [key]: /* новый массив */ }
  set(snap(get, { ...cv, blocks, ts: Date.now() }))
},
```

### Читать текущую тему в компоненте
```js
import { useUIStore } from '../store'
const theme = useUIStore(s => s.theme)  // 'light' | 'dark'
```
