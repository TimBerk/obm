/**
 * @typedef {Object} StickyCard
 * @property {string} id
 * @property {string} text
 */

/**
 * @typedef {Object} CanvasBlock
 * @property {string} key
 * @property {StickyCard[]} cards
 */

/**
 * @typedef {Object} Canvas
 * @property {string} id
 * @property {string} title
 * @property {Record<string, StickyCard[]>} blocks
 * @property {number} ts
 */

/**
 * @typedef {Object} BlockDef
 * @property {string} key
 * @property {string} emoji
 * @property {string} name
 * @property {string} hint
 * @property {string} cls
 */

/**
 * @typedef {Object} Template
 * @property {string} id
 * @property {string} icon
 * @property {string} name
 * @property {string} desc
 * @property {Record<string, string[]>} data
 */

export {}
