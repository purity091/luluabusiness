"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [careDropdown, setCareDropdown] = useState(false);
  const pathname = usePathname();

  const isCurrent = (href: string) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname?.startsWith(href)) return true;
    return false;
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Brand Logo on the Right */}
        <Link
          className="brand"
          href="/"
          aria-label="لؤلؤة الأعمال للخدمات اللوجستية"
        >
          <img
            src="/brand-logo-transparent.png"
            alt="لؤلؤة الأعمال للخدمات اللوجستية"
            className="brand-logo-img"
            width={220}
            height={55}
          />
        </Link>

        {/* Navigation in Center (Logically ordered for logistics business) */}
        <nav className={`nav ${menuOpen ? "nav--open" : ""}`}>
          {/* 1. الرئيسية */}
          <Link
            href="/"
            className={isCurrent("/") ? "nav-link--active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            الرئيسية
          </Link>

          {/* 2. الخدمات اللوجستية */}
          <div
            className="nav-dropdown-wrapper"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <Link
              href="/services"
              className={`nav-dropdown-trigger ${
                isCurrent("/services") ? "nav-link--active" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              خدماتنا اللوجستية
              <span className="dropdown-caret">▾</span>
            </Link>

            <div
              className={`nav-dropdown-menu ${
                servicesDropdown ? "dropdown-open" : ""
              }`}
            >
              <Link
                href="/services/cold-chain"
                onClick={() => {
                  setServicesDropdown(false);
                  setMenuOpen(false);
                }}
              >
                النقل والتوصيل المبرد والمجمد
              </Link>
              <Link
                href="/services/dry-delivery"
                onClick={() => {
                  setServicesDropdown(false);
                  setMenuOpen(false);
                }}
              >
                النقل والتوصيل الجاف والشحن العام
              </Link>
              <Link
                href="/services/parcel-delivery"
                onClick={() => {
                  setServicesDropdown(false);
                  setMenuOpen(false);
                }}
              >
                توصيل الطرود والميل الأخير
              </Link>
              <Link
                href="/services/food-delivery"
                onClick={() => {
                  setServicesDropdown(false);
                  setMenuOpen(false);
                }}
              >
                توصيل الطعام والمطابخ السحابية
              </Link>
              <Link
                href="/services/medical-delivery"
                onClick={() => {
                  setServicesDropdown(false);
                  setMenuOpen(false);
                }}
              >
                توصيل الأدوية والمعدات الطبية
              </Link>
            </div>
          </div>

          {/* 3. عن المؤسسة */}
          <Link
            href="/about"
            className={isCurrent("/about") ? "nav-link--active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            عن المؤسسة
          </Link>

          {/* 4. التراخيص والامتثال */}
          <Link
            href="/compliance"
            className={isCurrent("/compliance") ? "nav-link--active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            التراخيص والامتثال
          </Link>

          {/* 5. العناية بالمستفيدين */}
          <div
            className="nav-dropdown-wrapper"
            onMouseEnter={() => setCareDropdown(true)}
            onMouseLeave={() => setCareDropdown(false)}
          >
            <span
              className={`nav-dropdown-trigger ${
                isCurrent("/consumer-rights") || isCurrent("/complaints")
                  ? "nav-link--active"
                  : ""
              }`}
            >
              العناية بالمستفيدين
              <span className="dropdown-caret">▾</span>
            </span>

            <div
              className={`nav-dropdown-menu ${
                careDropdown ? "dropdown-open" : ""
              }`}
            >
              <Link
                href="/consumer-rights"
                onClick={() => {
                  setCareDropdown(false);
                  setMenuOpen(false);
                }}
              >
                حقوق والتزامات المستفيدين
              </Link>
              <Link
                href="/complaints"
                onClick={() => {
                  setCareDropdown(false);
                  setMenuOpen(false);
                }}
              >
                تقديم شكوى أو استفسار
              </Link>
            </div>
          </div>

          {/* 6. تواصل معنا */}
          <Link
            href="/#contact"
            onClick={() => setMenuOpen(false)}
          >
            تواصل معنا
          </Link>
        </nav>

        {/* Action Button on Left */}
        <div className="header-actions">
          <Link className="header-quote-btn" href="/#contact">
            اطلب تسعيرة <span className="arrow-icon">↖</span>
          </Link>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="فتح القائمة"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
