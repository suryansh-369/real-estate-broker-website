import { Suspense } from 'react'
import { PropertyManagement } from '@/components/admin/property-management'
export default function AdminPropertiesPage(){return <Suspense fallback={<main className="admin-shell"><div className="empty-leads">Loading property manager…</div></main>}><PropertyManagement/></Suspense>}
