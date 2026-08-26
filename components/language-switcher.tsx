"use client";
import type { Lang } from "@/lib/gbeauty";
export function LanguageSwitcher({lang,onChange}:{lang:Lang;onChange:(l:Lang)=>void}){
  return <div className="langs" aria-label="Language">{(["RU","EN","VI"] as Lang[]).map(l=><button type="button" key={l} className={lang===l?"active":""} aria-pressed={lang===l} onClick={()=>onChange(l)}>{l}</button>)}</div>;
}
