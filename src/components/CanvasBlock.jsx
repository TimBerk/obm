import React from 'react'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import StickyCard from './StickyCard'
import { useCanvasStore } from '../store'

/**
 * Sortable wrapper around StickyCard.
 * Provides drag handle and transform styles via dnd-kit.
 */
function SortableCard({ card, blockKey }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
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

/**
 * One of the 9 OBM blocks with sortable drag & drop support.
 *
 * @param {{ bd: import('../types/canvas').BlockDef }} props
 */
export default function CanvasBlock({ bd }) {
  const cards        = useCanvasStore(s => s.cv.blocks[bd.key] || [])
  const addCard      = useCanvasStore(s => s.addCard)
  const reorderCards = useCanvasStore(s => s.reorderCards)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const handleDragEnd = ({ active, over }) => {
    if (!over || active.id === over.id) return
    const oldIdx = cards.findIndex(c => c.id === active.id)
    const newIdx = cards.findIndex(c => c.id === over.id)
    if (oldIdx !== -1 && newIdx !== -1) {
      reorderCards(bd.key, arrayMove(cards, oldIdx, newIdx))
    }
  }

  return (
    <div className={`block ${bd.cls}`}>
      <div className="block-head">
        <div className="block-head-l">
          <span className="block-emoji" aria-hidden="true">{bd.emoji}</span>
          <span className="block-name">{bd.name}</span>
        </div>
        <button
          className="block-add"
          onClick={() => addCard(bd.key)}
          aria-label={`Добавить карточку в блок «${bd.name}»`}
          title="Добавить карточку"
        >+</button>
      </div>

      <div className="block-body">
        {cards.length === 0 ? (
          <div className="empty">
            <div className="empty-ico" aria-hidden="true">{bd.emoji}</div>
            <div className="empty-txt">{bd.hint}</div>
            <button className="empty-btn" onClick={() => addCard(bd.key)}>
              + Добавить
            </button>
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={cards.map(c => c.id)}
              strategy={verticalListSortingStrategy}
            >
              {cards.map(c => (
                <SortableCard key={c.id} card={c} blockKey={bd.key} />
              ))}
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  )
}
