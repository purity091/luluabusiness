import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "خدمة النقل والتوصيل الجاف والشحن العام | لؤلؤة الأعمال",
  description:
    "شحن البضائع الجافة والمواد الاستهلاكية والتجارية بين المدن وداخلها في المملكة العربية السعودية مع أسطول شاحنات متنوع وتغطية شاملة.",
};

export default function DryDeliveryPage() {
  return (
    <div className="page-wrapper">
      <Header />

      <section className="subpage-hero">
        <div className="subpage-hero-inner">
          <h1 className="subpage-title">النقل والتوصيل الجاف والشحن العام</h1>
          <p className="subpage-description">
            شحن بري للبضائع العامة، المواد الجافة، السلع الاستهلاكية، والمعدات
            التجارية عبر أسطول واسع من الشاحنات المغلقة والمفتوحة المجهزة بوسائل
            التثبيت والتأمين المعتمدة.
          </p>
          <div className="subpage-hero-actions">
            <Link className="btn-gold" href="/#contact">
              اطلب تسعيرة شحن جاف <span>↖</span>
            </Link>
            <Link className="link-text-underline" href="/services">
              استعرض كافة الخدمات <span>↓</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CORE SOLUTIONS */}
      <section className="light-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              مواصفات وتجهيزات الشحن الجاف
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              إصدار وثائق النقل المعتمدة من الهيئة العامة للنقل (بيان الحمولة
              وبوالص الشحن الإلكترونية) مع حماية وتأمين كامل على البضائع.
            </p>
          </div>
        </div>

        <div className="solutions-grid">
          <div className="solution-card">
            <div className="card-bg-number">01</div>
            <h3 className="card-title">تنوع أحجام الشاحنات</h3>
            <p className="card-text">
              توفير شاحنات ونيت، دينا، شاحنات صندوقية مغلقة، وتريلات سطحة وستائر
              وجوانب، لتلائم بدقة طبيعة وحجم شحنتك دون أي هدر.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">02</div>
            <h3 className="card-title">النقل بين المدن والشحن الإقليمي</h3>
            <p className="card-text">
              خطوط سير يومية وأسبوعية تربط الرياض، جدة، الدمام، مكة المكرمة،
              المدينة المنورة، القصيم، تبوك، وعسير مع إمكانية التوصيل المباشر
              لمستودعاتك.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">03</div>
            <h3 className="card-title">توزيع المنتجات بنظام FTL و LTL</h3>
            <p className="card-text">
              خيارات الشحن بالحمولة الكاملة (Full Truckload) أو الحمولة الجزئية
              (Less than Truckload) بما يناسب حجم الشحنات الدورية.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">04</div>
            <h3 className="card-title">تثبيت وتأمين البضائع</h3>
            <p className="card-text">
              استخدام أحزمة تثبيت معتمدة ووسادات عازلة وشباك حماية تمنع انزلاق
              أو اهتزاز الشحنات أثناء الحركة على الطرق السريعة.
            </p>
          </div>
        </div>
      </section>

      {/* SECTORS SERVED */}
      <section className="cream-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              القطاعات والأنشطة التجارية المستفيدة
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              سواء كانت شحنات دورية منتظمة أو رحلات شحن خاصة، نضع خبراتنا الميدانية
              في خدمة استقرار سلاسل إمدادك.
            </p>
          </div>
        </div>

        <div className="business-grid">
          <div className="business-card">
            <div className="business-num">01</div>
            <div className="business-body">
              <h3 className="business-title">المصانع وشركات الإنتاج</h3>
              <p className="business-text">
                نقل المنتجات النهائية والمواد الخام بين مصانع المدن الصناعية
                والمستودعات ومراكز التوزيع.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">02</div>
            <div className="business-body">
              <h3 className="business-title">تجار الجملة والتجزئة</h3>
              <p className="business-text">
                إمداد المحلات والمراكز التجارية بالبضائع الجافة والمواد الاستهلاكية
                وفق جداول توريد دقيقة.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">03</div>
            <div className="business-body">
              <h3 className="business-title">شركات المقاولات والمشاريع</h3>
              <p className="business-text">
                نقل المعدات الخفيفة والمتوسطة وقطع الغيار ومواد الإنشاء إلى مواقع
                المشاريع في مختلف مناطق المملكة.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">04</div>
            <div className="business-body">
              <h3 className="business-title">شركات الأثاث والتجهيزات</h3>
              <p className="business-text">
                نقل آمن للأثاث والمفروشات والمعدات المكتبية في شاحنات صندوقية مغلقة
                تحميها من الأتربة والتقلبات الجوية.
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
              طلب تسعيرة النقل الجاف
            </h2>
          </div>
          <div className="statement-left">
            <p>
              أرسل نقطة الانطلاق والوجهة المطلوبة، وسيقوم فريق العمليات بمراجعة
              المسار وتقديم عرض سعر تنافسي مدعوم بضمانات الجودة.
            </p>
            <Link className="btn-gold" href="/#contact">
              اطلب تسعيرة النقل الجاف <span>↖</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
