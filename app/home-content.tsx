"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const services = [
  {
    id: "food-delivery",
    number: "01",
    tag: "مطاعم وإعاشة",
    title: "توصيل الطعام والمطابخ السحابية",
    desc: "حلول تشغيلية مخصصة للمطاعم وسلاسل الأغذية والمطابخ السحابية، بحوافظ حرارية معتمدة تضمن وصول الأطعمة بدرجات حرارة مضبوطة وفق اشتراطات هيئة الغذاء والدواء.",
    features: [
      "حوافظ عازلة للأطعمة الساخنة والباردة",
      "شهادات صحية لكافة المناديب",
      "تغطية مكثفة لأوقات الذروة والمطابخ المركزية",
    ],
    link: "/services/food-delivery",
  },
  {
    id: "parcel-delivery",
    number: "02",
    tag: "تجارة إلكترونية",
    title: "توصيل الطرود والميل الأخير",
    desc: "شحن سريع وتوزيع طرود من المستودعات إلى أبواب العملاء في كافة مدن المملكة، مع دعم التحصيل والدفع عند الاستلام بنقاط البيع المتنقلة والربط التقني المؤتمت.",
    features: [
      "توصيل في نفس اليوم واليوم التالي",
      "إدارة الدفع عند الاستلام (COD)",
      "ربط برمجي مباشر (API) مع المتاجر الإلكترونية",
    ],
    link: "/services/parcel-delivery",
  },
  {
    id: "medical-delivery",
    number: "03",
    tag: "صحي ودوائي",
    title: "توصيل الأدوية والمعدات الطبية",
    desc: "نقل آمن ومتخصص للمستحضرات الصيدلانية، اللقاحات، عينات المختبرات الطبية، والأجهزة الحساسة وفق معايير التوزيع الجيد (GDP) وتجهيزات معقمة بالكامل.",
    features: [
      "مراقبة حرارية ورطوبة رقمية مستمرة",
      "مركبات معقمة مجهزة بنظام تعليق هوائي",
      "سلسلة استلام وتسليم مشددة بالتحقق الرقمي",
    ],
    link: "/services/medical-delivery",
  },
  {
    id: "cold-chain",
    number: "04",
    tag: "تبريد وتجميد",
    title: "النقل والتوصيل المبرد والمجمد",
    desc: "أسطول شاحنات مجهز بأحدث وحدات التبريد والتجميد العالمية (-18° إلى +25° مئوية) ومستشعرات حرارية مرتبطة إلكترونياً بمنصة وصل التابعة لهيئة النقل.",
    features: [
      "نطاقات متعددة (تجميد -18°، تبريد +4°، مكيف +18°)",
      "ربط مباشر ولحظي مع منصة وصل الحكومية",
      "سجلات حرارية موثقة طوال مسار الشحنة",
    ],
    link: "/services/cold-chain",
  },
  {
    id: "dry-delivery",
    number: "05",
    tag: "شحن عام وتجاري",
    title: "النقل والتوصيل الجاف والشحن العام",
    desc: "نقل البضائع والمواد الجافة والسلع الاستهلاكية ومستلزمات المصانع بين مدن المملكة وداخلها عبر أسطول شاحنات متنوع السعات (تريلات، ديانات، ونيت) بحمولات كاملة وجزئية.",
    features: [
      "شاحنات مغلقة ومفتوحة بكافة الأحجام",
      "إصدار بوالص شحن ووثائق نقل إلكترونية معتمدة",
      "تثبيت وتأمين متكامل على كافة المنقولات",
    ],
    link: "/services/dry-delivery",
  },
];

const pillars = [
  {
    number: "01",
    title: "ترخيص نظامي واعتماد رسمي",
    desc: "مرخصون بالكامل من الهيئة العامة للنقل (TGA)، مع التزام تام باللوائح والربط التقني المباشر مع منصة وصل ومنظومة الفوترة الإلكترونية لهيئة الزكاة والضريبة والجمارك.",
  },
  {
    number: "02",
    title: "أسطول حديث ومجهز بالكامل",
    desc: "شاحنات وسيارات خاضعة للصيانة الدورية والفحص الفني الشامل، ومجهزة بأنظمة تتبع الأقمار الصناعية (GPS) ومستشعرات حرارية متطورة لضمان سلامة المنقولات.",
  },
  {
    number: "03",
    title: "تغطية شاملة لكافة مناطق المملكة",
    desc: "شبكة نقل ولوجستيات تمتد إلى أكثر من 50 مدينة ومحافظة، مع خطوط سير يومية منتظمة تربط العاصمة الرياض والمناطق الغربية والشرقية والجنوبية والشمالية.",
  },
  {
    number: "04",
    title: "إدارة تشغيلية وحسابات مخصصة للشركات",
    desc: "مدير حساب لوجستي مخصص لمنشأتك، وفريق عمليات ميداني متواجد على مدار 24 ساعة يتابع الشحنات ويقدم تقارير دورية تضمن استقرار وتدفق سلاسل إمدادك.",
  },
];

