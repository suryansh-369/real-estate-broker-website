import { Header } from '@/components/header'
import { PropertyComparison } from '@/components/property-comparison'
import { properties } from '@/lib/properties'

export default function ComparePage() {
  return <><Header/><main className="comparison-page"><div className="listing-top"><p className="eyebrow">Make a confident choice</p><h1>Compare your shortlist.</h1><p>Compare three or four homes side by side. See price, space and value at a glance.</p></div><PropertyComparison properties={properties}/></main></>
}
