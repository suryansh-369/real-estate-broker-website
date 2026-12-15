'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import type { Property } from '@/lib/properties'
import { money, propertyImageUrl } from '@/lib/properties'

const key = 'aster-compare-properties'
export function PropertyComparison({ properties }: { properties: Property[] }) {
  const [catalog, setCatalog] = useState(properties)
  const [ids, setIds] = useState<string[]>([])
  useEffect(() => {
    const readStorage = () => {
      try {
        const storedCatalog = JSON.parse(localStorage.getItem('aster-admin-properties') || 'null')
        const nextCatalog = Array.isArray(storedCatalog) ? storedCatalog as Property[] : properties
        setCatalog(nextCatalog)
        const storedIds = JSON.parse(localStorage.getItem(key) || '[]')
        const nextIds = Array.isArray(storedIds) ? storedIds.filter((id): id is string => typeof id === 'string' && nextCatalog.some(property => property.slug === id)).slice(0, 4) : []
        setIds(nextIds)
        if (JSON.stringify(storedIds) !== JSON.stringify(nextIds)) localStorage.setItem(key, JSON.stringify(nextIds))
      } catch { setCatalog(properties); setIds([]) }
    }
    readStorage()
    window.addEventListener('storage', readStorage)
    return () => window.removeEventListener('storage', readStorage)
  }, [properties])
  const selected = useMemo(() => ids.map(id => catalog.find(p => p.slug === id)).filter((p): p is Property => Boolean(p)), [ids, catalog])
  function update(next: string[]) { const limited = next.slice(0, 4); setIds(limited); localStorage.setItem(key, JSON.stringify(limited)); window.dispatchEvent(new Event('aster-compare-change')) }
  const compatible = selected.length > 0 && selected.every(p => p.listing === selected[0].listing)
  const comparable = selected.filter(p => p.area > 0)
  const best = compatible && selected.length >= 3 && comparable.length ? comparable.reduce((a,b) => a.price/a.area <= b.price/b.area ? a : b).slug : ''
  return <section className="comparison-content"><div className="compare-picker"><div><h2>Your comparison ({selected.length}/4)</h2><p>Select at least three properties of the same listing type for a useful value comparison.</p></div><div className="compare-options">{catalog.filter(p => !ids.includes(p.slug)).map(p=><button key={p.slug} disabled={ids.length >= 4} onClick={()=>update([...ids,p.slug])}>+ {p.title}</button>)}</div></div>
    {selected.length < 3 ? <div className="compare-prompt"><h2>Add {3-selected.length} more {selected.length===2?'property':'properties'} to compare</h2><p>Choose homes above or browse the full collection.</p>{selected.length>0&&<div className="compare-selected-list" aria-label="Selected properties">{selected.map(p=><div key={p.slug}><span>{p.title}</span><button aria-label={`Remove ${p.title} from comparison`} onClick={()=>update(ids.filter(id=>id!==p.slug))}>Remove</button></div>)}</div>}<Link className="button" href="/properties">Browse properties</Link></div> : <>
      {!compatible && <p className="compare-warning">Choose homes with the same listing type (all for sale or all for rent) to compare value.</p>}
      <div className="comparison-table" style={{'--compare-count':selected.length} as React.CSSProperties}><div className="comparison-labels"><span>Property</span><span>Price</span><span>Price per sq ft{selected[0].listing==='Rent'?' / month':''}</span><span>Location</span><span>Type</span><span>Bedrooms</span><span>Bathrooms</span><span>Area</span><span>Highlights</span></div>{selected.map(p=><article className={`comparison-column ${p.slug===best?'best-value':''}`} key={p.slug}><div className="comparison-home"><div className="comparison-photo" style={{backgroundImage:`url(${propertyImageUrl(p.image,700)})`}}/><h3>{p.title}</h3>{p.slug===best&&<strong className="value-badge">Lowest price per sq ft</strong>}<button onClick={()=>update(ids.filter(id=>id!==p.slug))}>Remove</button></div><div className="comparison-row price-row">{money(p.price)}{p.listing==='Rent'?' / mo':''}</div><div className="comparison-row">{p.area>0?money(Math.round(p.price/p.area)):'—'}</div><div className="comparison-row">{p.location}</div><div className="comparison-row">{p.type} · {p.listing}</div><div className="comparison-row">{p.beds}</div><div className="comparison-row">{p.baths}</div><div className="comparison-row">{p.area.toLocaleString('en-IN')} sq ft</div><div className="comparison-row highlights">{p.amenities.slice(0,4).join(' · ')}</div><Link className="comparison-details" href={`/properties/${p.slug}`}>View details</Link></article>)}</div>
      {!compatible&&selected.length>=3&&<div className="comparison-footnote">Price-per-area values are shown for reference; the lowest-value highlight appears when all selected listings share the same type.</div>}
    </>}
    {selected.filter(p=>p.listing==='Buy').length>0&&<div className="compare-emi"><h2>Plan the monthly payment</h2><p>Estimate financing for one of the homes you’re comparing.</p><div className="compare-emi-grid">{selected.filter(p=>p.listing==='Buy').slice(0,4).map(p=><Link key={p.slug} href={`/properties/${p.slug}#emi`}>{p.title} · Estimate EMI ↗</Link>)}</div></div>}
  </section>
}
