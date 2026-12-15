'use client'
import { useEffect, useState } from 'react'

const key = 'aster-compare-properties'
export function CompareButton({ slug }: { slug: string }) {
  const [selected, setSelected] = useState(false)
  const [count, setCount] = useState(0)
  useEffect(() => {
    const update = () => { const ids: string[] = JSON.parse(localStorage.getItem(key) || '[]'); setSelected(ids.includes(slug)); setCount(ids.length) }
    update(); window.addEventListener('storage', update); window.addEventListener('aster-compare-change', update)
    return () => { window.removeEventListener('storage', update); window.removeEventListener('aster-compare-change', update) }
  }, [slug])
  function toggle() {
    const ids: string[] = JSON.parse(localStorage.getItem(key) || '[]')
    if (ids.includes(slug)) ids.splice(ids.indexOf(slug), 1)
    else if (ids.length < 4) ids.push(slug)
    else { window.alert('You can compare up to four properties at once.'); return }
    localStorage.setItem(key, JSON.stringify(ids)); window.dispatchEvent(new Event('aster-compare-change'))
  }
  return <div className="compare-control"><button type="button" aria-pressed={selected} onClick={toggle}>{selected ? '✓ Added to compare' : '+ Compare'}</button>{count > 0 && <a href="/compare">Compare ({count})</a>}</div>
}
