"use client";
import { FormEvent, useState } from "react";
import { services, ui, type Lang } from "@/lib/gbeauty";

function answerFor(question:string,lang:Lang){
  const q=question.toLowerCase();
  const hifu = services[0];
  const bio = services[2];
  if(q.includes("lift")||q.includes("лифт")||q.includes("nâng")) return lang==="RU"?`Для запроса на лифтинг в каталоге есть ${hifu.name.RU}. Окончательный выбор — после консультации специалиста.`:lang==="VI"?`Với nhu cầu nâng cơ, danh mục có ${hifu.name.VI}. Lựa chọn cuối cùng cần tư vấn trực tiếp.`:`For lifting, the catalog includes ${hifu.name.EN}. Final selection should follow a specialist consultation.`;
  if(q.includes("eye")||q.includes("глаз")||q.includes("mắt")) return lang==="RU"?`Для ухода за зоной вокруг глаз можно посмотреть ${bio.name.RU}. Специалист уточнит состояние кожи и противопоказания.`:lang==="VI"?`Có thể xem ${bio.name.VI} cho vùng quanh mắt. Chuyên gia sẽ đánh giá da và chống chỉ định.`:`For the eye area, consider ${bio.name.EN}. A specialist should assess your skin and contraindications.`;
  return lang==="RU"?"Я могу помочь сориентироваться по услугам G‑Beauty. Опишите цель: лифтинг, качество кожи, зона глаз или коррекция морщин.":lang==="VI"?"Tôi có thể giúp bạn định hướng dịch vụ G‑Beauty. Hãy mô tả mục tiêu: nâng cơ, chất lượng da, vùng mắt hoặc nếp nhăn.":"I can help you navigate G‑Beauty services. Tell me your goal: lifting, skin quality, eye area or wrinkle correction.";
}
export function AiConsultant({lang}:{lang:Lang}){
  const t=ui[lang]; const [q,setQ]=useState(""); const [a,setA]=useState("");
  const submit=(e:FormEvent)=>{e.preventDefault(); if(q.trim()) setA(answerFor(q,lang));};
  return <section className="consultantCard" aria-labelledby="consultant-title"><span className="eyebrow">AI DEMO</span><h2 id="consultant-title">{t.consultant}</h2><p>{t.disclaimer}</p><form onSubmit={submit}><input value={q} onChange={e=>setQ(e.target.value)} placeholder={t.askPlaceholder} aria-label={t.askPlaceholder}/><button type="submit" className="button">{t.ask}</button></form>{a&&<div className="assistantAnswer" aria-live="polite">{a}</div>}</section>;
}
