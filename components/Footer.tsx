"use client";

import Link from "next/link";

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-top-grid">
        {/* Right: Brand, Summary & Official Saudi Licensing Info */}
        <div className="footer-brand-col">
          <Link className="footer-brand" href="/">
            <img
              src="/brand-logo-white.png"
              alt="لؤلؤة الأعمال للخدمات اللوجستية"
              className="footer-logo-img"
              width={200}
              height={50}
            />
          </Link>
          <p className="footer-brand-text">
            حلول نقل وخدمات لوجستية متطورة تلبي متطلبات الأعمال وتواكب مسيرة
            التحول في المملكة العربية السعودية، بالتزام كامل بأعلى معايير الجودة
            والسلامة والامتثال التنظيمي.
          </p>

          <div className="footer-licensing-badges">
            <span className="license-tag">مرخص من الهيئة العامة للنقل (TGA)</span>
            <span className="license-tag">ربط إلكتروني مباشر مع منصة وصل</span>
            <span className="license-tag">مطابق لاشتراطات هيئة الغذاء والدواء (SFDA)</span>
          </div>

          {/* Official Ministry of Commerce QR Badge */}
          <div className="footer-cr-badge">
            <Link href="/compliance" className="footer-cr-link" title="التحقق من السجل التجاري">
              <img
                src="/cr-qr-code.png"
                alt="رمز التحقق من السجل التجاري - وزارة التجارة"
                className="footer-qr-img"
                width={70}
                height={78}
              />
            </Link>
            <div className="footer-cr-info">
              <span className="footer-cr-org">وزارة التجارة • السجل التجاري</span>
              <strong className="footer-cr-name">مؤسسة لؤلؤة الاعمال للخدمات اللوجستية</strong>
              <span className="footer-cr-num">
                الرقم الوطني الموحد: <strong>7041718227</strong> (نشط)
              </span>
            </div>
          </div>
        </div>

        {/* Center-Right: Services Links */}
        <div className="footer-nav-col">
          <span className="footer-nav-title">الخدمات اللوجستية</span>
          <div className="footer-links-list">
            <Link href="/services/food-delivery">توصيل الطعام والمطابخ السحابية</Link>
            <Link href="/services/parcel-delivery">توصيل الطرود والميل الأخير</Link>
            <Link href="/services/medical-delivery">توصيل الأدوية والمعدات الطبية</Link>
            <Link href="/services/cold-chain">النقل والتوصيل المبرد والمجمد</Link>
            <Link href="/services/dry-delivery">النقل والتوصيل الجاف والشحن العام</Link>
          </div>
        </div>

        {/* Center-Left: Legal & Regulatory Requirements */}
        <div className="footer-nav-col">
          <span className="footer-nav-title">الامتثال والمتطلبات النظامية</span>
          <div className="footer-links-list">
            <Link href="/about">من نحن ورؤيتنا</Link>
            <Link href="/compliance">التراخيص والامتثال النظامي</Link>
            <Link href="/consumer-rights">حقوق والتزامات المستفيدين</Link>
            <Link href="/complaints">العناية بالمستفيدين والشكاوى</Link>
            <Link href="/terms">الشروط والأحكام</Link>
            <Link href="/privacy">سياسة الخصوصية وحماية البيانات (PDPL)</Link>
          </div>
        </div>

        {/* Left: Instant Contact & Quote Action */}
        <div className="footer-cta-col">
          <p className="footer-cta-prompt">لديك احتياج لوجستي أو تعاقد دوري؟</p>
          <Link className="footer-cta-link" href="/#contact">
            لنبدأ بالتفاصيل <span>↖</span>
          </Link>
          <p className="footer-cta-sub">
            فريق العمليات متواجد على مدار الساعة للرد على استفساراتكم ومراجعة
            متطلبات التشغيل.
          </p>
          <div className="footer-contact-mini">
            <span>الرقم الموحد / خدمة العملاء: 920000000</span>
            <span>البريد الإلكتروني: support@lulubusiness.sa</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Commercial Registration, VAT & Copyright */}
      <div className="footer-bottom-row">
        <div className="footer-reg-info">
          <span>مؤسسة لؤلؤة الاعمال للخدمات اللوجستية</span>
          <span className="sep">•</span>
          <span>الرقم الوطني الموحد (السجل التجاري): 7041718227</span>
          <span className="sep">•</span>
          <span>تاريخ الإصدار: 15/09/2024</span>
          <span className="sep">•</span>
          <span>حالة السجل: نشط</span>
        </div>
        <div className="footer-copy">
          © {new Date().getFullYear()} لؤلؤة الأعمال للخدمات اللوجستية. جميع الحقوق محفوظة.
        </div>
        <button
          className="footer-to-top"
          onClick={scrollToTop}
          type="button"
          aria-label="العودة للأعلى"
        >
          العودة للأعلى ↑
        </button>
      </div>
    </footer>
  );
}
