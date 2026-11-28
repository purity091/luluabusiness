import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "الخدمات اللوجستية | لؤلؤة الأعمال",
  description:
    "استعراض كافة الخدمات اللوجستية وحلول النقل المعتمدة في المملكة العربية السعودية: توصيل الطعام، توصيل الطرود، الأدوية والمعدات الطبية، النقل المبرد، والنقل الجاف.",
};

const mainServices = [
  {
    id: "food-delivery",
    number: "01",
    title: "توصيل الطعام والمطابخ السحابية",
    subtitle: "حفظ حراري معتمد ومطابقة لاشتراطات سلامة الغذاء",
    description:
      "تنسيق حركة وتوصيل الوجبات من المطابخ المركزية والسحابية والمطاعم إلى نقاط البيع والمستهلكين، مع حوافظ حرارية معزولة تحافظ على درجات الحرارة المطلوبة.",
    highlights: [
      "حوافظ حرارية معتمدة ساخنة وباردة",
      "شهادات صحية لكافة مناديب التوصيل",
      "تغطية مكثفة لنقاط البيع وأوقات الذروة",
    ],
    link: "/services/food-delivery",
  },
  {
    id: "parcel-delivery",
    number: "02",
    title: "توصيل الطرود والميل الأخير",
    subtitle: "شحن وتوزيع سريع للتجارة الإلكترونية والشركات",
    description:
      "توصيل الشحنات والطرود من المستودعات إلى أبواب العملاء في مختلف مدن المملكة، مع دعم الدفع عند الاستلام (COD) وربط تقني مؤتمت وإدارة المرتجعات.",
    highlights: [
      "توصيل سريع في نفس اليوم واليوم التالي",
      "تحصيل ودفع عند الاستلام بنقاط البيع (POS)",
      "ربط برمجي مباشر (API) مع المتاجر الإلكترونية",
    ],
    link: "/services/parcel-delivery",
  },
  {
    id: "medical-delivery",
    number: "03",
    title: "توصيل الأدوية والمعدات الطبية",
    subtitle: "نقل آمن للمستحضرات الحيوية والمستلزمات الصيدلانية",
    description:
      "نقل متخصص للأدوية، عينات المختبرات الطبية، والمستلزمات الصحية وفق معايير التوزيع الجيد (GDP) وتجهيزات معقمة تضمن استقرار المواد الحساسة.",
    highlights: [
      "مراقبة رقمية مستمرة للحرارة والرطوبة",
      "حجيرات معقمة ونظام تعليق ماص للصدمات",
      "سلسلة استلام وتسليم مشددة بالتحقق الرقمي",
    ],
    link: "/services/medical-delivery",
  },
  {
    id: "cold-chain",
    number: "04",
    title: "النقل والتوصيل المبرد والمجمد",
    subtitle: "سلسلة تبريد ذكية مرتبطة لحظياً بمنصة وصل",
    description:
      "أسطول متكامل من شاحنات التبريد والتجميد (-18° إلى +25° مئوية) لنقل اللحوم، الألبان، الأغذية الطازجة والمستحضرات الدوائية وفق الاشتراطات القياسية.",
    highlights: [
      "نطاقات حرارية متعددة (تجميد وتبريد وتكييف)",
      "ربط إلكتروني فوري مع منصة وصل الحكومية",
      "سجلات حرارية موثقة طوال مسار الشحنة",
    ],
    link: "/services/cold-chain",
  },
  {
    id: "dry-delivery",
    number: "05",
    title: "النقل والتوصيل الجاف والشحن العام",
    subtitle: "شحن البضائع والسلع التجارية بمختلف الحمولات",
    description:
      "حلول شحن بري للبضائع العامة، المواد الجافة، والسلع التجارية بين المدن وداخلها، عبر شاحنات مجهزة (تريلات، ديانات، ونيت) بحمولات كاملة وجزئية.",
    highlights: [
      "شاحنات مغلقة ومفتوحة بجميع الفئات والسعات",
      "إصدار وثائق نقل رسمية وبوالص شحن معتمدة",
      "تغطية جغرافية يومية تربط كافة مناطق المملكة",
    ],
    link: "/services/dry-delivery",
  },
];

const industries = [
  {
    number: "01",
    title: "قطاع الأغذية والمطاعم والضيافة",
    text: "توصيل الوجبات والإعاشة اليومية وحفظ المواد الغذائية الأولية بدرجات حرارة مضبوطة تمنع التلف.",
  },
  {
    number: "02",
    title: "المتاجر والمنصات الإلكترونية",
    text: "خدمات الميل الأخير، إدارة الشحنات الكثيفة، الدفع الإلكتروني، وتوزيع سريع للطرود.",
  },
  {
    number: "03",
    title: "المستشفيات وسلاسل الصيدليات",
    text: "توريد الأدوية والمعدات الطبية وعينات التحاليل ببروتوكولات صحية ووثائق رسمية.",
  },
  {
    number: "04",
    title: "المصانع والمنشآت التجارية",
    text: "نقل المواد الخام والمنتجات الجاهزة بين المستودعات والموانئ ومراكز التوزيع بالمملكة.",
  },
];

