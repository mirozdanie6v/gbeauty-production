import type { Metadata, Viewport } from "next";
import Script from "next/script";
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
  return (
    <html lang="ru">
      <body>
        <Script src="https://telegram.org/js/telegram-web-app.js?63" strategy="beforeInteractive" />
        <Script src="https://dashboard.viiversion.com/tracker.js" strategy="afterInteractive" data-project="G-Beauty Production" />
        {children}
      </body>
    </html>
  );
}
