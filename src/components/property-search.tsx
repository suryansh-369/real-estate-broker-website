'use client'
import { Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
export function PropertySearch(){const router=useRouter();const [location,setLocation]=useState('');const [listing,setListing]=useState('Buy');return <form className="search-panel" onSubmit={e=>{e.preventDefault();router.push(`/properties?location=${encodeURIComponent(location)}&listing=${listing}`)}}><label className="search-field"><span className="search-label">Where would you like to live?</span><input value={location} onChange={e=>setLocation(e.target.value)} placeholder="City, neighbourhood or postcode"/></label><label className="search-field"><span className="search-label">I’m looking to</span><select value={listing} onChange={e=>setListing(e.target.value)}><option>Buy</option><option>Rent</option></select></label><button className="button" type="submit"><Search size={16}/> Find a home</button></form>}
