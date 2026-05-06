<h1 align="center">📋 OBM Editor</h1>

<p align="center">
  <a href="https://www.perplexity.ai/">
    <img src="https://img.shields.io/badge/Perplexity-1A1A1A?style=for-the-badge&logo=perplexity&logoColor=white" alt="Perplexity">
  </a>
  <a href="https://www.docker.com/">
    <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker">
  </a>
  <a href="https://reactjs.org/">
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  </a>
</p>

<p align="center">Интерактивный редактор бизнес-моделей по методологии <b>Business Model</b> (Александр Остервальдер и Ив Пинье).</p>

<p align="center">
    <img src="./docs/example.png" width="600" alt="SaaS Canvas">
</p>

---

## ✨ Функциональность

### Редактирование холста

- **9 блоков OBM** — все секции канвы бизнес-модели на одном экране
- **Sticky-карточки** — добавляйте, редактируйте и удаляйте карточки прямо в блоках
- **Drag & Drop** — перетаскивание карточек внутри блока за иконку `⠿` слева
- **Inline-редактирование** — клик по карточке открывает редактор без лишних модалок
- **Auto-resize textarea** — поле ввода растёт вместе с текстом
- **Редактируемый заголовок** — название холста меняется прямо в шапке

### Шаблоны

| Шаблон          | Описание                    |
|-----------------|-----------------------------|
| 📋 Пустой холст | Начать с чистого листа      |
| 🚀 SaaS Стартап | B2B SaaS продукт для команд |
| 🏪 Маркетплейс  | Двусторонняя платформа      |
| 💼 Консалтинг   | Сервисный бизнес            |

### История изменений

- **Undo / Redo** — до 50 шагов, включая операции перетаскивания

### Экспорт

- **PNG** — 1920 × 1080 px, Retina 2× (3840 × 2160 реальное разрешение)
- **PDF** — A4 горизонтальный
- Экспорт **учитывает текущую тему** — тёмный режим даёт тёмный файл

### Интерфейс

- **Светлая / тёмная тема** — переключение в шапке
- **Адаптивность** — корректно отображается на экранах от 900px

---

## ⌨️ Горячие клавиши

| Клавиши     | Действие                |
|-------------|-------------------------|
| `Ctrl + Z`  | Отменить                |
| `Ctrl + Y`  | Повторить               |
| `Ctrl + E`  | Открыть экспорт         |
| `Enter`     | Сохранить карточку      |
| `Backspace` | Удалить пустую карточку |
| `Escape`    | Закрыть модальное окно  |

---

## 🗂️ Блоки бизнес-модели

| # | Блок                        | Ключевые вопросы                                 |
|---|-----------------------------|--------------------------------------------------|
| 1 | 🤝 Ключевые партнёры        | Кто наши ключевые партнёры и поставщики?         |
| 2 | ⚙️ Ключевые активности      | Какие действия необходимы для создания ценности? |
| 3 | 💎 Ценностные предложения   | В чём ценность продукта для заказчика?           |
| 4 | 💬 Отношения с клиентами    | Какие взаимоотношения ожидают пользователи?      |
| 5 | 👥 Потребительские сегменты | Для кого мы делаем продукт?                      |
| 6 | 🔧 Ключевые ресурсы         | Какие ресурсы нужны для создания ценности?       |
| 7 | 📦 Каналы поставки          | Через какие каналы происходит поставка ценности? |
| 8 | 💰 Структура затрат         | Каковы самые значительные затраты?               |
| 9 | 💵 Источники доходов        | За что именно платят потребители?                |

---

## 🚀 Запуск

### Docker (рекомендуется)

