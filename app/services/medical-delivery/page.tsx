import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "خدمة توصيل الأدوية والمعدات الطبية | لؤلؤة الأعمال",
  description:
    "النقل الآمن والمتخصص للأدوية والمستلزمات والأجهزة الطبية وعينات المختبرات في المملكة وفق اشتراطات الهيئة العامة للغذاء والدواء SFDA.",
};

export default function MedicalDeliveryPage() {
  return (
    <div className="page-wrapper">
      <Header />

      <section className="subpage-hero">
        <div className="subpage-hero-inner">
          <h1 className="subpage-title">توصيل الأدوية والمستلزمات الطبية</h1>
          <p className="subpage-description">
            خدمات لوجستية طبية معتمدة ومتوافقة بالكامل مع لوائح الهيئة العامة
            للغذاء والدواء ووزارة الصحة، لنقل المستحضرات الصيدلانية، اللقاحات،
            عينات الفحص المخبري، والمعدات الطبية الحساسة.
          </p>
          <div className="subpage-hero-actions">
            <Link className="btn-gold" href="/#contact">
              اطلب استشارة لنقل الإمدادات الطبية <span>↖</span>
            </Link>
            <Link className="link-text-underline" href="/services">
              استعرض كافة الخدمات <span>↓</span>
            </Link>
          </div>
        </div>
      </section>

      {/* REGULATORY STANDARDS & PROTOCOLS */}
      <section className="light-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              الاشتراطات والبروتوكولات الطبية المعتمدة
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              تخضع شحنات الأدوية والمستلزمات لرقابة مستمرة طوال مسار الرحلة لتفادي
              أي تغير في الخواص الكيميائية أو الحيوية للمستحضر.
            </p>
          </div>
        </div>

        <div className="solutions-grid">
          <div className="solution-card">
            <div className="card-bg-number">01</div>
            <h3 className="card-title">ضبط ومراقبة درجات الحرارة (GDP)</h3>
            <p className="card-text">
              تطبيق ممارسات التوزيع الجيد للأدوية، مع توفير حاويات مبردة (2° إلى
              8° مئوية) ومكيفة (15° إلى 25° مئوية) مزودة بمسجلات بيانات حرارية
              إلكترونية.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">02</div>
            <h3 className="card-title">نقل عينات المختبرات الطبية</h3>
            <p className="card-text">
              حقائب معزولة ومعتمدة بيولوجياً لنقل عينات الدم والأنسجة والتحاليل
              المخبرية بين المراكز الطبية والمختبرات المركزية بأمان تام.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">03</div>
            <h3 className="card-title">نقل وتركيب الأجهزة والمعدات</h3>
            <p className="card-text">
              شاحنات مبطنة بنظام تعليق هوائي لامتصاص الصدمات أثناء نقل أجهزة
              الأشعة، المناظير، والمعدات الطبية الدقيقة والحساسة.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">04</div>
            <h3 className="card-title">توثيق وتسليم مؤمن بالكامل</h3>
            <p className="card-text">
              سلسلة استلام وتسليم مشددة بالتحقق الرقمي لمنع الأخطاء في تسليم
              الأدوية الخاضعة للرقابة والوصفات الطبية المقيدة.
            </p>
          </div>
        </div>
      </section>

      {/* HEALTHCARE CLIENTS */}
      <section className="cream-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              المؤسسات والمراكز الصحية المستفيدة
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              نلبي احتياجات سلاسل الإمداد للقطاعين الصحيين الحكومي والخاص في مختلف
              مناطق المملكة.
            </p>
          </div>
        </div>

        <div className="business-grid">
          <div className="business-card">
            <div className="business-num">01</div>
            <div className="business-body">
              <h3 className="business-title">المستشفيات والمدن الطبية</h3>
              <p className="business-text">
                إمداد منتظم للأدوية والمحاليل والمستلزمات الجراحية والمعدات على
                مدار الساعة، بما في ذلك الحالات الطارئة.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">02</div>
            <div className="business-body">
              <h3 className="business-title">سلاسل الصيدليات ومستودعات الأدوية</h3>
              <p className="business-text">
                توزيع دوري ومنظم من المستودعات المركزية إلى فروع الصيدليات في
                مختلف المدن وفق جداول تسليم منضبطة.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">03</div>
            <div className="business-body">
              <h3 className="business-title">المختبرات ومراكز التحاليل الطبية</h3>
              <p className="business-text">
                جمع العينات الحيوية ونقلها في أسرع وقت وفق الشروط المخبرية لضمان
                دقة وصلاحية نتائج الفحص.
              </p>
            </div>
          </div>

          <div className="business-card">
            <div className="business-num">04</div>
            <div className="business-body">
              <h3 className="business-title">شركات الأجهزة والمستهلكات الطبية</h3>
              <p className="business-text">
                حلول تخزين مؤقت ونقل متخصص للمعدات الدقيقة وقطع الغيار الطبية مع
                فريق مدرب على التحميل الحذر.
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
              طلب استشارة وعرض أسعار النقل الطبي
            </h2>
          </div>
          <div className="statement-left">
            <p>
              تواصل مع مسؤولي الحسابات الطبية في لؤلؤة الأعمال لمراجعة اشتراطات
              شحناتكم وتوقيع اتفاقيات مستوى الخدمة (SLA).
            </p>
            <Link className="btn-gold" href="/#contact">
              اطلب عرض أسعار النقل الطبي <span>↖</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