const workflowSteps = [
  {
    number: "01",
    title: "استلام وتوثيق الطلب",
    desc: "تسجيل بيانات الشحنة بدقة، وتحديد نوع الحمولة، وأبعادها، والموقع المفضل للاستلام والتسليم.",
  },
  {
    number: "02",
    title: "الجدولة وإصدار وثيقة النقل",
    desc: "تخصيص المركبة والسائق المرخص، وإصدار بوليصة الشحن ووثيقة النقل الإلكترونية المعتمدة من هيئة النقل.",
  },
  {
    number: "03",
    title: "التتبع وإدارة مسار الرحلة",
    desc: "متابعة حركة الشاحنة لحظة بلحظة عبر منصة وصل، مع مراقبة درجات الحرارة والجدول الزمني للوصول.",
  },
  {
    number: "04",
    title: "التسليم الآمن والإشعار الفوري",
    desc: "تسليم الشحنة في الوجهة المحددة بالحالة السليمة، وتوثيق استلام المستفيد رقمياً بإشعار إلكتروني فوري.",
  },
];

const saudiCities = [
  "الرياض",
  "جدة",
  "الدمام",
  "مكة المكرمة",
  "المدينة المنورة",
  "الخبر",
  "الجبيل",
  "الأحساء",
  "القصيم (بريدة / عنيزة)",
  "حائل",
  "تبوك",
  "أبها / خميس مشيط",
  "جازان",
  "نجران",
  "ينبع",
  "الطائف",
];

