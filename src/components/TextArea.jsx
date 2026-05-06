import React, { useRef, useEffect } from 'react'

/**
 * Auto-resizing textarea.
 * Grows vertically with content; never shows a scrollbar.
 */
export default function TextArea({ value, onChange, onKeyDown, placeholder }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = el.scrollHeight + 'px'
  }, [value])

  return (
    <textarea
      ref={ref}
      className="card-ta"
      value={value}
      onChange={e => onChange(e.target.value)}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      rows={1}
    />
  )
}
