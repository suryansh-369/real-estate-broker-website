'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Bath, BedDouble, ExternalLink, MapPin, Maximize2 } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { EmiCalculator } from '@/components/emi-calculator'
import { Header } from '@/components/header'
import { properties as demoProperties, money, propertyImageUrl } from '@/lib/properties'

export function PropertyDetailClient({ slug }: { slug: string }) {
  const [catalog, setCatalog] = useState(demoProperties)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('aster-admin-properties')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) setCatalog(parsed)
      }
    } catch {
      // Keep the bundled preview data if browser storage is unavailable.
    }
  }, [])

  const property = catalog.find((item) => item.slug === slug)
  if (!property) {
    return (
      <>
        <Header />
        <main className="detail">
          <Link className="detail-back" href="/properties"><ArrowLeft size={14} /> Back to homes</Link>
          <div className="empty"><h2>Home not found</h2><p>This property may have been removed or its URL changed.</p></div>
        </main>
      </>
    )
  }

  const photos = [property.image, ...(property.images || [])]
  const photo = (index: number) => propertyImageUrl(photos[index % photos.length] || property.image, 1500)
  const mapsSearch = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.title + ', ' + property.location)}`
  const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(property.location)}&output=embed`

  return (
    <>
      <Header />
      <main className="detail">
        <Link className="detail-back" href="/properties"><ArrowLeft size={14} /> Back to homes</Link>
        <div className="gallery">
          <div style={{ backgroundImage: `url(${photo(0)})` }} />
          <div style={{ backgroundImage: `url(${photo(1)})` }} />
          <div style={{ backgroundImage: `url(${photo(2)})` }} />
        </div>
        <div className="detail-content">
          <article>
            <p className="eyebrow">{property.type} · For {property.listing} · {property.status || 'Available'}</p>
            <h1>{property.title}</h1>
            <div className="detail-meta"><MapPin size={14} /> {property.location}</div>
            <p className="detail-price">{money(property.price)}{property.listing === 'Rent' && <small> / month</small>}</p>
            <div className="card-meta">
              <span><BedDouble size={16} />{property.beds} bedrooms</span>
              <span><Bath size={16} />{property.baths} bathrooms</span>
              <span><Maximize2 size={15} />{property.area.toLocaleString('en-IN')} sq ft</span>
            </div>
            <h2>About this home</h2>
            <p className="detail-copy">{property.description}</p>
            {property.listing === 'Buy' && <div id="emi" className="detail-emi"><EmiCalculator price={property.price}/></div>}
            <h2>What you’ll love</h2>
            <div className="amenities">{property.amenities.map((item) => <span key={item}>{item}</span>)}</div>
            {property.features?.length ? (
              <>
                <h2>Property features</h2>
                <div className="amenities">{property.features.map((item) => <span key={item}>{item}</span>)}</div>
              </>
            ) : null}
            <section className="property-map">
              <div className="property-map-head">
                <div><p className="eyebrow">LOCATION</p><h2>Find your way</h2><p>{property.location}</p></div>
                <a href={property.mapLink || mapsSearch} target="_blank" rel="noopener noreferrer" className="button">
                  <MapPin size={15} /> Open in Google Maps <ExternalLink size={14} />
                </a>
              </div>
              <iframe title={`Map showing ${property.title} in ${property.location}`} src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </section>
            <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
              <a className="text-link" href={`https://wa.me/?text=${encodeURIComponent(`I’m interested in ${property.title}`)}`} target="_blank" rel="noreferrer">Ask on WhatsApp ↗</a>
              <a className="text-link" href="#enquiry">Schedule a viewing ↗</a>
            </div>
          </article>
          <div id="enquiry"><EnquiryForm property={property.title} /></div>
        </div>
      </main>
    </>
  )
}
