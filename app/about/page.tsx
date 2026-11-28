import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "من نحن | لؤلؤة الأعمال للخدمات اللوجستية",
  description:
    "تعرف على لؤلؤة الأعمال، الرؤية والرسالة والقيم المؤسسية والأسطول الحديث المعتمد من الهيئة العامة للنقل في المملكة العربية السعودية.",
};

const values = [
  {
    num: "01",
    title: "الأمان وسلامة المنقولات أولاً",
    text: "نولي سلامة البضائع والشحنات الحساسة أعلى درجات العناية، من خلال تجهيزات الحماية المتقدمة والأنظمة الاحترازية الشاملة.",
  },
  {
    num: "02",
    title: "الشفافية والموثوقية",
    text: "نؤمن بأن الثقة تُبنى على الوضوح التام في الأسعار ومواعيد التسليم وسجلات التتبع اللحظية المتاحة لعملائنا.",
  },
  {
    num: "03",
    title: "الانضباط والالتزام بالمواعيد",
    text: "ندرك أن وقت عملائنا جزء من نجاح تجارتهم، لذلك نعمل بمعدلات إنجاز قياسية وجداول تشغيلية محكمة.",
  },
  {
    num: "04",
    title: "الابتكار والتحول الرقمي",
    text: "نوظف أحدث تقنيات إنترنت الأشياء، إدارة الأساطيل، والربط الإلكتروني مع المنصات الوطنية لتقديم تجربة تشغيلية مؤتمتة.",
  },
];

