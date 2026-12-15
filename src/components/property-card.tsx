import Link from 'next/link'
import { ArrowUpRight, BedDouble, Maximize2 } from 'lucide-react'
import type { Property } from '@/lib/properties'
import { money, propertyImageUrl } from '@/lib/properties'
import { CompareButton } from '@/components/compare-button'
export function PropertyCard({property:p}:{property:Property}){return <article className="property-card"><Link href={`/properties/${p.slug}`} className="card-photo" style={{backgroundImage:`url(${propertyImageUrl(p.image,1000)})`}} aria-label={`View ${p.title}`}>{p.tag&&<span className="tag">{p.tag}</span>}<span className="photo-arrow"><ArrowUpRight size={18}/></span></Link><div className="card-info"><div><p className="eyebrow">{p.location}</p><h3><Link href={`/properties/${p.slug}`}>{p.title}</Link></h3></div><div className="price">{money(p.price)}{p.listing==='Rent'&&<small> / month</small>}</div></div><div className="card-meta"><span>{p.type} · {p.listing}</span><span><BedDouble size={15}/>{p.beds}</span><span><Maximize2 size={14}/>{p.area.toLocaleString('en-IN')} sq ft</span></div><CompareButton slug={p.slug}/></article>}
