import React, { useEffect } from 'react'
import { useCanvasStore, useUIStore } from './store'
import { BLOCKS } from './data'
import { mkCanvas } from './utils/canvas'
import {
  Topbar, CanvasBlock, ExportSurface,
  TemplateModal, ExportModal,
} from './components'

export default function App() {
  const load    = useCanvasStore(s => s.load)
  const cv      = useCanvasStore(s => s.cv)
  const {
    theme, showExport, showTpl,
    toggleTheme, setShowExport,
    setShowTpl, closeAll,
  } = useUIStore()

  const top7 = BLOCKS.slice(0, 7)
  const bot2 = BLOCKS.slice(7)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    const h = e => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      const m = e.ctrlKey || e.metaKey
      if (m && e.key === 'z' && !e.shiftKey) { e.preventDefault(); useCanvasStore.getState().undo() }
      if (m && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) { e.preventDefault(); useCanvasStore.getState().redo() }
      if (m && e.key === 'e') { e.preventDefault(); setShowExport(true) }
      if (e.key === 'Escape') closeAll()
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const pickTpl = tpl => {
    load(mkCanvas(tpl.name, tpl.data))
    setShowTpl(false)
  }

  return (
    <>
      <Topbar
        onExport={() => setShowExport(true)}
        onTemplates={() => setShowTpl(true)}
        theme={theme}
        onTheme={toggleTheme}
      />
      <main className="main">
        <div className="canvas-wrap">
          <div className="obm-grid">
            {top7.map(b => <CanvasBlock key={b.key} bd={b} />)}
          </div>
          <div className="obm-bottom">
            {bot2.map(b => <CanvasBlock key={b.key} bd={b} />)}
          </div>
          <div className="hint-bar">
            <span>💡 Нажмите «+» в блоке или «Добавить» в пустом блоке</span>
            <span>·</span>
            <span><kbd className="kbd">Ctrl+Z</kbd> отменить</span>
            <span><kbd className="kbd">Ctrl+Y</kbd> повторить</span>
            <span><kbd className="kbd">Ctrl+E</kbd> экспорт</span>
          </div>
        </div>
      </main>

      <ExportSurface cv={cv} theme={theme} />

      {showTpl  && <TemplateModal onPick={pickTpl} onClose={() => setShowTpl(false)} />}
      {showExport && <ExportModal onClose={() => setShowExport(false)} />}
    </>
  )
}
