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
        {/* Column 1: Brand & Contact Info */}
        <div className="footer-col footer-col--brand">
          <Link className="footer-brand" href="/">
            <img
              src="/brand-logo-white.png"
              alt="لؤلؤة الأعمال للخدمات اللوجستية"
              className="footer-logo-img"
              width={220}
              height={50}
            />
          </Link>
          <p className="footer-desc">
            حلول نقل وخدمات لوجستية متطورة تلبي متطلبات الأعمال وتواكب مسيرة
            التحول في المملكة العربية السعودية، بالتزام كامل بأعلى معايير الجودة
            والسلامة والامتثال التنظيمي.
          </p>

          <div className="footer-contact-items">
            <div className="footer-contact-line">
              <span className="contact-label">واتساب / التواصل المباشر:</span>
              <a
                href="https://wa.me/966534565610"
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="contact-val"
              >
                +966 53 456 5610
              </a>
            </div>
            <div className="footer-contact-line">
              <span className="contact-label">البريد الإلكتروني:</span>
              <a href="mailto:sales@luluabusiness.com" dir="ltr" className="contact-val">
                sales@luluabusiness.com
              </a>
            </div>
          </div>
        </div>

        {/* Column 2: Logistics Services */}
        <div className="footer-col">
          <span className="footer-col-title">الخدمات اللوجستية</span>
          <ul className="footer-nav-list">
            <li>
              <Link href="/services/food-delivery">توصيل الطعام والمطابخ السحابية</Link>
            </li>
            <li>
              <Link href="/services/parcel-delivery">توصيل الطرود والميل الأخير</Link>
            </li>
            <li>
              <Link href="/services/medical-delivery">توصيل الأدوية والمعدات الطبية</Link>
            </li>
            <li>
              <Link href="/services/cold-chain">النقل والتوصيل المبرد والمجمد</Link>
            </li>
            <li>
              <Link href="/services/dry-delivery">النقل والتوصيل الجاف والشحن العام</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Compliance & Legal */}
        <div className="footer-col">
          <span className="footer-col-title">الامتثال والأنظمة</span>
          <ul className="footer-nav-list">
            <li>
              <Link href="/compliance">التراخيص والامتثال النظامي</Link>
            </li>
            <li>
              <Link href="/about">عن لؤلؤة الأعمال ورؤيتنا</Link>
            </li>
            <li>
              <Link href="/consumer-rights">حقوق والتزامات المستفيدين</Link>
            </li>
            <li>
              <Link href="/complaints">العناية بالمستفيدين والشكاوى</Link>
            </li>
            <li>
              <Link href="/privacy">حماية البيانات والخصوصية</Link>
            </li>
            <li>
              <Link href="/terms">الشروط والأحكام</Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Commercial Registration & Large QR Code */}
        <div className="footer-col footer-col--cr">
          <span className="footer-col-title">السجل التجاري والتوثيق</span>
          <div className="footer-qr-card-large">
            <div className="footer-qr-img-wrap">
              <img
                src="/cr-qr-code.png"
                alt="رمز التحقق من السجل التجاري - وزارة التجارة"
                className="footer-qr-large-img"
                width={140}
                height={155}
              />
            </div>
            <div className="footer-qr-card-info">
              <span className="footer-qr-label">الرقم الوطني الموحد:</span>
              <strong className="footer-qr-num">7041718227</strong>
              <div className="footer-qr-status">
                <span className="status-dot-green" />
                <span>سجل تجاري نشط ومعتمد</span>
              </div>
              <Link href="/compliance#cr-verification" className="footer-qr-verify-link">
                عرض بيانات السجل والترخيص <span>↖</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright & Navigation */}
      <div className="footer-bottom-row">
        <div className="footer-copy">
          © {new Date().getFullYear()} مؤسسة لؤلؤة الاعمال للخدمات اللوجستية. جميع الحقوق محفوظة.
        </div>
        <div className="footer-bottom-links">
          <Link href="/terms">الشروط والأحكام</Link>
          <span className="sep">•</span>
          <Link href="/privacy">الخصوصية</Link>
          <span className="sep">•</span>
          <Link href="/compliance">التراخيص</Link>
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

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/966534565610?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D9%88%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AE%D8%AF%D9%85%D8%A7%D8%AA%20%D9%84%D8%A4%D9%84%D8%A4%D8%A9%20%D8%A7%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84%20%D9%84%D9%84%D8%AE%D8%AF%D9%85%D8%A7%D8%AA%20%D8%A7%D9%84%D9%84%D9%88%D8%AC%D8%B3%D8%AA%D9%8A%D8%A9."
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-btn"
        aria-label="تواصل معنا عبر واتساب"
        title="تواصل مباشر عبر واتساب"
      >
        <svg
          viewBox="0 0 24 24"
          width="32"
          height="32"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.698c.969.586 1.761.895 2.796.896h.005c3.181 0 5.767-2.586 5.768-5.766 0-1.542-.601-2.991-1.692-4.082s-2.54-1.701-4.081-1.703zm0-2.172c4.418 0 8 3.582 8 8 0 1.748-.564 3.37-1.523 4.693l1.523 5.307-5.463-1.433c-1.282.784-2.778 1.233-4.537 1.233-4.418 0-8-3.582-8-8s3.582-8 8-8z" />
          <path d="M15.545 13.914c-.198-.099-1.171-.578-1.353-.644-.182-.066-.314-.099-.446.099s-.512.644-.627.776-.231.149-.429.05c-.198-.099-.838-.309-1.597-.986-.591-.528-.989-1.179-1.105-1.378s-.012-.306.087-.405c.089-.089.198-.231.297-.347s.132-.198.198-.33c.066-.132.033-.248-.017-.347s-.446-1.074-.611-1.47c-.161-.386-.325-.334-.446-.34l-.38-.007c-.132 0-.347.05-.528.248s-.694.677-.694 1.652.71 1.916.809 2.048c.099.132 1.398 2.134 3.387 2.991.473.204.843.326 1.131.418.476.151.909.13 1.251.079.382-.057 1.171-.479 1.336-.941.165-.462.165-.859.116-.941-.049-.082-.181-.132-.379-.231z" />
        </svg>
        <span className="floating-whatsapp-tooltip">تواصل عبر واتساب</span>
      </a>
    </footer>
  );
}
