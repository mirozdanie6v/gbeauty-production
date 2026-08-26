"use client";
import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useLanguage } from "@/components/use-language";
import { saveBooking, services, steps, ui } from "@/lib/gbeauty";

export function LandingClient(){
  const {lang,setLang}=useLanguage(); const t=ui[lang];
  const [selected,setSelected]=useState(services[0].id); const [sent,setSent]=useState(false);
  const submit=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault(); const fd=new FormData(e.currentTarget); saveBooking({service:services.find(s=>s.id===selected)?.name[lang]??selected,name:String(fd.get("name")||""),contact:String(fd.get("contact")||"")}); setSent(true); e.currentTarget.reset();};
  return <main>
    <header className="header shell" id="top">
      <a className="brand" href="#top"><span className="brandMark">G</span><span><b>G-BEAUTY</b><small>VIỄN TRIỀU · NHA TRANG</small></span></a>
      <nav aria-label="Primary"><a href="#services">{t.navServices}</a><a href="#about">{t.navAbout}</a><a href="#specialist">{t.navSpecialist}</a><a href="#contacts">{t.navContacts}</a></nav>
      <div className="headerActions"><LanguageSwitcher lang={lang} onChange={setLang}/><a className="button buttonSmall" href="#booking">{t.book}</a></div>
    </header>

    <section className="hero shell">
      <div className="heroCopy"><span className="eyebrow">{t.eyebrow}</span><h1>{t.hero1} <em>{t.hero2}</em></h1><p>{t.heroText}</p>
        <div className="heroActions"><a className="button" href="#booking">{t.choose}</a><Link className="textLink" href="/miniapp/">{t.openMini} ↗</Link></div>
        <div className="heroFacts"><span><b>4.9</b> Google</span><span><b>09:00–19:00</b> G‑Beauty</span><span><b>2 Cao Văn Bé</b> Viễn Triều</span></div>
      </div>
      <div className="heroVisual"><Image unoptimized width={1200} height={900} src={services[0].image} alt="G-Beauty aesthetic treatment"/><div className="floatingCard"><span>G‑BEAUTY VIỄN TRIỀU</span><b>{lang==="RU"?"Консультация + подбор программы":lang==="VI"?"Tư vấn + chọn liệu trình":"Consultation + treatment selection"}</b></div></div>
    </section>

    <section id="services" className="section shell"><div className="sectionHead"><div><span className="eyebrow">{t.directions}</span><h2>{t.popular}</h2></div></div>
      <div className="serviceGrid">{services.map((s,i)=><article className="serviceCard" key={s.id} onClick={()=>setSelected(s.id)}><Image unoptimized width={720} height={720} src={s.image} alt={s.name[lang]}/><div><span>0{i+1}</span><h3>{s.name[lang]}</h3><p>{s.desc[lang]}</p><a href="#booking">{t.chooseService} →</a></div></article>)}</div>
    </section>

    <section id="about" className="section soft"><div className="shell split"><div><span className="eyebrow">G‑BEAUTY</span><h2>{t.aboutTitle}</h2></div><div className="story"><p>{t.aboutText}</p><div className="quote">«Kiến Tạo Nhan Sắc Quý Nhân»<small>G‑Beauty</small></div></div></div></section>

    <section className="section shell"><div className="sectionHead"><div><span className="eyebrow">{t.how}</span><h2>{t.flow}</h2></div></div><div className="steps">{steps[lang].map(([num,title,text])=><div className="step" key={num}><b>{num}</b><h3>{title}</h3><p>{text}</p></div>)}</div></section>

    <section id="specialist" className="section shell doctor"><div className="doctorImage"><Image unoptimized width={900} height={1000} src={services[2].image} alt="G-Beauty"/></div><div><span className="eyebrow">{t.specialist}</span><h2>Phạm Ngọc Tuấn Anh</h2><h3>Thạc sĩ Bác sĩ · phẫu thuật – tạo hình thẩm mỹ</h3><p>{lang==="RU"?"Специалист, представленный на официальном сайте G‑Beauty. Финальный состав специалистов перед запуском необходимо подтвердить с клиникой.":lang==="VI"?"Chuyên gia được giới thiệu trên website chính thức của G‑Beauty. Danh sách cuối cùng cần được xác nhận với phòng khám trước khi ra mắt.":"Specialist presented on the official G‑Beauty website. The final specialist roster must be confirmed with the clinic before launch."}</p><a className="button" href="#booking">{t.book}</a></div></section>

    <section id="booking" className="section booking"><div className="shell bookingGrid"><div><span className="eyebrow">{t.booking}</span><h2>{t.bookingTitle}</h2><p>{t.bookingText}</p><a className="phone" href="tel:+84903579388">+84 903 579 388</a></div>
      <form onSubmit={submit}><label>{t.service}<select value={selected} onChange={e=>setSelected(e.target.value)}>{services.map(s=><option value={s.id} key={s.id}>{s.name[lang]}</option>)}</select></label><label>{t.name}<input required name="name" autoComplete="name"/></label><label>{t.contact}<input required name="contact" autoComplete="tel" inputMode="tel"/></label><button className="button" type="submit">{t.send}</button>{sent&&<p className="success" aria-live="polite">{t.sent}</p>}</form>
    </div></section>

    <footer id="contacts" className="footer"><div className="shell footerGrid"><div className="brand"><span className="brandMark">G</span><span><b>G-BEAUTY</b><small>VIỄN TRIỀU</small></span></div><div><b>{t.navContacts}</b><p>2 Cao Văn Bé, Bắc Nha Trang, Khánh Hòa</p></div><div><b>Phone</b><p>+84 903 579 388</p></div><div><b>Prototype</b><p><Link href="/miniapp/">Mini App ↗</Link><br/><Link href="/admin/">Demo Admin ↗</Link></p></div></div></footer>
  </main>;
}
