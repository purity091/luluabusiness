import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "خدمة توصيل الطعام والمطابخ السحابية | لؤلؤة الأعمال",
  description:
    "حلول توصيل الطعام السريع ونقل الوجبات للمطاعم والمطابخ السحابية في المملكة وفق اشتراطات هيئة الغذاء والدواء وبلدي.",
};

export default function FoodDeliveryPage() {
  return (
    <div className="page-wrapper">
      <Header />

      <section className="subpage-hero">
        <div className="subpage-hero-inner">
          <h1 className="subpage-title">توصيل الأغذية والمطابخ السحابية</h1>
          <p className="subpage-description">
            حلول متكاملة للمطاعم وسلاسل الأغذية والمطابخ السحابية في المملكة، تضمن
            الحفاظ على جودة الأطعمة ودرجات حرارتها من لحظة خروجها من المطبخ وحتى
            تسليمها للعميل النهائي.
          </p>
          <div className="subpage-hero-actions">
            <Link className="btn-gold" href="/#contact">
              اطلب تسعيرة لأسطول المطاعم <span>↖</span>
            </Link>
            <Link className="link-text-underline" href="/services">
              استعرض كافة الخدمات <span>↓</span>
            </Link>
          </div>
        </div>
      </section>

      {/* COMPLIANCE & SAFETY STANDARDS */}
      <section className="light-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              المعايير والاشتراطات الصحية المعتمدة
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              نلتزم بلائحة اشتراطات نقل وتوصيل الأغذية الصادرة عن الهيئة العامة
              للغذاء والدواء ووزارة الشؤون البلدية والقروية والإسكان.
            </p>
          </div>
        </div>

        <div className="solutions-grid">
          <div className="solution-card">
            <div className="card-bg-number">01</div>
            <h3 className="card-title">حقائب وحوافظ حرارية معتمدة</h3>
            <p className="card-text">
              تجهيز السائقين والسيارات بحوافظ مخصصة تحافظ على حرارة الأطعمة
              الساخنة فوق 60° مئوية، وبرودة الأطعمة والمشروبات الباردة تحت 5°
              مئوية دون أي تداخل في الروائح.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">02</div>
            <h3 className="card-title">نظافة وتعقيم دوري</h3>
            <p className="card-text">
              خضوع الحقائب وحجيرات التوصيل لعمليات تعقيم وتطهير يومية معتمدة، مع
              ارتداء السائقين للزي الموحد والقفازات وفق المعايير الصحية.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">03</div>
            <h3 className="card-title">شهادات صحية لكافة المناديب</h3>
            <p className="card-text">
              حمل جميع سائقي توصيل الأغذية لشهادات صحية سارية ومفحوصة معتمدة من
              الجهات الرسمية تثبت صلاحيتهم لمناولة الأطعمة.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">04</div>
            <h3 className="card-title">تتبع وتوجيه ذكي لمسارات الذروة</h3>
            <p className="card-text">
              استخدام خوارزميات توجيه مسارات متقدمة لتقليص مدة الرحلة وتجنب
              الاختناقات المرورية، لضمان وصول الطلب في أقل وقت ممكن.
            </p>
          </div>
        </div>
      </section>

      {/* SECTOR USE CASES */}
      <section className="cream-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              الأنشطة والمنشآت الغذائية المستفيدة
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              سواء كنت تدير مطعماً راقياً أو سلسلة وجبات سريعة أو مطبخاً سحابياً،
              نوفر نموذج تشغيل يلائم متطلبات علامتك التجارية.
            </p>
          </div>
        </div>

        <div className="business-grid">
          <div className="business-card">
            <div className="business-num">01</div>
            <div className="business-body">
              <h3 className="business-title">المطابخ السحابية والمركزية</h3>
              <p className="business-text">
                تخصيص أساطيل مخصصة للمطابخ متعددة العلامات لضمان معالجة مئات
                الطلبات في أوقات الذروة وتسليمها بسرعة فائقة.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">02</div>
            <div className="business-body">
              <h3 className="business-title">سلاسل المطاعم والمقاهي</h3>
              <p className="business-text">
                توفير مناديب مخصصين بعقود تشغيل شهرية أو سنوية بمرونة تامة لتغطية
                كافة فروع السلسلة.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">03</div>
            <div className="business-body">
              <h3 className="business-title">المخابز ومتاجر الحلويات</h3>
              <p className="business-text">
                نقل لطيف ودقيق يمنع اهتزاز أو تلف الحلويات وقوالب الكيك والمخبوزات
                الحساسة مع عزل حراري كامل.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">04</div>
            <div className="business-body">
              <h3 className="business-title">شركات الإعاشة والتموين</h3>
              <p className="business-text">
                نقل وجبات الإعاشة المجهزة للمؤسسات والشركات والمواقع الإنشائية في
                شاحنات معقمة مخصصة للأغذية الساخنة والباردة.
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
              طلب تسعيرة لأسطول توصيل الأغذية
            </h2>
          </div>
          <div className="statement-left">
            <p>
              تواصل مع مسؤولي تشغيل المطاعم في لؤلؤة الأعمال لمراجعة عدد الطلبات
              اليومية ونطاقات التوزيع والحصول على خطة تسعير مخصصة.
            </p>
            <Link className="btn-gold" href="/#contact">
              اطلب تسعيرة الآن <span>↖</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
