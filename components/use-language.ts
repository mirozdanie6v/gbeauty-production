"use client";
import { useCallback, useEffect, useSyncExternalStore } from "react";
import { browserLang, type Lang } from "@/lib/gbeauty";

const KEY = "gbeauty-lang";
const CHANGE_EVENT = "gbeauty-language-change";
const LANGS: readonly Lang[] = ["RU", "EN", "VI"];

function isLang(value: string | null): value is Lang {
  return value !== null && LANGS.includes(value as Lang);
}

function getClientSnapshot(): Lang {
  const saved = localStorage.getItem(KEY);
  return isLang(saved) ? saved : browserLang(navigator.language);
}

function getServerSnapshot(): Lang {
  return "RU";
}

function subscribe(callback: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === KEY) callback();
  };
  const handleChange = () => callback();
  window.addEventListener("storage", handleStorage);
  window.addEventListener(CHANGE_EVENT, handleChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CHANGE_EVENT, handleChange);
  };
}

function htmlLang(lang: Lang) {
  return lang === "RU" ? "ru" : lang === "VI" ? "vi" : "en";
}

export function useLanguage() {
  const lang = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const setLang = useCallback((value: Lang) => {
    localStorage.setItem(KEY, value);
    document.documentElement.lang = htmlLang(value);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = htmlLang(lang);
  }, [lang]);

  return { lang, setLang };
}