Требования: [Docker Desktop](https://www.docker.com/products/docker-desktop/) или Docker Engine + Compose.

```bash
# Распаковать архив
tar -xzf obm.tar.gz
cd obm-project

# Собрать и запустить
make docker-up
# → http://localhost:3000
```

### Локально (Node.js 18+)

```bash
make install   # npm install
make dev       # dev-сервер → http://localhost:3000
```

---

## 🛠️ Makefile — команды

```
Разработка (локально)
─────────────────────
make install      Установить зависимости
make dev          Dev-сервер → http://localhost:3000
make build        Production-сборка в /dist
make preview      Preview /dist → http://localhost:3000

Docker
──────
make docker-up      Поднять контейнер (сборка если нужно)
make docker-down    Остановить контейнер
make docker-build   Собрать образ
make docker-rebuild Пересобрать без кеша + поднять
make docker-logs    Показать логи

Утилиты
───────
make clean          Удалить /dist и /node_modules
```

---

## 🏗️ Архитектура проекта

```
obm/
├── src/
│   ├── App.jsx                      # Корневой компонент, роутинг модалок
│   ├── main.jsx                     # Точка входа React
│   ├── data.js                      # Конфиг блоков OBM + шаблоны
│   ├── styles.css                   # Стили, CSS-переменные, темы
│   │
│   ├── components/
│   │   ├── index.js                 # Barrel-экспорт
│   │   ├── TextArea.jsx             # Auto-resize textarea
│   │   ├── StickyCard.jsx           # Карточка с inline-редактированием
│   │   ├── CanvasBlock.jsx          # Блок OBM + drag & drop (dnd-kit)
│   │   ├── ExportSurface.jsx        # Скрытый 1920×1080 слой для рендера
│   │   ├── Topbar.jsx               # Шапка: заголовок, undo/redo, кнопки
│   │   ├── TemplateModal.jsx        # Выбор шаблона
│   │   └── ExportModal.jsx          # Экспорт PNG/PDF
│   │
│   ├── store/
│   │   ├── index.js                 # Barrel-экспорт
│   │   ├── canvasStore.js           # CRUD карточек, reorder, undo/redo
│   │   └── uiStore.js               # Тема, состояния модалок
│   │
│   ├── types/
│   │   └── canvas.js                # JSDoc-типы
│   │
│   └── utils/
│       ├── uid.js                   # Генератор ID
│       ├── canvas.js                # mkCard, mkCanvas, snap
│       └── export.js                # captureCanvas, exportPng, exportPdf
│
├── Makefile                         # Команды разработки и Docker
├── Dockerfile                       # Multi-stage: deps → build → nginx
├── docker-compose.yml               # Сервис на порту 3000
├── .dockerignore
├── .gitignore
├── index.html
├── vite.config.js
├── package.json                     # obm-editor
└── package-lock.json
```

---

## 🛠️ Стек технологий

| Категория             | Технология               | Версия      |
|-----------------------|--------------------------|-------------|
| UI-фреймворк          | React                    | ^18.3.1     |
| Сборщик               | Vite                     | ^5.4.0      |
| Состояние             | Zustand                  | ^4.5.4      |
| Drag & Drop           | @dnd-kit/core + sortable | ^6.3 / ^8.0 |
| Экспорт в изображение | html-to-image            | ^1.11.11    |
| Генерация PDF         | jsPDF                    | ^2.5.1      |
| Веб-сервер            | Nginx                    | 1.27 Alpine |
| Контейнеризация       | Docker + Compose         | —           |

---

## ⚡ Оптимизация Docker-сборки

```
deps    → npm ci (кешируется до изменения package-lock.json)
builder → vite build (~4 сек при изменениях в src/)
runner  → nginx (только /dist, минимальный образ)
```

---

## 📤 Как работает экспорт

1. Скрытый элемент `ExportSurface` (1920×1080px) временно становится `visibility: visible`
2. Выполняется **двойной захват** через `html-to-image` — первый проход прогревает кеш шрифтов, второй рендерит финал
3. Тема передаётся в `ExportSurface` — тёмный режим использует отдельные палитры блоков
4. Для PDF — PNG вставляется в jsPDF на страницу A4 landscape

---

## 🔀 Drag & Drop

Реализован через [`@dnd-kit`](https://dndkit.com/):

- Захват за иконку `⠿` слева от карточки
- Порог активации 5px — случайный клик не инициирует перетаскивание
- Новый порядок сохраняется в историю Undo/Redo
- `touch-action: none` — корректная работа на тач-устройствах

---

## 📄 Лицензия

MIT
