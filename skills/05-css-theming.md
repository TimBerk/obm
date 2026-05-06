# Skill: CSS Темизация и Grid Layout

## CSS-переменные

```css
:root {
  /* Цвета */
  --bg:       #f5f4f0;
  --surface:  #ffffff;
  --text:     #28251d;
  --muted:    #7a7974;
  --faint:    #bab9b4;
  --border:   rgba(0,0,0,0.10);
  --primary:  #01696f;
  --primary-h:#0c4e54;

  /* Форма */
  --radius: 8px;
  --radius-sm: 4px;

  /* Анимация */
  --tr: 180ms cubic-bezier(0.16,1,0.3,1);

  /* Тени */
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.08);
}

[data-theme="dark"] {
  --bg:       #141312;
  --surface:  #1c1b19;
  --text:     #cdccca;
  --muted:    #797876;
  --faint:    #5a5957;
  --border:   rgba(255,255,255,0.08);
  --primary:  #4f98a3;
  --primary-h:#227f8b;
}
```

## Grid OBM Canvas

```css
/* Верхние 7 блоков */
.obm-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1.3fr 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 6px;
  flex: 1;
  min-height: 0;
}

/* Нижние 2 блока (затраты / доходы) */
.obm-bottom {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  height: 200px;
  flex-shrink: 0;
}
```

## CSS-классы позиционирования блоков

```css
.block-keyPartners           { grid-row: 1 / 3; }  /* span 2 rows */
.block-valuePropositions     { grid-row: 1 / 3; }
.block-customerSegments      { grid-row: 1 / 3; }
/* остальные — автоматическое размещение */
```

## Карточка

```css
.card {
  display: flex;
  align-items: flex-start;
  gap: 4px;
  background: rgba(255,255,255,0.85);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 4px 6px;
  margin-bottom: 4px;
}

[data-theme="dark"] .card {
  background: rgba(255,255,255,0.07);
}
```

## Добавление новой темы

1. Добавь `[data-theme="my-theme"]` в `styles.css` с переопределёнными переменными
2. Добавь кнопку в `Topbar.jsx`
3. Обнови `uiStore.js` — добавь значение в cycle переключения
4. Обнови `ExportSurface.jsx` — добавь палитры `BLOCK_BG_MYTHEME`, `BLOCK_BC_MYTHEME`
5. Обнови `captureCanvas` в `export.js` — добавь `backgroundColor` для новой темы
