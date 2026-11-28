import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "التراخيص والامتثال النظامي | لؤلؤة الأعمال",
  description:
    "بيانات السجل التجاري المعتمد لدى وزارة التجارة والامتثال للأنظمة واللوائح المعتمدة في المملكة العربية السعودية.",
};

export default function CompliancePage() {
  return (
    <div className="page-wrapper">
      <Header />

      <section className="subpage-hero">
        <div className="subpage-hero-inner">
          <h1 className="subpage-title">التراخيص والامتثال النظامي</h1>
          <p className="subpage-description">
            بيانات التسجيل التجاري والامتثال للأنظمة واللوائح الصادرة عن وزارة التجارة والجهات الرقابية في المملكة العربية السعودية.
          </p>
        </div>
      </section>

      {/* COMPLIANCE PILLARS RAIL */}
      <div className="feature-rail">
        <div className="rail-item">
          <strong className="rail-num">سجل تجاري</strong>
          <span>موثق بالمركز السعودي للأعمال</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">7041718227</strong>
          <span>الرقم الوطني الموحد نشط</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">وزارة التجارة</strong>
          <span>شهادة إلكترونية رسمية</span>
        </div>
        <div className="rail-item">
          <strong className="rail-num">تحقق فوري</strong>
          <span>رمز QR معتمد حكومياً</span>
        </div>
      </div>

      {/* OFFICIAL COMMERCIAL REGISTRATION CERTIFICATE & QR VERIFICATION */}
      <section className="statement-section" id="cr-verification">
        <div className="cr-cert-container">
          <div className="cr-cert-showcase">
            {/* Right: QR Code & Verification Box */}
            <div className="cr-cert-qr-pane">
              <div className="cr-qr-card">
                <span className="cr-qr-badge-top">البيانات الأساسية للسجل التجاري</span>
                <img
                  src="/cr-qr-code.png"
                  alt="رمز التحقق الإلكتروني من السجل التجاري - وزارة التجارة"
                  className="cr-qr-main-img"
                  width={200}
                  height={220}
                />
                <span className="cr-qr-id-num">7041718227</span>
                <p className="cr-qr-hint">
                  امسح الرمز بكاميرا الجوال للتحقق المباشر من صحة السجل عبر بوابة وزارة التجارة
                </p>
              </div>
            </div>

            {/* Left: Official Certificate Data */}
            <div className="cr-cert-details-pane">
              <div className="cr-gov-header">
                <div className="cr-gov-flag">
                  <span className="cr-gov-dept">المملكة العربية السعودية</span>
                  <span className="cr-gov-name">وزارة التجارة • شهادة السجل التجاري</span>
                </div>
                <div className="cr-live-status">
                  <span className="cr-status-dot" />
                  <span>حالة السجل: نشط</span>
                </div>
              </div>

              <h2 className="cr-company-title">
                مؤسسة لؤلؤة الاعمال للخدمات اللوجستية
              </h2>

              <div className="cr-specs-grid">
                <div className="cr-spec-box">
                  <span className="cr-spec-label">الرقم الوطني الموحد (السجل التجاري)</span>
                  <strong className="cr-spec-val highlight-gold">7041718227</strong>
                </div>

                <div className="cr-spec-box">
                  <span className="cr-spec-label">تاريخ الإصدار</span>
                  <strong className="cr-spec-val">15/09/2024 م</strong>
                </div>

                <div className="cr-spec-box">
                  <span className="cr-spec-label">نوع الكيان</span>
                  <strong className="cr-spec-val">مؤسسة</strong>
                </div>

                <div className="cr-spec-box">
                  <span className="cr-spec-label">حالة القيد</span>
                  <strong className="cr-spec-val cr-status-green">نشط ومحدث نظاماً</strong>
                </div>

                <div className="cr-spec-box cr-spec-full">
                  <span className="cr-spec-label">الأنشطة المرخصة</span>
                  <strong className="cr-spec-val">
                    النقل البري للبضائع، الخدمات اللوجستية المساندة، التخزين وإدارة سلاسل الإمداد وتوجيه المركبات
                  </strong>
                </div>
              </div>

              <div className="cr-actions-group">
                <a
                  href="/cr-certificate.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  معاينة شهادة السجل التجاري الرسمية <span>↖</span>
                </a>
                <span className="cr-auth-badge">
                  سجل تجاري إلكتروني موثق من المركز السعودي للأعمال
                </span>
              </div>
            </div>
          </div>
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
