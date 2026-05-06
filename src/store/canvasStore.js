import { create } from 'zustand'
import { mkCard, mkCanvas, snap } from '../utils/canvas'

export const useCanvasStore = create((set, get) => ({
  cv:   mkCanvas(),
  hist: [],
  fut:  [],

  load: (cv) => set({ cv, hist: [], fut: [] }),

  setTitle: (title) =>
    set(snap(get, { ...get().cv, title, ts: Date.now() })),

  addCard: (key, text = '') => {
    const cv = get().cv
    const blocks = { ...cv.blocks, [key]: [...cv.blocks[key], mkCard(text)] }
    set(snap(get, { ...cv, blocks, ts: Date.now() }))
  },

  updateCard: (key, id, text) => {
    const cv = get().cv
    const blocks = {
      ...cv.blocks,
      [key]: cv.blocks[key].map(c => c.id === id ? { ...c, text } : c),
    }
    set(snap(get, { ...cv, blocks, ts: Date.now() }))
  },

  deleteCard: (key, id) => {
    const cv = get().cv
    const blocks = { ...cv.blocks, [key]: cv.blocks[key].filter(c => c.id !== id) }
    set(snap(get, { ...cv, blocks, ts: Date.now() }))
  },

  /** Replace a block's card array after drag & drop reorder */
  reorderCards: (key, newCards) => {
    const cv = get().cv
    const blocks = { ...cv.blocks, [key]: newCards }
    set(snap(get, { ...cv, blocks, ts: Date.now() }))
  },

  undo: () => {
    const { hist, cv, fut } = get()
    if (!hist.length) return
    set({ cv: hist[hist.length - 1], hist: hist.slice(0, -1), fut: [cv, ...fut] })
  },

  redo: () => {
    const { fut, cv, hist } = get()
    if (!fut.length) return
    set({ cv: fut[0], hist: [...hist, cv], fut: fut.slice(1) })
  },
}))
