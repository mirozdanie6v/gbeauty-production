import { describe, expect, it } from "vitest";
import { browserLang, services, ui } from "../lib/gbeauty";
describe("G-Beauty data",()=>{
 it("detects supported browser languages",()=>{expect(browserLang("vi-VN")).toBe("VI");expect(browserLang("en-US")).toBe("EN");expect(browserLang("ru-RU")).toBe("RU")});
 it("has localized service content",()=>{for(const s of services){expect(s.name.RU).toBeTruthy();expect(s.name.EN).toBeTruthy();expect(s.name.VI).toBeTruthy();expect(s.desc.RU).toBeTruthy();expect(s.desc.EN).toBeTruthy();expect(s.desc.VI).toBeTruthy()}});
 it("has complete navigation labels",()=>{for(const lang of ["RU","EN","VI"] as const){expect(ui[lang].navServices).toBeTruthy();expect(ui[lang].book).toBeTruthy();expect(ui[lang].consultant).toBeTruthy()}});
});
