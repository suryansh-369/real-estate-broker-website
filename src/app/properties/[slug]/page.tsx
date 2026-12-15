import { PropertyDetailClient } from '@/components/property-detail-client'
export default async function PropertyPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <PropertyDetailClient slug={slug}/>}