export default function AboutPage() {
  return (
    <div className="page-wrapper">
      <Header />

      {/* SUBPAGE HERO BANNER */}
      <section className="subpage-hero">
        <div className="subpage-hero-inner">
          <h1 className="subpage-title">عن لؤلؤة الأعمال</h1>
          <p className="subpage-description">
            شركة وطنية متخصصة في تقديم حلول النقل والخدمات اللوجستية المتكاملة
            لقطاع الأعمال في المملكة العربية السعودية، وفق أعلى معايير الأمان
            والامتثال التنظيمي والتشغيلي.
          </p>
          <div className="subpage-hero-actions">
            <Link className="btn-gold" href="/compliance">
              استعراض التراخيص والاعتمادات <span>↖</span>
            </Link>
            <Link className="link-text-underline" href="/services">
              استكشاف الخدمات اللوجستية <span>↓</span>
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK STATS RAIL */}
      <div className="feature-rail">
        <div className="rail-item">
          <strong className="rail-num">100%</strong>
          <span>ترخيص نظامي معتمد من TGA</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">24/7</strong>
          <span>متابعة تشغيلية مستمرة</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">+50</strong>
          <span>مدينة ومحافظة مغطاة بالمملكة</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">وصل</strong>
          <span>ارتباط تقني وتتبع مؤتمت</span>
        </div>
      </div>

      {/* COMPANY STORY & VISION */}
      <section className="statement-section">
        <div className="statement-grid">
          <div className="statement-right">
            <h2 className="section-heading-dark">
              الرؤية والرسالة المؤسسية
            </h2>
          </div>
          <div className="statement-left">
            <div className="lead-copy">
              رؤيتنا:
            </div>
            <p>
              أن نكون الخيار الأول والأكثر موثوقية لمنشآت الأعمال والقطاعات
              التجارية والصحية في المملكة العربية السعودية، عبر تقديم حلول نقل
              ذكية تتسم بالاستدامة والأمان والكفاءة العالية.
            </p>
            <div className="lead-copy" style={{ marginTop: "24px" }}>
              رسالتنا:
            </div>
            <p>
              تقديم خدمات لوجستية ونقل متخصصة تتجاوز التوقعات، تجمع بين قوة الأسطول
              المجهز وحداثة الأنظمة التقنية، مع الالتزام التام بالمعايير النظامية
              والبيئية لتحقيق أعلى معدلات الرضا لشركائنا.
            </p>
          </div>
        </div>

        <div className="about-pillars">
          <span className="pillar-item">ريادة لوجستية</span>
          <span className="pillar-sep">/</span>
          <span className="pillar-item">كوادر وطنية مؤهلة</span>
          <span className="pillar-sep">/</span>
          <span className="pillar-item">تكامل تنظيمي وتقني</span>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="light-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              القيم والمبادئ التشغيلية
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              مبادئ مهنية توجه كل خطوة في عملياتنا الميدانية والإدارية لضمان
              استمرارية الشراكات الاستراتيجية مع عملائنا.
            </p>
          </div>
        </div>

        <div className="solutions-grid">
          {values.map((val) => (
            <div className="solution-card" key={val.num}>
              <div className="card-bg-number">{val.num}</div>
              <h3 className="card-title">{val.title}</h3>
              <p className="card-text">{val.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FLEET & INFRASTRUCTURE */}
      <section className="cream-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              الأسطول والقدرات التشغيلية
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              تحديث مستمر للمركبات وتجهيزات التتبع وبرامج الصيانة الدورية في
              مراكز معتمدة لضمان استمرارية التشغيل دون انقطاع.
            </p>
          </div>
        </div>

        <div className="business-grid">
          <div className="business-card">
            <div className="business-num">01</div>
            <div className="business-body">
              <h3 className="business-title">شاحنات متعددة الفئات والحمولات</h3>
              <p className="business-text">
                يضم أسطولنا سيارات فان للتوزيع الخفيف، شاحنات دينا متوسطة، وتريلات
                عملاقة تلبي احتياجات مختلف فئات الشحنات.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">02</div>
            <div className="business-body">
              <h3 className="business-title">تجهيزات تبريد متقدمة</h3>
              <p className="business-text">
                وحدات تبريد وتجميد معزولة حرارياً بالكامل، ومزودة بأنظمة تسجيل
                حراري رقمية معتمدة من هيئة الغذاء والدواء.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">03</div>
            <div className="business-body">
              <h3 className="business-title">سائقون مرخصون ومؤهلون</h3>
              <p className="business-text">
                جميع سائقينا حاصلون على بطاقات تشغيل معتمدة من هيئة النقل، ومدربون
                على القيادة الآمنة والتعامل مع البضائع الحساسة.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">04</div>
            <div className="business-body">
              <h3 className="business-title">متابعة ميدانية وغرفة تحكم</h3>
              <p className="business-text">
                فريق مراقبة متخصص يتابع حركة المركبات على الخرائط الحية ويتدخل
                فوراً لمعالجة أي طارئ على الطريق.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICIAL COMMERCIAL REGISTRATION & LEGAL ENTITY */}
      <section className="light-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              البيانات الرسمية والكيان القانوني
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              بيانات التسجيل التجاري الرسمية المعتمدة لدى وزارة التجارة والجهات الرقابية بالمملكة العربية السعودية.
            </p>
          </div>
        </div>

        <div className="about-cr-banner">
          <div className="about-cr-qr-side">
            <img
              src="/cr-qr-code.png"
              alt="رمز السجل التجاري"
              className="about-cr-qr-img"
              width={140}
              height={155}
            />
            <span className="about-cr-qr-code-num">7041718227</span>
          </div>

          <div className="about-cr-info-side">
            <span className="about-cr-badge">سجل تجاري نشط ومعتمد</span>
            <h3 className="about-cr-name">مؤسسة لؤلؤة الاعمال للخدمات اللوجستية</h3>
            <div className="about-cr-meta-list">
              <div className="about-cr-meta-item">
                <span>الرقم الوطني الموحد:</span>
                <strong>7041718227</strong>
              </div>
              <div className="about-cr-meta-item">
                <span>تاريخ الإصدار:</span>
                <strong>15/09/2024 م</strong>
              </div>
              <div className="about-cr-meta-item">
                <span>نوع الكيان:</span>
                <strong>مؤسسة</strong>
              </div>
              <div className="about-cr-meta-item">
                <span>الجهة المسجلة:</span>
                <strong>وزارة التجارة - المركز السعودي للأعمال</strong>
              </div>
            </div>
            <div className="about-cr-actions">
              <Link className="btn-gold" href="/compliance">
                تفاصيل التراخيص والاعتمادات <span>↖</span>
              </Link>
              <a
                href="/cr-certificate.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="link-text-underline"
              >
                معاينة الشهادة الرسمية <span>↖</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="statement-section">
        <div className="statement-grid">
          <div className="statement-right">
            <h2 className="section-heading-dark">
              بدء التعاقد والشراكة اللوجستية
            </h2>
          </div>
          <div className="statement-left">
            <p>
              يسعدنا في لؤلؤة الأعمال دراسة متطلبات نشاطكم التجاري وتقديم خطة نقل
              مخصصة ترفع كفاءتكم وتقلل هدركم التشغيلي.
            </p>
            <Link className="btn-gold" href="/#contact">
              تواصل مع فريقنا اليوم <span>↖</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
