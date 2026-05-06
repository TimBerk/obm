# Skill: React Architecture

## Компонентная модель

Проект использует **функциональные компоненты** без классов. Все компоненты — чистые функции + хуки.

### Иерархия компонентов

```
App
├── Topbar
├── .obm-grid
│   └── CanvasBlock × 7
│       └── SortableCard × N
│           └── StickyCard
│               └── TextArea
├── .obm-bottom
│   └── CanvasBlock × 2
├── TemplateModal (условно)
├── ExportModal (условно)
└── ExportSurface (всегда, скрыт)
```

### Barrel exports

Все компоненты экспортируются через `src/components/index.js`:
```js
export { default as Topbar }        from './Topbar'
export { default as CanvasBlock }   from './CanvasBlock'
export { default as ExportSurface } from './ExportSurface'
export { default as ExportModal }   from './ExportModal'
export { default as TemplateModal } from './TemplateModal'
```

Аналогично `src/store/index.js`:
```js
export { useCanvasStore } from './canvasStore'
export { useUIStore }     from './uiStore'
```

## Паттерны хуков

### Подписка на часть store (без лишних ре-рендеров)
```js
// ✅ Правильно — подписка только на нужный кусок
const cards = useCanvasStore(s => s.cv.blocks[blockKey] || [])

// ❌ Неправильно — ре-рендер при любом изменении store
const store = useCanvasStore()
```

### Локальный state для input
```js
// Карточка держит локальный text для responsive UI
// Синхронизирует со store только onBlur
const [text, setText] = useState(card.text)
useEffect(() => setText(card.text), [card.text])
const handleBlur = () => { if (text !== card.text) updateCard(...) }
```

## Добавление нового компонента

1. Создать `src/components/MyComponent.jsx`
2. Экспортировать default
3. Добавить в `src/components/index.js`
4. Импортировать в нужном месте через barrel: `import { MyComponent } from '../components'`
