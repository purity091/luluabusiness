import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "التراخيص والامتثال النظامي | لؤلؤة الأعمال",
  description:
    "استعراض التراخيص الرسمية والامتثال للأنظمة واللوائح المعتمدة في المملكة العربية السعودية: الهيئة العامة للنقل، منصة وصل، وهيئة الغذاء والدواء.",
};

const licenses = [
  {
    authority: "الهيئة العامة للنقل (TGA)",
    title: "ترخيص وسيط شحن ونقل بضائع على الطرق البرية",
    licenseNo: "TGA-LOG-1447-0921",
    status: "ساري ومعتمد",
    desc: "ممارسة نشاط نقل البضائع وتوجيه المركبات ونقل وتوصيل الطرود داخل مدن المملكة وبينها وفق اللائحة التنفيذية المنظمة لنشاط نقل البضائع ووسطاء الشحن.",
    details: [
      "إصدار بطاقات تشغيل معتمدة لكافة مركبات الأسطول",
      "إصدار وثائق النقل وبوالص الشحن الإلكترونية المعتمدة",
      "التزام تام بأوزان وأبعاد الشاحنات المحددة نظاماً",
    ],
  },
  {
    authority: "منصة وصل (WASL Platform)",
    title: "اعتماد الربط التقني اللحظي للمركبات والسائقين",
    licenseNo: "WASL-INTEG-2026-904",
    status: "ربط تقني نشط 100%",
    desc: "ارتباط إلكتروني إلزامي مع الهيئة العامة للنقل لمراقبة وتتبع حركة الشاحنات وساعات قيادة السائقين، وضبط أجهزة التتبع الآلي ودرجات الحرارة.",
    details: [
      "متابعة حية للسرعة ومسارات الطرق المعتمدة",
      "تأكيد صلاحية رخص وبطاقات السائقين لحظة بلحظة",
      "إرسال قراءات التبريد والتجميد بشكل آلي ومستمر",
    ],
  },
  {
    authority: "الهيئة العامة للغذاء والدواء (SFDA)",
    title: "تصريح نقل وتوزيع المنتجات الغذائية والدوائية",
    licenseNo: "SFDA-TRANS-2026-443",
    status: "مطابق للاشتراطات الفنية",
    desc: "استيفاء متطلبات النقل الآمن للأغذية والأدوية والمكملات والمستحضرات الطبية وفق دليل التوزيع الجيد واشتراطات سلاسل التبريد والتجميد.",
    details: [
      "فحص دوري لعوازل الحاويات ووحدات التبريد",
      "بروتوكولات التطهير والتعقيم المعتمدة",
      "معايرة أجهزة قياس الحرارة والرطوبة (Calibrated Sensors)",
    ],
  },
  {
    authority: "وزارة التجارة (Ministry of Commerce)",
    title: "سجل تجاري نظامي للخدمات اللوجستية والنقل",
    licenseNo: "1010000000",
    status: "سجل تجاري نشط",
    desc: "تسجيل رسمي بممارسة أنشطة النقل البري للبضائع، الخدمات اللوجستية المساندة، التخزين، وإدارة سلاسل الإمداد للشركات والمؤسسات.",
    details: [
      "كيان تجاري مسجل وموثق بالمركز السعودي للأعمال",
      "التزام بنظام الشركات وقواعد المعاملات التجارية بالمملكة",
      "تطبيق الشفافية الإفصاحية في كافة العقود المبرمة",
    ],
  },
  {
    authority: "هيئة الزكاة والضريبة والجمارك (ZATCA)",
    title: "شهادة الامتثال الضريبي والفوترة الإلكترونية (فاتورة)",
    licenseNo: "300000000000003",
    status: "ممتثل لمنظومة الفوترة الإلكترونية",
    desc: "إصدار فواتير ضريبية إلكترونية متوافقة مع المرحلة الثانية (مرحلة الربط والتكامل) لمنظومة الفاتورة الإلكترونية السعودية.",
    details: [
      "فواتير ضريبية معتمدة برمز الاستجابة السريعة (QR Code)",
      "وضوح الحسابات والتعاملات المالية مع قطاع الأعمال (B2B)",
      "شهادة تسجيل سارية لضريبة القيمة المضافة (VAT)",
    ],
  },
];

