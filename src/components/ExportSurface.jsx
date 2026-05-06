import React from 'react'
import { BLOCKS, BLOCK_BG, BLOCK_BC } from '../data'
import { EXPORT_SURFACE_ID } from '../utils/export'

const TOP7 = BLOCKS.slice(0, 7)
const BOT2 = BLOCKS.slice(7)
const SPAN = new Set(['keyPartners', 'valuePropositions', 'customerSegments'])

// Тёмные варианты цветов блоков
const BLOCK_BG_DARK = {
  keyPartners:           '#1a2f30',
  keyActivities:         '#1a2440',
  valuePropositions:     '#2e2410',
  customerRelationships: '#2c1a24',
  customerSegments:      '#1a2f30',
  keyResources:          '#1a2c1a',
  channels:              '#231a38',
  costStructure:         '#2e1a1a',
  revenueStreams:        '#1a2e1a',
}
const BLOCK_BC_DARK = {
  keyPartners:           '#2a5860',
  keyActivities:         '#2a4070',
  valuePropositions:     '#6a4a10',
  customerRelationships: '#6a2a50',
  customerSegments:      '#2a5860',
  keyResources:          '#2a5025',
  channels:              '#4a2a80',
  costStructure:         '#6a2a2a',
  revenueStreams:        '#2a6a2a',
}

function ExportCard({ text, dark }) {
  return (
    <div style={{
      background:   dark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.88)',
      borderRadius: 4,
      padding:      '3px 8px',
      fontSize:     11,
      color:        dark ? '#cdccca' : '#28251d',
      border:       dark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.08)',
      lineHeight:   1.45,
      marginBottom: 3,
      wordBreak:    'break-word',
    }}>
      {text}
    </div>
  )
}

function ExportBlock({ b, blocks, spanRows, dark }) {
  const bg = dark ? BLOCK_BG_DARK[b.key] : BLOCK_BG[b.key]
  const bc = dark ? BLOCK_BC_DARK[b.key] : BLOCK_BC[b.key]
  const cards = blocks[b.key] || []

  return (
    <div style={{
      background:    bg,
      border:        `1.5px solid ${bc}`,
      borderRadius:  8,
      padding:       '9px 11px',
      overflow:      'hidden',
      gridRow:       spanRows ? '1 / 3' : undefined,
      display:       'flex',
      flexDirection: 'column',
      boxSizing:     'border-box',
    }}>
      <div style={{
        fontSize:      11,
        fontWeight:    700,
        color:         dark ? '#cdccca' : '#28251d',
        marginBottom:  7,
        display:       'flex',
        gap:           5,
        alignItems:    'center',
        flexShrink:    0,
        letterSpacing: '0.01em',
      }}>
        <span>{b.emoji}</span>
        <span>{b.name}</span>
      </div>
      <div style={{ overflow: 'hidden', flex: 1 }}>
        {cards.map(c => <ExportCard key={c.id} text={c.text} dark={dark} />)}
      </div>
    </div>
  )
}

/**
 * Hidden 1920×1080 surface for PNG/PDF export.
 * Respects the current theme (light / dark).
 *
 * @param {{ cv: import('../types/canvas').Canvas, theme: string }} props
 */
export default function ExportSurface({ cv, theme }) {
  const dark = theme === 'dark'

  const surfaceStyle = {
    position:      'fixed',
    top:           0,
    left:          0,
    width:         '1920px',
    height:        '1080px',
    visibility:    'hidden',
    opacity:       '0',
    zIndex:        -1,
    pointerEvents: 'none',
    overflow:      'hidden',
    background:    dark ? '#141312' : '#f5f4f0',
    fontFamily:    "'Inter', system-ui, sans-serif",
    padding:       '22px',
    display:       'flex',
    flexDirection: 'column',
    gap:           '8px',
    boxSizing:     'border-box',
  }

  return (
    <div id={EXPORT_SURFACE_ID} style={surfaceStyle} aria-hidden="true">
      {/* Header */}
      <div style={{
        display:        'flex',
        justifyContent: 'space-between',
        alignItems:     'flex-end',
        flexShrink:     0,
        marginBottom:   2,
      }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: dark ? '#cdccca' : '#28251d' }}>
            {cv.title}
          </div>
          <div style={{ fontSize: 11, color: dark ? '#797876' : '#7a7974', marginTop: 2 }}>
            Open Business Model · Остервальдер &amp; Пинье
          </div>
        </div>
        <div style={{ fontSize: 11, color: dark ? '#797876' : '#7a7974' }}>
          {new Date(cv.ts).toLocaleDateString('ru')}
        </div>
      </div>

      {/* Top 7 */}
      <div style={{
        display:             'grid',
        gridTemplateColumns: '1fr 1fr 1.2fr 1fr 1fr',
        gridTemplateRows:    '1fr 1fr',
        gap:                 '6px',
        flex:                1,
        minHeight:           0,
      }}>
        {TOP7.map(b => (
          <ExportBlock key={b.key} b={b} blocks={cv.blocks} spanRows={SPAN.has(b.key)} dark={dark} />
        ))}
      </div>

      {/* Bottom 2 */}
      <div style={{
        display:             'grid',
        gridTemplateColumns: '1fr 1fr',
        gap:                 '6px',
        height:              '185px',
        flexShrink:          0,
      }}>
        {BOT2.map(b => (
          <ExportBlock key={b.key} b={b} blocks={cv.blocks} spanRows={false} dark={dark} />
        ))}
      </div>
    </div>
  )
}
