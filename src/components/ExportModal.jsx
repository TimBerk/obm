import React, { useState } from 'react'
import { useCanvasStore, useUIStore } from '../store'
import { exportPng, exportPdf } from '../utils/export'

/**
 * Modal with PNG / PDF export options.
 * Passes the current theme to the export utilities so dark mode
 * produces a dark-background export.
 *
 * @param {{ onClose: () => void }} props
 */
export default function ExportModal({ onClose }) {
  const cv    = useCanvasStore(s => s.cv)
  const theme = useUIStore(s => s.theme)

  const [busy, setBusy] = useState(false)
  const [ok,   setOk]   = useState(null)
  const [err,  setErr]  = useState(null)

  const run = async (type) => {
    setBusy(true); setOk(null); setErr(null)
    try {
      if (type === 'png') {
        await exportPng(cv.title, theme)
        setOk('✅ PNG успешно сохранён')
      } else {
        await exportPdf(cv.title, theme)
        setOk('✅ PDF успешно сохранён')
      }
    } catch (e) {
      console.error('[ExportModal]', e)
      setErr('Ошибка: ' + (e.message || String(e)))
    } finally {
      setBusy(false)
    }
  }

  const handleOverlay = e => { if (e.target === e.currentTarget) onClose() }

  return (
    <div className="overlay" onClick={handleOverlay} role="dialog" aria-modal="true" aria-label="Экспорт холста">
      <div className="modal">
        <div className="modal-head">
          <div>
            <div className="modal-title">📤 Экспорт холста</div>
            <div className="modal-sub">{cv.title} · {theme === 'dark' ? '🌙 тёмная тема' : '☀️ светлая тема'}</div>
          </div>
          <button className="btn btn-ghost btn-icon" onClick={onClose} aria-label="Закрыть">✕</button>
        </div>
        <div className="modal-body">
          <div className="exp-opts">
            <div
              className={`exp-card${busy ? ' loading' : ''}`}
              onClick={() => !busy && run('png')}
              role="button" tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && !busy && run('png')}
              aria-label="Скачать PNG"
            >
              <div className="exp-ico">🖼️</div>
              <div className="exp-name">PNG изображение</div>
              <div className="exp-desc">1920 × 1080 px · Retina 2×</div>
            </div>
            <div
              className={`exp-card${busy ? ' loading' : ''}`}
              onClick={() => !busy && run('pdf')}
              role="button" tabIndex={0}
              onKeyDown={e => e.key === 'Enter' && !busy && run('pdf')}
              aria-label="Скачать PDF"
            >
              <div className="exp-ico">📄</div>
              <div className="exp-name">PDF документ</div>
              <div className="exp-desc">A4 горизонтальный</div>
            </div>
          </div>
          {busy && (
            <div className="exp-status">
              <div className="spin" aria-hidden="true" />
              Генерация файла…
            </div>
          )}
          {ok  && <div className="exp-ok"  role="status">{ok}</div>}
          {err && <div className="exp-err" role="alert">{err}</div>}
          <div className="exp-note">
            💡 Экспорт рендерит скрытый слой 1920×1080px — результат не зависит от размера экрана.
          </div>
        </div>
        <div className="modal-foot">
          <button className="btn btn-ghost" onClick={onClose}>Закрыть</button>
        </div>
      </div>
    </div>
  )
}
