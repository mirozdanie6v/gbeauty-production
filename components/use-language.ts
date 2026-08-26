"use client";
import { useEffect, useState } from "react";
import { browserLang, type Lang } from "@/lib/gbeauty";
const KEY="gbeauty-lang";
export function useLanguage(){
  const [lang,setLangState]=useState<Lang>("RU");
  useEffect(()=>{ const saved=localStorage.getItem(KEY) as Lang|null; setLangState(saved && ["RU","EN","VI"].includes(saved)? saved : browserLang(navigator.language)); },[]);
  const setLang=(value:Lang)=>{ setLangState(value); localStorage.setItem(KEY,value); document.documentElement.lang=value==="RU"?"ru":value==="VI"?"vi":"en"; };
  useEffect(()=>{ document.documentElement.lang=lang==="RU"?"ru":lang==="VI"?"vi":"en"; },[lang]);
  return {lang,setLang};
}
