import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الشكاوى والمقترحات",
  description:
    "تواصل مع فريق لؤلؤة الأعمال لتقديم شكوى أو مقترح ومتابعة طلبك بوضوح وفق خدمات النقل واللوجستيات في السعودية.",
  alternates: { canonical: "/complaints" },
};

export default function ComplaintsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