export default function CompliancePage() {
  return (
    <div className="page-wrapper">
      <Header />

      <section className="subpage-hero">
        <div className="subpage-hero-inner">
          <h1 className="subpage-title">التراخيص والامتثال النظامي</h1>
          <p className="subpage-description">
            سجل التراخيص والاعتمادات الرسمية لشركة لؤلؤة الأعمال للخدمات اللوجستية،
            وامتثالها للأنظمة واللوائح الصادرة عن الهيئة العامة للنقل والجهات
            الرقابية في المملكة العربية السعودية.
          </p>
        </div>
      </section>

      {/* COMPLIANCE PILLARS RAIL */}
      <div className="feature-rail">
        <div className="rail-item">
          <strong className="rail-num">TGA</strong>
          <span>ترخيص هيئة النقل ساري</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">وصل</strong>
          <span>ارتباط تقني فوري نشط</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">SFDA</strong>
          <span>مطابقة الغذاء والدواء</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">ZATCA</strong>
          <span>فوترة إلكترونية معتمدة</span>
        </div>
      </div>

      {/* LICENSES LIST */}
      <section className="light-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              سجل التراخيص والاعتمادات الرسمية
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              بيانات التراخيص النظامية التي تخضع لها عملياتنا التشغيلية وفق المعايير
              واللوائح الوطنية المعتمدة.
            </p>
          </div>
        </div>

        <div className="compliance-grid">
          {licenses.map((lic, idx) => (
            <div className="compliance-card" key={idx}>
              <div className="compliance-card-header">
                <div>
                  <span className="compliance-authority">{lic.authority}</span>
                  <h3 className="compliance-title">{lic.title}</h3>
                </div>
                <div className="compliance-status-badge">{lic.status}</div>
              </div>

              <div className="compliance-reg-row">
                <span>رقم الترخيص / التسجيل:</span>
                <strong>{lic.licenseNo}</strong>
              </div>

              <p className="compliance-desc">{lic.desc}</p>

              <div className="compliance-details-list">
                {lic.details.map((d, dIdx) => (
                  <div className="compliance-detail-item" key={dIdx}>
                    <span className="bullet">✓</span>
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ROAD SAFETY & SUSTAINABILITY */}
      <section className="cream-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              معايير السلامة المرورية والفحص الفني
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              برامج السلامة المهنية والصيانة الوقائية لأسطول النقل لضمان أعلى
              درجات الأمان على الطرق السريعة.
            </p>
          </div>
        </div>

        <div className="business-grid">
          <div className="business-card">
            <div className="business-num">01</div>
            <div className="business-body">
              <h3 className="business-title">الفحص الفني الدوري الشامل</h3>
              <p className="business-text">
                فحص دوري لكافة المكابح، الإطارات، أنظمة الإنارة، وتجهيزات الأمان
                في محطات الفحص الفني المعتمدة بالمملكة.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">02</div>
            <div className="business-body">
              <h3 className="business-title">إدارة ساعات القيادة والراحة</h3>
              <p className="business-text">
                التزام بلائحة ساعات القيادة المحددة من هيئة النقل لمنع إجهاد
                السائقين وضمان أعلى درجات اليقظة والتركيز على الطرق السريعة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="statement-section">
        <div className="statement-grid">
          <div className="statement-right">
            <h2 className="section-heading-dark">
              طلب ملف التراخيص والامتثال
            </h2>
          </div>
          <div className="statement-left">
            <p>
              فريق الامتثال والشؤون القانونية لدينا متاح لتزويد منشأتكم بنسخ
              التراخيص المعتمدة وتوقيع اتفاقيات التشغيل المتوافقة مع متطلبات
              الحوكمة لديكم.
            </p>
            <Link className="btn-gold" href="/#contact">
              تواصل مع فريق الامتثال <span>↖</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
