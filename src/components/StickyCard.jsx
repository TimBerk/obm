import React, { useState, useEffect } from 'react'
import TextArea from './TextArea'
import { useCanvasStore } from '../store'

/**
 * Single editable sticky card.
 *
 * @param {{
 *   card: import('../types/canvas').StickyCard,
 *   blockKey: string,
 *   dragHandleRef?: React.Ref,
 *   dragHandleProps?: object
 * }} props
 */
export default function StickyCard({ card, blockKey, dragHandleRef, dragHandleProps }) {
  const [text, setText] = useState(card.text)
  const updateCard = useCanvasStore(s => s.updateCard)
  const deleteCard = useCanvasStore(s => s.deleteCard)

  useEffect(() => setText(card.text), [card.text])

  const handleBlur = () => {
    if (text !== card.text) updateCard(blockKey, card.id, text)
    if (!text.trim()) deleteCard(blockKey, card.id)
  }

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.target.blur() }
    if (e.key === 'Backspace' && !text) deleteCard(blockKey, card.id)
  }

  return (
    <div className="card">
      {/* Drag handle — attached to dnd-kit via ref + props */}
      <span
        ref={dragHandleRef}
        className="card-grip"
        aria-label="Перетащить карточку"
        title="Перетащить"
        {...(dragHandleProps || {})}
      >⠿</span>

      <TextArea
        value={text}
        onChange={setText}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        placeholder="Введите текст…"
      />

      <button
        className="card-del"
        onMouseDown={e => { e.preventDefault(); deleteCard(blockKey, card.id) }}
        aria-label="Удалить карточку"
        title="Удалить"
      >✕</button>
    </div>
  )
}
