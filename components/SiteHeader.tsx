'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const deals = [
 ['All Flight Deals','/deals'],['Domestic Flights','/deals/domestic-flights'],['International Flights','/deals/international-flights'],['First Class Flights','/deals/first-class-flights'],['Business Class Flights','/deals/business-class-flights'],['One Way Flights','/deals/one-way-flights'],['Round Trip Flights','/deals/round-trip-flights'],['Last Minute Flights','/deals/last-minute-flights'],['Student Flights','/deals/student-flights'],['Family Holiday Flights','/deals/family-holiday-flights'],['Holiday Flight Deals','/deals/holiday-flight-deals'],['Multi-City Flights','/deals/multi-city-flights'],['Cheap Flights Deals','/deals/cheap-flights-deals']
];
const international = [['London','london'],['Paris','paris'],['Rome','rome'],['Dubai','dubai'],['Istanbul','istanbul'],['Tokyo','tokyo']];
const domestic = [['New York City','new-york-city'],['Los Angeles','los-angeles'],['Las Vegas','las-vegas'],['San Francisco','san-francisco'],['Miami','miami'],['Orlando','orlando']];
const phone = process.env.NEXT_PUBLIC_BUSINESS_PHONE || '';
export default function SiteHeader(){
 const [mobile,setMobile]=useState(false); const [open,setOpen]=useState('');
 const close=()=>{setOpen('');setMobile(false)};
 return <header className="site-header"><div className="nav-wrap">
  <Link className="brand" href="/" aria-label="FlightDealFinder home"><Image src="/flightdealfinder-logo.png" alt="FlightDealFinder" width={278} height={92} priority className="brand-logo"/></Link>
  <button className="mobile-toggle" aria-label="Toggle navigation" aria-expanded={mobile} onClick={()=>setMobile(!mobile)}>{mobile?'✕':'☰'}</button>
  <nav className={mobile?'main-nav is-open':'main-nav'}>
   <Link href="/" onClick={close}>Home</Link><Link href="/about" onClick={close}>About Us</Link><Link href="/contact" onClick={close}>Contact Us</Link>
   <div className="nav-dropdown"><button aria-expanded={open==='deals'} onClick={()=>setOpen(open==='deals'?'':'deals')}>Deals <svg className="nav-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 6 4.5 4 4.5-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></button>{open==='deals'&&<div className="dropdown-menu deals-menu">{deals.map(([n,u])=><Link key={u} href={u} onClick={close}>{n}</Link>)}</div>}</div>
   <div className="nav-dropdown"><button aria-expanded={open==='destinations'} onClick={()=>setOpen(open==='destinations'?'':'destinations')}>Destinations <svg className="nav-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 6 4.5 4 4.5-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></button>{open==='destinations'&&<div className="dropdown-menu destination-menu"><div><b><Link href="/destinations/international" onClick={close}>International</Link></b>{international.map(([n,s])=><Link key={s} href={'/destinations/'+s} onClick={close}>{n}</Link>)}</div><div><b><Link href="/destinations/domestic" onClick={close}>Domestic</Link></b>{domestic.map(([n,s])=><Link key={s} href={'/destinations/'+s} onClick={close}>{n}</Link>)}</div><Link className="all-destinations" href="/destinations" onClick={close}>View all destinations <span>↗</span></Link></div>}</div>
  </nav>
  <div className="header-contact">{phone?<a className="header-phone" href={`tel:${phone.replace(/[^+\d]/g,'')}`}>{phone}</a>:<span className="header-phone">+1-XXX-XXX-XXXX</span>}</div>
 </div></header>
}
