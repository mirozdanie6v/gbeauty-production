import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "G-Beauty Viễn Triều — эстетическая клиника в Нячанге",
  description: "G-Beauty Viễn Triều: услуги, специалисты, консультация и запись в Нячанге.",
  applicationName: "G-Beauty Viễn Triều",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#245d50",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
