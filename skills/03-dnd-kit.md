# Skill: Drag & Drop с @dnd-kit

## Установка

```bash
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
```

## Архитектура в CanvasBlock.jsx

```
DndContext (onDragEnd)
  └── SortableContext (items=cardIds, verticalListSortingStrategy)
        └── SortableCard (useSortable)
              └── StickyCard (dragHandleRef, dragHandleProps)
```

## SortableCard — обёртка

```jsx
function SortableCard({ card, blockKey }) {
  const {
    attributes, listeners,
    setNodeRef, setActivatorNodeRef,
    transform, transition, isDragging,
  } = useSortable({ id: card.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.45 : 1,
    zIndex:  isDragging ? 10 : undefined,
  }

  return (
    <div ref={setNodeRef} style={style}>
      <StickyCard
        card={card}
        blockKey={blockKey}
        dragHandleRef={setActivatorNodeRef}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
    </div>
  )
}
```

## StickyCard — drag handle

```jsx
<span
  ref={dragHandleRef}           // setActivatorNodeRef
  className="card-grip"
  {...(dragHandleProps || {})}  // attributes + listeners
>⠿</span>
```

CSS для handle:
```css
.card-grip {
  cursor: grab;
  touch-action: none;   /* обязательно для touch-устройств */
  user-select: none;    /* предотвращает выделение текста при drag */
  opacity: 0.35;
}
.card-grip:active { cursor: grabbing; }
```

## Sensor с порогом активации

```js
const sensors = useSensors(
  useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  // 5px — исключает случайный drag при клике на handle
)
```

## Обработчик dragEnd

```js
const handleDragEnd = ({ active, over }) => {
  if (!over || active.id === over.id) return
  const oldIdx = cards.findIndex(c => c.id === active.id)
  const newIdx = cards.findIndex(c => c.id === over.id)
  if (oldIdx !== -1 && newIdx !== -1) {
    reorderCards(bd.key, arrayMove(cards, oldIdx, newIdx))
  }
}
```

## Частые ошибки

| Ошибка                                  | Решение                                          |
|-----------------------------------------|--------------------------------------------------|
| Drag не активируется                    | Проверь `touch-action: none` на handle           |
| Карточка телепортируется                | Проверь `CSS.Transform.toString(transform)`      |
| Случайный drag при клике                | Добавь `activationConstraint: { distance: 5 }`   |
| Handle не работает отдельно от карточки | Используй `setActivatorNodeRef`, не `setNodeRef` |
