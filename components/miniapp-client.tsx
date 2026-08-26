"use client";
import { FormEvent, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AiConsultant } from "@/components/ai-consultant";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/use-language";
import { saveBooking, services, ui } from "@/lib/gbeauty";

type View="home"|"book"|"consultant";
export function MiniAppClient(){
 const {lang,setLang}=useLanguage(); const t=ui[lang]; const [view,setView]=useState<View>("home"); const [serviceId,setServiceId]=useState(services[0].id); const [time,setTime]=useState("10:00"); const [confirmed,setConfirmed]=useState(false);
 const selected=useMemo(()=>services.find(s=>s.id===serviceId)??services[0],[serviceId]);
 const submit=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const fd=new FormData(e.currentTarget);saveBooking({service:selected.name[lang],name:String(fd.get("name")||""),contact:String(fd.get("contact")||""),time});setConfirmed(true);};
 return <main className="miniPage"><div className="phoneShell">
   <header className="miniHeader"><Link href="/" className="miniBrand"><span>G</span><div><b>G‑Beauty</b><small>Viễn Triều</small></div></Link><LanguageSwitcher lang={lang} onChange={setLang}/></header>
   {view==="home"&&<><section className="miniHero"><span className="miniPill">Nha Trang · 2 Cao Văn Bé</span><h1>{t.miniHello}</h1><p>{t.miniSub}</p><button onClick={()=>setView("book")}>{t.book}</button></section><section className="miniSection"><div className="miniTitle"><h2>{t.navServices}</h2><span>{services.length}</span></div><div className="miniServices">{services.map(s=><article key={s.id} onClick={()=>{setServiceId(s.id);setView("book")}}><Image unoptimized width={480} height={560} src={s.image} alt={s.name[lang]}/><div><h3>{s.name[lang]}</h3><p>{s.desc[lang]}</p><button type="button">{t.chooseService} →</button></div></article>)}</div></section><section className="miniExpert"><span>{t.specialist}</span><h2>Phạm Ngọc Tuấn Anh</h2><p>Thạc sĩ Bác sĩ · phẫu thuật – tạo hình thẩm mỹ</p></section></>}
   {view==="book"&&<section className="miniBooking"><button className="back" onClick={()=>{setView("home");setConfirmed(false)}}>← {t.back}</button><Image unoptimized width={900} height={600} src={selected.image} alt={selected.name[lang]}/><h1>{t.book}</h1><p className="selectedService">{selected.name[lang]}</p><form onSubmit={submit}><label>{t.time}<div className="timeGrid">{["10:00","11:30","14:00","16:30"].map(x=><button className={time===x?"selected":""} type="button" key={x} onClick={()=>setTime(x)}>{x}</button>)}</div></label><label>{t.name}<input required name="name" autoComplete="name"/></label><label>{t.contact}<input required name="contact" inputMode="tel" autoComplete="tel"/></label><button className="confirm" type="submit">{t.confirm}</button>{confirmed&&<div className="miniSuccess" aria-live="polite">✓ {t.confirmed}<small>{lang==="RU"?"Данные сохранены только локально для демонстрации.":lang==="VI"?"Dữ liệu chỉ được lưu cục bộ cho bản demo.":"Data is stored locally for demo purposes only."}</small></div>}</form></section>}
   {view==="consultant"&&<section className="miniConsult"><button className="back" onClick={()=>setView("home")}>← {t.back}</button><AiConsultant lang={lang}/></section>}
   <nav className="miniNav" aria-label="Mini App"><button onClick={()=>setView("home")}><b>⌂</b><span>{t.navServices}</span></button><button onClick={()=>setView("book")}><b>＋</b><span>{t.book}</span></button><button onClick={()=>setView("consultant")}><b>✦</b><span>{t.consultant}</span></button><Link href="/admin/"><b>▦</b><span>{t.admin}</span></Link></nav>
 </div></main>;
}