export default function HomeContent() {
  const [quoteType, setQuoteType] = useState<"single" | "corporate">("single");
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [submissionReference, setSubmissionReference] = useState("");
  const [submissionError, setSubmissionError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    phone: "",
    email: "",
    serviceType: "cold",
    pickupCity: "الرياض",
    destinationCity: "جدة",
    frequency: "monthly",
    details: "",
  });

  const serviceLabels: Record<string, string> = {
    cold: "النقل والتوصيل المبرد والمجمد (-18° إلى +4°)",
    dry: "النقل والتوصيل الجاف والشحن العام (تريلات وديانات)",
    food: "توصيل الطعام والمطابخ السحابية",
    parcels: "شحن الطرود والميل الأخير (تجارة إلكترونية)",
    medical: "نقل الأدوية والمعدات الطبية",
  };

  const frequencyLabels: Record<string, string> = {
    daily: "رحلات يومية منتظمة",
    weekly: "رحلات أسبوعية مجدولة",
    monthly: "عقد تشغيل شهري / سنوي",
    dedicated: "أسطول وسائقون مخصصون",
  };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionError("");

    const quoteTypeLabel =
      quoteType === "corporate" ? "عقد تشغيل دوري للشركات" : "طلب شحنة محددة";

    const frequencyDisplay =
      frequencyLabels[formData.frequency] || formData.frequency;

    const messageLines = [
      "السلام عليكم ورحمة الله وبركاته،",
      "أود طلب تسعيرة واستعلام عن خدمات النقل اللوجستي لدى مؤسسة لؤلؤة الأعمال:",
      "",
      `• نوع الطلب: ${quoteTypeLabel}`,
      `• اسم المنشأة / العميل: ${formData.companyName}`,
      formData.contactPerson ? `• الشخص المسؤول: ${formData.contactPerson}` : "",
      `• رقم الجوال للتواصل: ${formData.phone}`,
      formData.email ? `• البريد الإلكتروني: ${formData.email}` : "",
      `• نوع الخدمة المطلوبة: ${serviceLabels[formData.serviceType] || formData.serviceType}`,
      `• مسار الرحلة: من ${formData.pickupCity} إلى ${formData.destinationCity}`,
      frequencyDisplay ? `• وتيرة الشحن / الموعد: ${frequencyDisplay}` : "",
      formData.details ? `• تفاصيل الحمولة والمتطلبات: ${formData.details}` : "",
      "",
      "شكراً لكم، بانتظار إفادتكم بالعرض المناسب.",
    ]
      .filter((line) => line !== "")
      .join("\n");

    const targetUrl = `https://wa.me/966534565610?text=${encodeURIComponent(messageLines)}`;
    setWhatsappUrl(targetUrl);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "quote",
          quoteType: quoteTypeLabel,
          data: {
            ...formData,
            serviceType: serviceLabels[formData.serviceType] || formData.serviceType,
            frequency: frequencyDisplay,
          },
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "تعذر إرسال الطلب.");
      setSubmissionReference(result.reference || "");
      setSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error instanceof Error ? error.message : "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div className="page-wrapper">
      <Header />

      {/* HERO SECTION (Matches Reference Design) */}
      <section className="hero" id="home">
        {/* Left Side: Truck & Road Visual (Bleeding to the left edge) */}
        <div className="hero-visual" aria-hidden="true">
          <img
            src="/hero-truck-perfect.jpg"
            alt="شاحنة لؤلؤة الأعمال على طريق لوجستي بالمملكة"
            className="hero-truck-bleed"
          />
          <div className="hero-visual-fade-edge" />
          <div className="hero-visual-fade-bottom" />
          <div className="hero-caption">
            <span>مشهد توضيحي للنقل</span>
            <small>الصورة ليست لأسطول المؤسسة</small>
          </div>
        </div>

        {/* Golden Road Curve SVG */}
        <div className="hero-road-curve" aria-hidden="true">
          <svg viewBox="0 0 1440 100" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 70 C 450 110, 850 10, 1440 60"
              stroke="#CAA23C"
              strokeWidth="2.5"
              strokeDasharray="12 10"
              opacity="0.45"
            />
          </svg>
        </div>

        {/* Right Side: Content Container */}
        <div className="hero-container">
          <div className="hero-content">
            {/* Kicker with golden dash */}
            <div className="hero-eyebrow">
              <span className="eyebrow-dash" />
              <span>لؤلؤة الأعمال للخدمات اللوجستية</span>
            </div>

            {/* Majestic 4-line Headline */}
            <h1 className="hero-title">
              <span className="hero-title-line">نقلٌ يواكب</span>
              <span className="hero-title-line">أعمالك.</span>
              <span className="hero-title-line text-gold">من الاستلام إلى</span>
              <span className="hero-title-line text-gold">الوجهة.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-description">
              ننسّق طلبات النقل والتوصيل للشركات والأنشطة التجارية،
              <br className="hero-br-desktop" />
              برحلة واضحة تبدأ من تفاصيل شحنتك.
            </p>

            {/* Actions */}
            <div className="hero-buttons">
              <a className="btn-gold" href="#contact">
                <span>اطلب تسعيرة</span>
                <span className="btn-arrow">↖</span>
              </a>
              <a className="link-text-underline" href="#services-overview">
                <span>استكشف حلول النقل</span>
                <span className="text-arrow">↓</span>
              </a>
            </div>

            {/* Bottom Scroll Cue */}
            <div className="hero-scroll-cue">
              <span className="scroll-circle">↓</span>
              <span>من احتياجك إلى وجهتك</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE RAIL (Exact match to reference design) */}
      <div className="feature-rail" aria-label="معايير التشغيل اللوجستي">
        <div className="rail-item">
          <span className="rail-pill-num">01</span>
          <span>طلب واضح قبل التسعير</span>
        </div>
        <div className="rail-divider" />
        <div className="rail-item">
          <span className="rail-pill-num">02</span>
          <span>تنسيق الاستلام والوجهة</span>
        </div>
        <div className="rail-divider" />
        <div className="rail-item">
          <span className="rail-pill-num">03</span>
          <span>متابعة تفاصيل الرحلة</span>
        </div>
        <div className="rail-divider" />
        <div className="rail-item">
          <span className="rail-pill-num">04</span>
          <span>حلول مرنة لاحتياج الأعمال</span>
        </div>
      </div>

      {/* SERVICES OVERVIEW SECTION */}
      <section className="light-section" id="services-overview">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              الخدمات اللوجستية المتخصصة
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              نقدم حلول نقل متكاملة تغطي كافة مجالات التوصيل وسلاسل الإمداد
              للشركات والمنشآت التجارية بالمملكة العربية السعودية وفق المعايير
              المعتمدة.
            </p>
          </div>
        </div>

        <div className="home-services-grid">
          {services.map((srv) => (
            <article className="home-service-card" key={srv.id}>
              <div className="home-service-header">
                <span className="home-service-tag">{srv.tag}</span>
                <span className="home-service-num">{srv.number}</span>
              </div>

              <h3 className="home-service-title">{srv.title}</h3>
              <p className="home-service-desc">{srv.desc}</p>

              <ul className="home-service-features">
                {srv.features.map((feat, fIdx) => (
                  <li key={fIdx}>
                    <span className="bullet-point">◆</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="home-service-footer">
                <Link className="card-link" href={srv.link}>
                  تفاصيل الخدمة <span>↖</span>
                </Link>
                <a className="arrow-link" href="#contact">
                  طلب تسعيرة <span>↖</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHY LULU BUSINESS */}
      <section className="cream-section" id="why-us">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              مزايا التعاقد مع لؤلؤة الأعمال
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              نجمع بين قوة الأسطول الميداني ودقة التكنولوجيا والامتثال التنظيمي
              الكامل لنكون الشريك الأكثر موثوقية لأعمالك.
            </p>
          </div>
        </div>

        <div className="home-pillars-grid">
          {pillars.map((item) => (
            <div className="home-pillar-card" key={item.number}>
              <div className="home-pillar-num">{item.number}</div>
              <div className="home-pillar-content">
                <h3 className="home-pillar-title">{item.title}</h3>
                <p className="home-pillar-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WORKFLOW / PROCESS */}
      <section className="process-section" id="process">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-dark">
              منهجية العمل والرحلة اللوجستية
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc header-desc--dark">
              مسار عمل واضح ومؤتمت يضمن دقة استلام الشحنة وتتبعها وحتى تسليمها
              النهائي وفق أعلى معايير الجودة.
            </p>
          </div>
        </div>

        <div className="home-workflow-grid">
          {workflowSteps.map((step) => (
            <div className="workflow-step-card" key={step.number}>
              <div className="workflow-step-num">{step.number}</div>
              <h3 className="workflow-step-title">{step.title}</h3>
              <p className="workflow-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="process-bottom">
          <span className="process-bottom-text">
            وضوح التفاصيل والوثائق الرسمية يقلل المفاجآت ويجعل التنسيق اللوجستي
            أكثر كفاءة وأماناً.
          </span>
          <a className="arrow-link arrow-link--light" href="#contact">
            ابدأ طلبك الآن <span>↖</span>
          </a>
        </div>
      </section>

      {/* COVERAGE & REGIONS */}
      <section className="coverage-section" id="coverage">
        <div className="coverage-layout">
          {/* Left: Map Illustration */}
          <div className="coverage-map-wrapper">
            <div className="coverage-map-card">
              <img
                src="/map-illustration.png"
                alt="خريطة مسارات النقل والتوصيل بالمملكة العربية السعودية"
                className="map-image"
              />
            </div>
          </div>

          {/* Right: Info */}
          <div className="coverage-info">
            <h2 className="section-heading-light">
              شبكة النقل والمسارات بالمملكة
            </h2>
            <p className="coverage-desc">
              نغطي خطوط النقل السريعة والفرعية بين كافة المناطق الإدارية في
              المملكة العربية السعودية، مع خدمات شحن منتظمة وجدولة يومية مرنة
              تلائم وتيرة أعمالك.
            </p>

            <div className="corridors-list">
              <div className="corridor-row">
                <span className="corridor-badge">المحور الأوسط</span>
                <span className="corridor-cities">
                  الرياض، الخرج، القصيم، حائل
                </span>
              </div>
              <div className="corridor-row">
                <span className="corridor-badge">المحور الغربي</span>
                <span className="corridor-cities">
                  جدة، مكة المكرمة، المدينة المنورة، ينبع، الطائف
                </span>
              </div>
              <div className="corridor-row">
                <span className="corridor-badge">المحور الشرقي</span>
                <span className="corridor-cities">
                  الدمام، الخبر، الجبيل، الأحساء، حفر الباطن
                </span>
              </div>
              <div className="corridor-row">
                <span className="corridor-badge">المحور الجنوبي والشمالي</span>
                <span className="corridor-cities">
                  أبها، خميس مشيط، جازان، نجران، تبوك، الجوف
                </span>
              </div>
            </div>

            <div style={{ marginTop: "28px" }}>
              <a className="btn-gold" href="#contact">
                استفسر عن مسار محدد <span>↖</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SMART B2B QUOTE FORM */}
      <section className="contact-section" id="contact">
        <div className="contact-layout">
          {/* Right Column: Heading & Value Prop */}
          <div className="contact-header-col">
            <h2 className="section-heading-light">
              طلب تسعيرة لخدماتك اللوجستية
            </h2>
            <p className="contact-intro-text">
              سواء كنت بحاجة إلى شحنة فورية أو عقد تشغيل دوري لأسطول شركتك،
              يسعدنا استلام بياناتك لتقديم عرض سعر مخصص وواضح.
            </p>

            <div className="quote-checklist">
              <div className="quote-check-item">
                <span className="step-num-gold">✓</span>
                <div>
                  <strong>تسعير واضح وتنافسي:</strong> دراسة دقيقة للمسار ونوع
                  الحمولة دون أي رسوم مخفية.
                </div>
              </div>
              <div className="quote-check-item">
                <span className="step-num-gold">✓</span>
                <div>
                  <strong>وثائق وبوالص معتمدة:</strong> إصدار فوري لوثيقة النقل
                  الإلكترونية المعتمدة من هيئة النقل.
                </div>
              </div>
              <div className="quote-check-item">
                <span className="step-num-gold">✓</span>
                <div>
                  <strong>استجابة سريعة:</strong> مراجعة الطلبات والرد خلال وقت
                  قياسي عبر فريق العمليات المتخصص.
                </div>
              </div>
            </div>

            <div className="tga-contact-box" style={{ marginTop: "24px" }}>
              <p>
                <strong>الواتساب والتواصل المباشر:</strong>{" "}
                <a
                  href="https://wa.me/966534565610"
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="text-gold"
                  style={{ fontWeight: "700" }}
                >
                  +966 53 456 5610
                </a>
              </p>
              <p>
                <strong>البريد الإلكتروني للشركات:</strong> sales@luluabusiness.com
              </p>
            </div>
          </div>

          {/* Left Column: Form Card with Tabs */}
          <div className="contact-form-col">
            <div className="quote-card">
              <div className="quote-tabs-header">
                <button
                  type="button"
                  className={`quote-tab-btn ${
                    quoteType === "single" ? "quote-tab-btn--active" : ""
                  }`}
                  onClick={() => setQuoteType("single")}
                >
                  طلب شحنة فردية
                </button>
                <button
                  type="button"
                  className={`quote-tab-btn ${
                    quoteType === "corporate" ? "quote-tab-btn--active" : ""
                  }`}
                  onClick={() => setQuoteType("corporate")}
                >
                  عقد تشغيل دوري للشركات
                </button>
              </div>

              {submitted ? (
                <div className="submission-summary">
                  <div className="summary-icon">✓</div>
                  <h3 className="summary-title">تم إرسال طلبك إلى الشركة بنجاح</h3>
                  <p style={{ color: "rgba(6, 36, 59, 0.75)", fontSize: "14px", marginTop: "8px" }}>
                    رقم الطلب المرجعي: <strong>{submissionReference}</strong>. سيتواصل معك فريق الشركة بعد مراجعة البيانات.
                  </p>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp-direct"
                  >
                    <span>متابعة سريعة عبر واتساب (اختياري)</span>
                    <span>💬</span>
                  </a>

                  <div className="summary-box" style={{ marginTop: "20px" }}>
                    <p>
                      <strong>نوع الطلب:</strong>{" "}
                      {quoteType === "corporate"
                        ? "عقد تشغيل دوري للشركات"
                        : "شحنة فردية"}
                    </p>
                    <p>
                      <strong>اسم المنشأة / العميل:</strong>{" "}
                      {formData.companyName || formData.contactPerson}
                    </p>
                    <p>
                      <strong>رقم الهاتف:</strong> {formData.phone}
                    </p>
                    <p>
                      <strong>نوع الخدمة:</strong>{" "}
                      {serviceLabels[formData.serviceType] || formData.serviceType}
                    </p>
                    <p>
                      <strong>مسار الرحلة:</strong> من {formData.pickupCity} إلى{" "}
                      {formData.destinationCity}
                    </p>
                  </div>
                  <button
                    className="btn-edit"
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmissionError("");
                    }}
                  >
                    تعديل أو إرسال طلب جديد
                  </button>
                </div>
              ) : (
                <form className="quote-form-element" onSubmit={handleSubmit}>
                  {submissionError && (
                    <p className="form-error" role="alert">
                      {submissionError}
                    </p>
                  )}
                  <div className="form-grid-2">
                    <label className="form-label">
                      <span>الاسم أو اسم المنشأة *</span>
                      <input
                        required
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="اسم الشركة أو المؤسسة"
                      />
                    </label>

                    <label className="form-label">
                      <span>الشخص المسؤول</span>
                      <input
                        name="contactPerson"
                        value={formData.contactPerson}
                        onChange={handleChange}
                        placeholder="اسم مسؤول التواصل"
                      />
                    </label>
                  </div>

                  <div className="form-grid-2">
                    <label className="form-label">
                      <span>رقم الجوال للتواصل *</span>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="05XXXXXXXX"
                      />
                    </label>

                    <label className="form-label">
                      <span>البريد الإلكتروني</span>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="info@company.sa"
                      />
                    </label>
                  </div>

                  <div className="form-grid-2">
                    <label className="form-label">
                      <span>نوع الخدمة اللوجستية *</span>
                      <select
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className="form-select-field"
                      >
                        <option value="cold">نقل مبرد ومجمد (-18° إلى +4°)</option>
                        <option value="dry">نقل جاف وشحن عام (تريلات وديانات)</option>
                        <option value="food">توصيل أطعمة ومطابخ سحابية</option>
                        <option value="parcels">شحن طرود وميل أخير (متاجر إلكترونية)</option>
                        <option value="medical">نقل أدوية ومستلزمات طبية</option>
                      </select>
                    </label>

                    {quoteType === "corporate" ? (
                      <label className="form-label">
                        <span>وتيرة التعاقد المفضلة *</span>
                        <select
                          name="frequency"
                          value={formData.frequency}
                          onChange={handleChange}
                          className="form-select-field"
                        >
                          <option value="daily">رحلات يومية منتظمة</option>
                          <option value="weekly">رحلات أسبوعية مجدولة</option>
                          <option value="monthly">عقد تشغيل شهري / سنوي</option>
                          <option value="dedicated">أسطول وسائقون مخصصون</option>
                        </select>
                      </label>
                    ) : (
                      <label className="form-label">
                        <span>الموعد المطلوب للشحن</span>
                        <input
                          name="frequency"
                          value={formData.frequency}
                          onChange={handleChange}
                          placeholder="تاريخ أو وقت التحميل المفضل"
                        />
                      </label>
                    )}
                  </div>

                  <div className="form-grid-2">
                    <label className="form-label">
                      <span>مدينة الاستلام (نقطة الانطلاق) *</span>
                      <select
                        name="pickupCity"
                        value={formData.pickupCity}
                        onChange={handleChange}
                        className="form-select-field"
                      >
                        {saudiCities.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="form-label">
                      <span>مدينة التسليم (الوجهة) *</span>
                      <select
                        name="destinationCity"
                        value={formData.destinationCity}
                        onChange={handleChange}
                        className="form-select-field"
                      >
                        {saudiCities.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="form-label">
                    <span>تفاصيل الحمولة والمتطلبات الخاصة</span>
                    <textarea
                      name="details"
                      rows={4}
                      value={formData.details}
                      onChange={handleChange}
                      placeholder="اذكر نوع البضاعة، الوزن التقريبي، عدد الطبليات، وأي متطلبات تبريد أو تعليق أو رافعات هيدروليكية..."
                    />
                  </label>

                  <div className="form-action-row">
                    <span className="required-legend">
                      الحقول المعلّمة * مطلوبة • لا يُعد هذا الطلب حجزاً نهائياً
                    </span>
                    <button className="btn-gold-submit" type="submit" disabled={isSubmitting}>
                      {isSubmitting ? "جارٍ إرسال الطلب..." : "إرسال طلب التسعيرة"} <span>↖</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
