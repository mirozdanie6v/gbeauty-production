"use client";
import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/use-language";
import { clearBookings, ui, type Booking } from "@/lib/gbeauty";

const BOOKINGS_KEY = "gbeauty-demo-bookings-v1";
const BOOKINGS_EVENT = "gbeauty:bookings";

function getBookingsSnapshot() {
  return localStorage.getItem(BOOKINGS_KEY) ?? "[]";
}

function getServerBookingsSnapshot() {
  return "[]";
}

function subscribeBookings(callback: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === BOOKINGS_KEY) callback();
  };
  const handleBookingChange = () => callback();
  window.addEventListener("storage", handleStorage);
  window.addEventListener(BOOKINGS_EVENT, handleBookingChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(BOOKINGS_EVENT, handleBookingChange);
  };
}

function parseBookings(snapshot: string): Booking[] {
  try {
    const value = JSON.parse(snapshot) as Booking[];
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function AdminClient(){
 const {lang,setLang}=useLanguage();
 const t=ui[lang];
 const bookingsSnapshot=useSyncExternalStore(subscribeBookings,getBookingsSnapshot,getServerBookingsSnapshot);
 const bookings=useMemo(()=>parseBookings(bookingsSnapshot),[bookingsSnapshot]);
 const today=new Date().toISOString().slice(0,10);
 const todayLabel=lang==="RU"?"Сегодня":lang==="VI"?"Hôm nay":"Today";
 const languagesLabel=lang==="RU"?"Языки":lang==="VI"?"Ngôn ngữ":"Languages";
 return <main className="adminPage"><header className="adminHeader"><Link href="/" className="brand"><span className="brandMark">G</span><span><b>G-BEAUTY</b><small>DEMO ADMIN</small></span></Link><LanguageSwitcher lang={lang} onChange={setLang}/></header><div className="adminShell"><div className="adminTop"><div><span className="eyebrow">DEMO</span><h1>{t.adminTitle}</h1></div><Link className="button buttonSmall" href="/miniapp/">Mini App ↗</Link></div><div className="adminStats"><article><span>{t.requests}</span><b>{bookings.length}</b></article><article><span>{todayLabel}</span><b>{bookings.filter(b=>b.createdAt.slice(0,10)===today).length}</b></article><article><span>{languagesLabel}</span><b>RU · EN · VI</b></article></div><section className="adminCard"><div className="adminCardHead"><h2>{t.requests}</h2><button type="button" onClick={clearBookings}>{t.clear}</button></div>{bookings.length===0?<p className="muted">{t.noRequests}</p>:<div className="requestList">{bookings.map(b=><article key={b.id}><div><b>{b.name||"—"}</b><span>{b.contact}</span></div><div><b>{b.service}</b><span>{b.time??"—"}</span></div><time dateTime={b.createdAt}>{new Date(b.createdAt).toLocaleString()}</time></article>)}</div>}</section><section className="adminCard"><h2>{t.broadcast}</h2><p className="muted">{t.broadcastHint}</p><div className="broadcastMock"><textarea rows={4} placeholder="G‑Beauty…"/><button className="button" type="button" disabled>Send demo</button></div></section></div></main>;
}
