"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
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

        {/* Navigation in Center */}
        <nav className={`nav ${menuOpen ? "nav--open" : ""}`}>
          <Link
            href="/"
            className={isCurrent("/") ? "nav-link--active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            الرئيسية
          </Link>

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
              الخدمات اللوجستية
              <span className="dropdown-caret">▾</span>
            </Link>

            <div
              className={`nav-dropdown-menu ${
                servicesDropdown ? "dropdown-open" : ""
              }`}
            >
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
                href="/services/parcel-delivery"
                onClick={() => {
                  setServicesDropdown(false);
                  setMenuOpen(false);
                }}
              >
                توصيل الطرود والميل الأخير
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
              <Link
                href="/services/cold-chain"
                onClick={() => {
                  setServicesDropdown(false);
                  setMenuOpen(false);
                }}
              >
                النقل والتوصيل المبرد
              </Link>
              <Link
                href="/services/dry-delivery"
                onClick={() => {
                  setServicesDropdown(false);
                  setMenuOpen(false);
                }}
              >
                النقل والتوصيل الجاف
              </Link>
            </div>
          </div>

          <Link
            href="/about"
            className={isCurrent("/about") ? "nav-link--active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            من نحن
          </Link>

          <Link
            href="/compliance"
            className={isCurrent("/compliance") ? "nav-link--active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            التراخيص والامتثال
          </Link>

          <Link
            href="/consumer-rights"
            className={isCurrent("/consumer-rights") ? "nav-link--active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            حقوق المستفيدين
          </Link>

          <Link
            href="/complaints"
            className={isCurrent("/complaints") ? "nav-link--active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            الشكاوى والاستفسارات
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
