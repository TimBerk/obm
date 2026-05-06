# Skill: Zustand State Management

## Архитектура store

Два независимых store: `canvasStore` (данные) и `uiStore` (интерфейс).

## canvasStore — undo/redo через snap()

```js
// utils/canvas.js
export function snap(get, nextCv) {
  const { cv, hist } = get()
  return {
    cv:   nextCv,
    hist: [...hist.slice(-49), cv],  // макс 50 шагов
    fut:  [],                         // redo сбрасывается при новом действии
  }
}
```

Каждое изменение canvas должно идти через `snap()`:
```js
// ПРАВИЛЬНО
set(snap(get, { ...cv, blocks, ts: Date.now() }))

// НЕПРАВИЛЬНО — ломает undo
set({ cv: { ...cv, blocks } })
```

## reorderCards — специально для D&D

```js
reorderCards: (key, newCards) => {
  const cv = get().cv
  const blocks = { ...cv.blocks, [key]: newCards }
  set(snap(get, { ...cv, blocks, ts: Date.now() }))
},
```

Вызывается из `CanvasBlock.jsx` после `arrayMove()` из dnd-kit:
```js
const handleDragEnd = ({ active, over }) => {
  if (!over || active.id === over.id) return
  const oldIdx = cards.findIndex(c => c.id === active.id)
  const newIdx = cards.findIndex(c => c.id === over.id)
  reorderCards(bd.key, arrayMove(cards, oldIdx, newIdx))
}
```

## uiStore — без persist

```js
export const useUIStore = create((set) => ({
  theme:        'light',
  showTemplate: false,
  showExport:   false,
  toggleTheme:       () => set(s => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
  setShowTemplate:   (v) => set({ showTemplate: v }),
  setShowExport:     (v) => set({ showExport: v }),
}))
```

> **Важно**: localStorage и sessionStorage недоступны в sandbox-iframe.
> Используй только in-memory state.

## Тема и data-theme

```js
// App.jsx — синхронизация theme → data-theme на <html>
const theme = useUIStore(s => s.theme)
useEffect(() => {
  document.documentElement.setAttribute('data-theme', theme)
}, [theme])
```
