import React, { useState, useEffect } from 'react'
import { useCanvasStore } from '../store'

/**
 * Sticky top navigation bar.
 * Contains: logo, editable title, undo/redo, template picker, export, theme toggle.
 *
 * @param {{ onExport: () => void, onTemplates: () => void, theme: string, onTheme: () => void }} props
 */
export default function Topbar({ onExport, onTemplates, theme, onTheme }) {
  const cv       = useCanvasStore(s => s.cv)
  const setTitle = useCanvasStore(s => s.setTitle)
  const undo     = useCanvasStore(s => s.undo)
  const redo     = useCanvasStore(s => s.redo)
  const canUndo  = useCanvasStore(s => s.hist.length > 0)
  const canRedo  = useCanvasStore(s => s.fut.length > 0)

  const [localTitle, setLocalTitle] = useState(cv.title)
  useEffect(() => setLocalTitle(cv.title), [cv.title])

  const commitTitle = () => setTitle(localTitle)

  return (
    <header className="topbar">
      {/* Logo */}
      <div className="logo" aria-label="OBM Editor">
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <rect x="2"  y="2"  width="10" height="10" rx="2" fill="currentColor" opacity=".85"/>
          <rect x="14" y="2"  width="10" height="4"  rx="1.5" fill="currentColor" opacity=".55"/>
          <rect x="14" y="8"  width="10" height="4"  rx="1.5" fill="currentColor" opacity=".55"/>
          <rect x="2"  y="14" width="22" height="10" rx="2" fill="currentColor" opacity=".3"/>
        </svg>
        OBM Editor
      </div>

      <div className="divider" aria-hidden="true" />

      {/* Editable title */}
      <input
        className="title-input"
        value={localTitle}
        onChange={e => setLocalTitle(e.target.value)}
        onBlur={commitTitle}
        onKeyDown={e => e.key === 'Enter' && e.target.blur()}
        placeholder="Название холста"
        maxLength={80}
        aria-label="Название холста"
      />

      <div className="actions">
        {/* Undo / Redo */}
        <button
          className="btn btn-ghost btn-icon"
          onClick={undo}
          disabled={!canUndo}
          title="Отменить (Ctrl+Z)"
          aria-label="Отменить"
          style={{ opacity: canUndo ? 1 : 0.3 }}
        >↩</button>
        <button
          className="btn btn-ghost btn-icon"
          onClick={redo}
          disabled={!canRedo}
          title="Повторить (Ctrl+Y)"
          aria-label="Повторить"
          style={{ opacity: canRedo ? 1 : 0.3 }}
        >↪</button>

        <div className="divider" aria-hidden="true" />

        <button className="btn btn-outline btn-sm" onClick={onTemplates}>📋 Шаблоны</button>
        <button className="btn btn-primary btn-sm" onClick={onExport}>⬇ Экспорт</button>

        <div className="divider" aria-hidden="true" />

        <button
          className="btn btn-ghost btn-icon"
          onClick={onTheme}
          title="Сменить тему"
          aria-label={`Переключить на ${theme === 'light' ? 'тёмную' : 'светлую'} тему`}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
    </header>
  )
}
