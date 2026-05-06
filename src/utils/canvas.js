import { uid } from './uid'
import { BLOCKS } from '../data'

/** @param {string} text */
export const mkCard = (text = '') => ({ id: uid(), text })

/**
 * @param {string} title
 * @param {Record<string, string[]>} tdata
 * @returns {import('../types/canvas').Canvas}
 */
export const mkCanvas = (title = 'Моя бизнес-модель', tdata = {}) => {
  const blocks = {}
  BLOCKS.forEach(b => {
    blocks[b.key] = (tdata[b.key] || []).map(t => mkCard(t))
  })
  return { id: uid(), title, blocks, ts: Date.now() }
}

/** Snapshot helper: push current canvas to history, clear future */
export const snap = (get, next) => ({
  cv:   next,
  hist: [...get().hist.slice(-49), get().cv],
  fut:  [],
})
