import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "خدمة توصيل الطرود والميل الأخير | لؤلؤة الأعمال",
  description:
    "حلول توصيل الطرود والشحنات السريعة للمتاجر الإلكترونية في المملكة العربية السعودية مع خدمات الدفع عند الاستلام والتتبع المباشر.",
};

export default function ParcelDeliveryPage() {
  return (
    <div className="page-wrapper">
      <Header />

      <section className="subpage-hero">
        <div className="subpage-hero-inner">
          <h1 className="subpage-title">توصيل الطرود والميل الأخير</h1>
          <p className="subpage-description">
            خدمات شحن وتوزيع للمتاجر الإلكترونية والشركات في مختلف مناطق المملكة،
            مع تكامل تقني مباشر وخدمات الدفع عند الاستلام وإدارة المرتجعات.
          </p>
          <div className="subpage-hero-actions">
            <Link className="btn-gold" href="/#contact">
              اطلب تسعيرة لمتجرك <span>↖</span>
            </Link>
            <Link className="link-text-underline" href="/services">
              استعرض كافة الخدمات <span>↓</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="light-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              مزايا ومواصفات خدمة الطرود
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              حلول توزيع متطورة تسهم في سرعة التسليم وتقليص نسب الإرجاع مع توفير
              بوابات دفع متعددة وتتبع إلكتروني لكل شحنة.
            </p>
          </div>
        </div>

        <div className="solutions-grid">
          <div className="solution-card">
            <div className="card-bg-number">01</div>
            <h3 className="card-title">توصيل في نفس اليوم واليوم التالي</h3>
            <p className="card-text">
              شبكة توزيع مرنة تضمن سرعة وصول الشحنات داخل المدن الرئيسية في نفس
              اليوم، وخلال 24 إلى 48 ساعة لبقية مدن ومحافظات المملكة.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">02</div>
            <h3 className="card-title">إدارة الدفع عند الاستلام (COD)</h3>
            <p className="card-text">
              تحصيل مالي موثوق ومؤتمت مع دعم أجهزة نقاط البيع المتنقلة (مدى،
              فيزا، ماستركارد)، وتسوية مالية سريعة ومنتظمة لحسابات متجرك.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">03</div>
            <h3 className="card-title">تكامل رقمي عبر API</h3>
            <p className="card-text">
              ربط مباشر مع منصات التجارة الإلكترونية لإنشاء بوالص الشحن آلياً
              ومتابعة التحديثات اللحظية لمسار كل طرد.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">04</div>
            <h3 className="card-title">إدارة المرتجعات والاستبدال</h3>
            <p className="card-text">
              آلية سلسة لاستلام المنتجات المرتجعة من باب العميل وفحصها وإعادتها
              إلى مستودعاتك مع توثيق إلكتروني كامل لحالة الشحنة.
            </p>
          </div>
        </div>
      </section>

      {/* SLA & STANDARDS */}
      <section className="cream-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              مؤشرات الأداء ومستويات الخدمة
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              نراقب مؤشرات الأداء التشغيلي بشكل دوري لضمان جودة الخدمة وانضباط
              مواعيد التسليم.
            </p>
          </div>
        </div>

        <div className="business-grid">
          <div className="business-card">
            <div className="business-num">98%</div>
            <div className="business-body">
              <h3 className="business-title">نسبة التسليم من المحاولة الأولى</h3>
              <p className="business-text">
                بفضل التنسيق المسبق مع المستلم وتحديد الوقت المناسب للتسليم بدقة.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">100%</div>
            <div className="business-body">
              <h3 className="business-title">تغطية تأمينية للشحنات</h3>
              <p className="business-text">
                حماية للمنتجات والبضائع المنقولة ضد الفقدان أو التلف أثناء النقل
                والتوزيع.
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
              طلب عرض أسعار شحن الطرود
            </h2>
          </div>
          <div className="statement-left">
            <p>
              تواصل معنا لتحديد متوسط عدد الشحنات الشهرية ونطاق التوزيع المطلوب
              والحصول على اتفاقية أسعار مخصصة لمتجرك.
            </p>
            <Link className="btn-gold" href="/#contact">
              اطلب عرض الأسعار <span>↖</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
