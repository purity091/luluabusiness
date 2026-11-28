import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "خدمة النقل والتوصيل المبرد والمجمد | لؤلؤة الأعمال",
  description:
    "أسطول شاحنات مجهزة بأحدث تقنيات التبريد والتجميد، ومربوطة إلكترونياً بمنصة وصل لإدارة ونقل الشحنات الحساسة لدرجات الحرارة.",
};

export default function ColdChainPage() {
  return (
    <div className="page-wrapper">
      <Header />

      <section className="subpage-hero">
        <div className="subpage-hero-inner">
          <h1 className="subpage-title">النقل والتوصيل المبرد والمجمد</h1>
          <p className="subpage-description">
            أسطول حديث من سيارات وشاحنات التبريد والتجميد المصممة للتعامل مع
            درجات الحرارة المرتفعة بالمملكة، والمزودة بوحدات تبريد قياسية
            ومستشعرات تتبع مرتبطة بمنصة &quot;وصل&quot; التابعة للهيئة العامة
            للنقل.
          </p>
          <div className="subpage-hero-actions">
            <Link className="btn-gold" href="/#contact">
              اطلب تسعيرة شاحنات التبريد <span>↖</span>
            </Link>
            <Link className="link-text-underline" href="/services">
              استعرض كافة الخدمات <span>↓</span>
            </Link>
          </div>
        </div>
      </section>

      {/* TEMPERATURE ZONES */}
      <section className="light-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              نطاقات درجات الحرارة المتاحة
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              شاحنات مجهزة بوحدات عزل وتبريد تتيح ضبط درجات الحرارة المناسبة لكل
              صنف من المنتجات بدقة.
            </p>
          </div>
        </div>

        <div className="solutions-grid">
          <div className="solution-card">
            <div className="card-bg-number">-18°</div>
            <h3 className="card-title">نطاق التجميد الشديد (-18° إلى -25° مئوية)</h3>
            <p className="card-text">
              مخصص للحوم والأسماك المجمدة، الدواجن، والآيس كريم، لضمان بقائها في
              حالة صلابة تامة ومنع أي ذوبان أو تلف أثناء النقل.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">+4°</div>
            <h3 className="card-title">نطاق التبريد الطازج (+2° إلى +8° مئوية)</h3>
            <p className="card-text">
              مناسب لمنتجات الألبان والأجبان، البيض، اللحوم الطازجة، الزهور،
              والمستحضرات الدوائية واللقاحات التي تتطلب برودة معتدلة ومستقرة.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">+18°</div>
            <h3 className="card-title">نطاق النقل المكيف (+15° إلى +25° مئوية)</h3>
            <p className="card-text">
              يناسب الشوكولاتة والحلويات الفاخرة، المكملات الغذائية، ومستحضرات
              التجميل التي تتأثر بحرارة الصيف المرتفعة.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">وصل</div>
            <h3 className="card-title">ربط إلكتروني فوري بمنصة وصل</h3>
            <p className="card-text">
              تزويد العميل بسجل حراري موثق رقمياً يسجل قراءات الحرارة كل بضع دقائق
              طوال مسار الشحنة، لتقديمه كإثبات امتثال للجهات الرقابية.
            </p>
          </div>
        </div>
      </section>

      {/* FLEET CAPACITIES */}
      <section className="cream-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              فئات وسعات الأسطول المبرد
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              خيارات تلائم مختلف أحجام الشحنات، من التوزيع الخفيف داخل الأحياء
              وحتى الشحن الكبير بين المستودعات والموانئ.
            </p>
          </div>
        </div>

        <div className="business-grid">
          <div className="business-card">
            <div className="business-num">01</div>
            <div className="business-body">
              <h3 className="business-title">سيارات فان وتوزيع خفيف مبرد</h3>
              <p className="business-text">
                حمولة 1 إلى 2 طن، مخصصة للتوصيل السريع داخل المدن، والمتاجر
                الصغيرة، والمطاعم، وسلاسل السوبرماركت.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">02</div>
            <div className="business-body">
              <h3 className="business-title">شاحنات دينا مبردة متوسطة</h3>
              <p className="business-text">
                حمولة 4 إلى 7 أطنان، مجهزة برافعات هيدروليكية لتسهيل عمليات
                التفريغ السريع في نقاط البيع والتجزئة.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">03</div>
            <div className="business-body">
              <h3 className="business-title">تريلات ومقطورات مبردة ضخمة</h3>
              <p className="business-text">
                سعة تصل إلى 26 إلى 30 طبلية (Pallet) لنقل الكميات الكبرى بين
                المدن، والمستودعات المركزية والمصانع وموانئ المملكة.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">04</div>
            <div className="business-body">
              <h3 className="business-title">عقود تشغيل دورية وتأجير مخصص</h3>
              <p className="business-text">
                تخصيص مركبات مبردة بعقود سنوية كاملة الصيانة مع سائقين مدربين أو
                بنظام الرحلة المنفردة حسب الحاجة.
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
              طلب تسعيرة النقل المبرد والمجمد
            </h2>
          </div>
          <div className="statement-left">
            <p>
              تواصل مع فريق العمليات لمراجعة مسارات شحناتكم المبردة ونوع البضاعة
              والحصول على عرض سعر تشغيلي مخصص.
            </p>
            <Link className="btn-gold" href="/#contact">
              طلب تسعيرة النقل المبرد <span>↖</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
