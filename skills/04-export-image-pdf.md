# Skill: Экспорт PNG и PDF

## Зависимости

```bash
npm install html-to-image jspdf
```

## Архитектура экспорта

```
ExportModal (trigger)
  → exportPng(title, theme) / exportPdf(title, theme)
      → captureCanvas(theme)
          → #obm-export-surface (ExportSurface компонент)
              → toPng() × 2 (warm-up + capture)
```

## captureCanvas — ключевая функция

```js
export async function captureCanvas(theme = 'light') {
  const el = document.getElementById('obm-export-surface')
  if (!el) throw new Error('Export surface not found')

  // Временно показываем скрытый элемент
  el.style.visibility = 'visible'
  el.style.opacity    = '1'
  el.style.zIndex     = '9999'

  await document.fonts.ready   // ждём загрузки шрифтов

  const opts = {
    cacheBust:       true,
    pixelRatio:      2,          // Retina
    width:           1920,
    height:          1080,
    backgroundColor: theme === 'dark' ? '#141312' : '#f5f4f0',
  }

  try {
    await toPng(el, opts)        // warm-up (кешируем шрифты)
    return await toPng(el, opts) // финальный захват
  } finally {
    el.style.visibility = 'hidden'
    el.style.opacity    = '0'
    el.style.zIndex     = '-1'
  }
}
```

## ExportSurface — скрытый слой

```jsx
// Всегда в DOM, но невидим:
<div id="obm-export-surface" style={{
  position:   'fixed',
  top: 0, left: 0,
  width:      '1920px',
  height:     '1080px',
  visibility: 'hidden',
  opacity:    '0',
  zIndex:     -1,
  ...
}} />
```

Получает `theme` пропом → применяет `BLOCK_BG` или `BLOCK_BG_DARK`.

## Типичные проблемы html-to-image

| Проблема                  | Причина                      | Решение                                                      |
|---------------------------|------------------------------|--------------------------------------------------------------|
| Пустой/белый PNG          | Элемент не в viewport        | `visibility:hidden` вместо `display:none` или `left:-9999px` |
| Шрифты не загружены       | Гонка условий                | `await document.fonts.ready` + warm-up pass                  |
| Обрезанный контент        | overflow:hidden              | Фиксированные `width`/`height` в opts                        |
| Разные результаты         | Кеш не прогрет               | Двойной вызов `toPng()`                                      |
| Тёмный фон не применяется | backgroundColor игнорируется | Установить `background` прямо в style элемента               |

## PDF через jsPDF

```js
export async function exportPdf(title, theme = 'light') {
  const dataUrl = await captureCanvas(theme)
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
  const w = pdf.internal.pageSize.getWidth()   // 297mm
  const h = pdf.internal.pageSize.getHeight()  // 210mm
  pdf.addImage(dataUrl, 'PNG', 0, 0, w, h)
  pdf.save(`${title || 'canvas'}.pdf`)
}
```
