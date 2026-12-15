import { Suspense } from 'react'
import { Header } from '@/components/header'
import { ListingResults } from '@/components/listing-results'
import { properties } from '@/lib/properties'
export default function PropertiesPage(){return <><Header/><main><div className="listing-top"><p className="eyebrow">The collection</p><h1>Find your kind of home.</h1><p>Thoughtfully selected places to buy and rent.</p></div><Suspense fallback={<div className="empty">Loading homes…</div>}><ListingResults items={properties}/></Suspense></main></>}
