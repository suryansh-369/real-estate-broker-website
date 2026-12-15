import Link from 'next/link'
import { ArrowUpRight, Menu } from 'lucide-react'
export function Header(){return <header className="header"><Link className="brand" href="/" aria-label="Aster home"><span className="brand-mark">a.</span><span>ASTER<small>PROPERTY ADVISORS</small></span></Link><nav><Link href="/properties">Homes</Link><a href="/#approach">Our approach</a><a href="/#about">About</a></nav><Link className="header-cta" href="/#contact">Let’s talk <ArrowUpRight size={16}/></Link><Link className="mobile-menu" href="/properties" aria-label="Browse homes"><Menu/></Link></header>}
