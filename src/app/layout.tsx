import type { Metadata } from 'next'
import './globals.css'
export const metadata:Metadata={title:'Aster Property Advisors | Find a place to belong',description:'Thoughtfully selected homes for sale and rent. Personal, considered real estate guidance across Bengaluru and beyond.'}
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
