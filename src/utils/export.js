import { toPng } from 'html-to-image'
import jsPDF from 'jspdf'

export const EXPORT_SURFACE_ID = 'obm-export-surface'

function waitFonts() {
  return document.fonts ? document.fonts.ready : Promise.resolve()
}

async function captureTwice(el, opts) {
  await toPng(el, opts)   // warm-up: loads fonts & external resources into cache
  return toPng(el, opts)  // real capture
}

/**
 * Capture the export surface as a PNG data URL.
 * Temporarily makes the hidden surface visible so html-to-image can measure it.
 * @param {string} theme — 'light' | 'dark'
 * @returns {Promise<string>}
 */
export async function captureCanvas(theme = 'light') {
  const el = document.getElementById(EXPORT_SURFACE_ID)
  if (!el) throw new Error('Export surface not found')

  // Temporarily reveal the surface
  el.style.visibility = 'visible'
  el.style.opacity    = '1'
  el.style.zIndex     = '9999'

  await waitFonts()

  const opts = {
    cacheBust:       true,
    pixelRatio:      2,
    width:           1920,
    height:          1080,
    backgroundColor: theme === 'dark' ? '#141312' : '#f5f4f0',
    skipFonts:       false,
    filter:          () => true,
  }

  try {
    return await captureTwice(el, opts)
  } finally {
    el.style.visibility = 'hidden'
    el.style.opacity    = '0'
    el.style.zIndex     = '-1'
  }
}

/**
 * @param {string} title
 * @param {string} theme
 */
export async function exportPng(title, theme = 'light') {
  const dataUrl = await captureCanvas(theme)
  const a = document.createElement('a')
  a.download = `${title || 'canvas'}.png`
  a.href = dataUrl
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

/**
 * @param {string} title
 * @param {string} theme
 */
export async function exportPdf(title, theme = 'light') {
  const dataUrl = await captureCanvas(theme)
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
  const w = pdf.internal.pageSize.getWidth()
  const h = pdf.internal.pageSize.getHeight()
  pdf.addImage(dataUrl, 'PNG', 0, 0, w, h)
  pdf.save(`${title || 'canvas'}.pdf`)
}