export default function ServicesPage() {
  return (
    <div className="page-wrapper">
      <Header />

      {/* SUBPAGE HERO BANNER */}
      <section className="subpage-hero">
        <div className="subpage-hero-inner">
          <h1 className="subpage-title">الخدمات اللوجستية وحلول النقل</h1>
          <p className="subpage-description">
            منظومة خدمات النقل والتوصيل المتخصصة للمنشآت والشركات التجارية في
            المملكة العربية السعودية، بأسطول حديث ومعتمد وأنظمة تتبع وربط
            إلكتروني مباشر مع المنصات الحكومية.
          </p>
          <div className="subpage-hero-actions">
            <Link className="btn-gold" href="/#contact">
              اطلب تسعيرة لخدماتك <span>↖</span>
            </Link>
            <a className="link-text-underline" href="#services-grid">
              استكشف الخدمات <span>↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* QUICK VALUE RAIL */}
      <div className="feature-rail">
        <div className="rail-item">
          <strong className="rail-num">01</strong>
          <span>أسطول معتمد ومفحوص</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">02</strong>
          <span>ربط مباشر بمنصة وصل</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">03</strong>
          <span>تتبع حراري ومكاني لحظي</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">04</strong>
          <span>تغطية تشمل كافة مدن المملكة</span>
        </div>
      </div>

      {/* SERVICES GRID */}
      <section className="light-section" id="services-grid">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              خدمات النقل المتخصصة
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              نراجع تفاصيل كل شحنة ومسار الرحلة لنحدد فئة الشاحنة والتجهيزات
              المناسبة لنشاطك التجاري.
            </p>
          </div>
        </div>

        <div className="solutions-grid">
          {mainServices.map((srv) => (
            <article className="solution-card" key={srv.id} id={srv.id}>
              <div className="card-bg-number">{srv.number}</div>
              <h3 className="card-title">{srv.title}</h3>
              <p
                style={{
                  color: "var(--gold)",
                  fontSize: "13px",
                  fontWeight: "600",
                  marginBottom: "12px",
                }}
              >
                {srv.subtitle}
              </p>
              <p className="card-text">{srv.description}</p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  marginBottom: "24px",
                  fontSize: "13px",
                  color: "#475962",
                }}
              >
                {srv.highlights.map((h, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span style={{ color: "var(--gold)" }}>◆</span>
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "auto",
                  paddingTop: "16px",
                  borderTop: "1px solid var(--line-light)",
                }}
              >
                <Link className="card-link" href={srv.link}>
                  تفاصيل الخدمة <span>↖</span>
                </Link>
                <Link
                  className="arrow-link"
                  href="/#contact"
                  style={{ fontSize: "13px" }}
                >
                  طلب تسعيرة <span>↖</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTORS SECTION */}
      <section className="cream-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              القطاعات والأنشطة التجارية المستفيدة
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              حلول تشغيلية متكاملة تدعم سلاسل الإمداد ومعدلات الاستهلاك والتوريد
              لمختلف الأنشطة التجارية.
            </p>
          </div>
        </div>

        <div className="business-grid">
          {industries.map((ind) => (
            <div className="business-card" key={ind.number}>
              <div className="business-num">{ind.number}</div>
              <div className="business-body">
                <h3 className="business-title">{ind.title}</h3>
                <p className="business-text">{ind.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COMPLIANCE & SAFETY STATEMENT */}
      <section className="statement-section">
        <div className="statement-grid">
          <div className="statement-right">
            <h2 className="section-heading-dark">
              التراخيص والامتثال التشغيلي
            </h2>
          </div>
          <div className="statement-left">
            <div className="lead-copy">
              أمان تشغيلي وقانوني كامل لشركتك.
            </div>
            <p>
              كافة شاحناتنا وسائقينا خاضعون لاشتراطات الهيئة العامة للنقل (TGA)، مع
              ارتباط فوري بمنصة &quot;وصل&quot; الحكومية وإصدار وثائق نقل رسمية
              تضمن حقوقك الكاملة في كل شحنة.
            </p>
            <p>
              نطبق اشتراطات الهيئة العامة للغذاء والدواء لنقل المواد الغذائية
              والطبية مع سجلات رقمية موثقة لدرجات الحرارة.
            </p>
            <div style={{ marginTop: "24px" }}>
              <Link className="btn-gold" href="/compliance">
                استعرض تفاصيل التراخيص <span>↖</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="about-pillars">
          <span className="pillar-item">مرخص من هيئة النقل</span>
          <span className="pillar-sep">/</span>
          <span className="pillar-item">منصة وصل نشطة</span>
          <span className="pillar-sep">/</span>
          <span className="pillar-item">مطابقة اشتراطات الغذاء والدواء</span>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="light-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              طلب تسعيرة لخدماتك اللوجستية
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              تواصل معنا اليوم وسيقوم فريق العمليات بمراجعة مسارات الشحن وتقديم
              عرض سعر مخصص يلائم متطلبات نشاطك.
            </p>
            <div style={{ marginTop: "24px" }}>
              <Link className="btn-gold" href="/#contact">
                اطلب تسعيرة مخصصة <span>↖</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
