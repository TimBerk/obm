import React from 'react'
import { TEMPLATES } from '../data'

/**
 * Modal for selecting a canvas template.
 *
 * @param {{ onPick: (tpl) => void, onClose: () => void }} props
 */
export default function TemplateModal({ onPick, onClose }) {
  const handleOverlay = e => { if (e.target === e.currentTarget) onClose() }

  return (
    <div className="overlay" onClick={handleOverlay} role="dialog" aria-modal="true" aria-label="Выбор шаблона">
      <div className="modal">
        <div className="modal-head">
          <div>
            <div className="modal-title">📋 Выберите шаблон</div>
            <div className="modal-sub">Шаблон заполнит холст примерами карточек</div>
          </div>
          <button className="btn btn-ghost btn-icon" onClick={onClose} aria-label="Закрыть">✕</button>
        </div>
        <div className="modal-body">
          <div className="tpl-grid">
            {TEMPLATES.map(t => (
              <button key={t.id} className="tpl-card" onClick={() => onPick(t)}>
                <div className="tpl-ico" aria-hidden="true">{t.icon}</div>
                <div className="tpl-name">{t.name}</div>
                <div className="tpl-desc">{t.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
