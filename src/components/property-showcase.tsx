'use client'
import { useEffect,useState } from 'react'
import { PropertyCard } from '@/components/property-card'
import { properties as demoProperties, type Property } from '@/lib/properties'
export function PropertyShowcase({start}:{start:0|3}){const [items,setItems]=useState(demoProperties);useEffect(()=>{try{const saved=localStorage.getItem('aster-admin-properties');if(saved){const parsed=JSON.parse(saved);if(Array.isArray(parsed))setItems(parsed)}}catch{}},[]);return <div className="property-grid">{items.slice(start,start+3).map(p=><PropertyCard key={p.slug} property={p}/>)}</div>}
