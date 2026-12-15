'use client'
import { useEffect, useMemo, useState } from 'react'
import { money } from '@/lib/properties'

export function EmiCalculator({ price }: { price: number }) {
  const [downPayment, setDownPayment] = useState(Math.round(price * 0.2))
  const [rate, setRate] = useState(8.5)
  const [years, setYears] = useState(20)
  useEffect(() => setDownPayment(value => Math.min(Math.max(0, value), price)), [price])
  const result = useMemo(() => {
    const principal = Math.max(0, price - downPayment)
    const months = years * 12
    const monthlyRate = rate / 1200
    const emi = principal === 0 ? 0 : monthlyRate === 0 ? principal / months : principal * monthlyRate * (1 + monthlyRate) ** months / ((1 + monthlyRate) ** months - 1)
    return { emi: Math.round(emi), interest: Math.round(emi * months - principal), principal }
  }, [price, downPayment, rate, years])
  return <section className="emi-calculator"><div><p className="eyebrow">PLAN YOUR PURCHASE</p><h2>Home loan EMI calculator</h2><p className="emi-intro">A planning estimate based on the property price. Your lender’s final offer may differ.</p></div><div className="emi-grid"><label>Down payment <span>{money(downPayment)}</span><input type="range" min="0" max={price} step={Math.max(1, Math.round(price / 1000))} value={Math.min(downPayment, price)} onChange={e=>setDownPayment(Number(e.target.value))}/></label><label>Interest rate <span>{rate}% p.a.</span><input type="range" min="0" max="18" step="0.1" value={rate} onChange={e=>setRate(Number(e.target.value))}/></label><label>Loan tenure <span>{years} years</span><input type="range" min="1" max="30" step="1" value={years} onChange={e=>setYears(Number(e.target.value))}/></label></div><div className="emi-result"><div><small>ESTIMATED MONTHLY EMI</small><strong>{money(result.emi)}<small> / month</small></strong></div><dl><div><dt>Loan amount</dt><dd>{money(result.principal)}</dd></div><div><dt>Total interest</dt><dd>{money(result.interest)}</dd></div></dl></div></section>
}
