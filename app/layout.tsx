import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "لؤلؤة الأعمال | حلول النقل والخدمات اللوجستية",
  description:
    "نقل يواكب أعمالك. من الاستلام إلى الوجهة. ننسّق طلبات النقل والتوصيل للشركات والأنشطة التجارية، برحلة واضحة تبدأ من تفاصيل شحنتك.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
