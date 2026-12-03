"use client";

import { FormEvent, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ComplaintsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [submissionError, setSubmissionError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    shipmentNumber: "",
    category: "delay",
    message: "",
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "complaint", data: formData }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "تعذر إرسال الشكوى.");
      setTicketId(result.reference || "");
      setSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error instanceof Error ? error.message : "تعذر إرسال الشكوى. يرجى المحاولة مرة أخرى.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div className="page-wrapper">
      <Header />

      <section className="subpage-hero">
        <div className="subpage-hero-inner">
          <h1 className="subpage-title">الشكاوى والمقترحات</h1>
          <p className="subpage-description">
            مركز استقبال ومتابعة الشكاوى والملاحظات لشركة لؤلؤة الأعمال للخدمات
            اللوجستية، بما يتوافق مع المدد واللوائح المعتمدة لحماية حقوق
            المستفيدين في المملكة العربية السعودية.
          </p>
        </div>
      </section>

      {/* SLA / COMPLAINT RESOLUTION STAGES */}
      <section className="light-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">
              آلية معالجة ومتابعة الشكاوى
            </h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              إجراءات واضحة تضمن فحص طلبك بدقة وتزويدك برد رسمي ومسبب خلال المدة
              النظامية المقررة.
            </p>
          </div>
        </div>

        <div className="solutions-grid">
          <div className="solution-card">
            <div className="card-bg-number">01</div>
            <h3 className="card-title">التسجيل وتوليد الرقم المرجعي</h3>
            <p className="card-text">
              إصدار رقم تذكرة فوري لمتابعة حالة الطلب إلكترونياً وتوثيق تاريخ
              ووقت الاستلام.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">02</div>
            <h3 className="card-title">مراجعة وفحص السجلات التشغيلية</h3>
            <p className="card-text">
              الرجوع إلى بيانات التتبع ومسارات المركبة وقراءات درجات الحرارة
              للتحقق من ملابسات الطلب.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">03</div>
            <h3 className="card-title">الرد الرسمي والإجراء المعتمد</h3>
            <p className="card-text">
              تزويد العميل بالقرار المسبب أو إجراء المعالجة والتعويض النظامي خلال
              7 إلى 10 أيام عمل.
            </p>
          </div>

          <div className="solution-card">
            <div className="card-bg-number">04</div>
            <h3 className="card-title">حق التصعيد للجهات الرقابية</h3>
            <p className="card-text">
              إمكانية رفع الشكوى للهيئة العامة للنقل عبر الرقم 19929 في حال عدم
              الرضا عن المعالجة أو تأخر الرد.
            </p>
          </div>
        </div>
      </section>

      {/* COMPLAINT FORM SECTION */}
      <section className="contact-section">
        <div className="contact-layout">
          {/* Left Column: Direct Contacts */}
          <div className="contact-header-col">
            <h2 className="section-heading-light">
              قنوات التواصل المباشرة
            </h2>
            <p className="contact-intro-text">
              يمكنك التواصل مع فريق العناية بالمستفيدين عبر القنوات الرسمية
              الموضحة، أو تعبئة نموذج الشكوى الإلكتروني لتسجيل التذكرة فوراً.
            </p>

            <div className="quote-checklist">
              <div className="quote-check-item">
                <span className="step-num-gold">💬</span>
                <div>
                  <strong>واتساب وتواصل الشكاوى والاستفسارات:</strong>{" "}
                  <a
                    href="https://wa.me/966534565610"
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="text-gold"
                    style={{ fontWeight: "700" }}
                  >
                    +966 53 456 5610
                  </a>
                </div>
              </div>
              <div className="quote-check-item">
                <span className="step-num-gold">✉️</span>
                <div>
                  <strong>البريد الإلكتروني للشكاوى:</strong> sales@luluabusiness.com
                </div>
              </div>
              <div className="quote-check-item">
                <span className="step-num-gold">📍</span>
                <div>
                  <strong>المقر الرئيسي:</strong> الرياض، المملكة العربية السعودية
                </div>
              </div>
            </div>

            <p className="form-disclaimer">
              يُرجى إرفاق رقم وثيقة النقل أو الشحنة لضمان سرعة التحقق والمطابقة.
            </p>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="contact-form-col">
            <div className="quote-card">
              <div className="quote-card-header">
                نموذج تسجيل شكوى أو ملاحظة
              </div>

              {submitted ? (
                <div className="submission-summary">
                  <div className="summary-icon">✓</div>
                  <h3 className="summary-title">تم استلام طلبك بنجاح</h3>
                  <div className="summary-box">
                    <p>
                      <strong>رقم التذكرة المرجعي:</strong>{" "}
                      <span className="text-gold">{ticketId}</span>
                    </p>
                    <p>
                      <strong>الاسم:</strong> {formData.name}
                    </p>
                    <p>
                      <strong>رقم الهاتف:</strong> {formData.phone}
                    </p>
                    {formData.shipmentNumber && (
                      <p>
                        <strong>رقم الشحنة / الوثيقة:</strong>{" "}
                        {formData.shipmentNumber}
                      </p>
                    )}
                    <p>
                      <strong>حالة التذكرة:</strong> قيد المراجعة والتحقق
                    </p>
                    <p>
                      <strong>المهلة المتوقعة للرد:</strong> خلال 3 إلى 7 أيام
                      عمل
                    </p>
                  </div>
                  <a
                    href={`https://wa.me/966534565610?text=${encodeURIComponent(
                      `السلام عليكم، أود متابعة تذكرة الشكوى رقم (${ticketId}) المقدمة باسم: ${formData.name}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp-direct"
                  >
                    <span>متابعة التذكرة عبر واتساب</span>
                    <span>💬</span>
                  </a>
                  <button
                    className="btn-edit"
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSubmissionError("");
                    }}
                  >
                    تقديم طلب آخر
                  </button>
                </div>
              ) : (
                <form className="quote-form-element" onSubmit={handleSubmit}>
                  {submissionError && (
                    <p className="form-error" role="alert">
                      {submissionError}
                    </p>
                  )}
                  <div className="form-grid-2">
                    <label className="form-label">
                      <span>الاسم أو المنشأة *</span>
                      <input
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="الاسم الكامل أو اسم الشركة"
                      />
                    </label>

                    <label className="form-label">
                      <span>رقم الجوال *</span>
                      <input
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="05XXXXXXXX"
                      />
                    </label>
                  </div>

                  <div className="form-grid-2">
                    <label className="form-label">
                      <span>البريد الإلكتروني *</span>
                      <input
                        required
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.sa"
                      />
                    </label>

                    <label className="form-label">
                      <span>رقم الشحنة أو بوليصة النقل</span>
                      <input
                        name="shipmentNumber"
                        value={formData.shipmentNumber}
                        onChange={handleChange}
                        placeholder="TGA-1447-XXXX"
                      />
                    </label>
                  </div>

                  <label className="form-label">
                    <span>نوع الشكوى أو الملاحظة *</span>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="form-select-field"
                    >
                      <option value="delay">تأخر في موعد التسليم</option>
                      <option value="damage">تلف في الشحنة أو البضاعة</option>
                      <option value="temp_issue">ملاحظة على درجة حرارة التبريد</option>
                      <option value="financial">استفسار أو خلاف في الرسوم / التسعيرة</option>
                      <option value="driver">ملاحظة بخصوص التعامل أو السائق</option>
                      <option value="general_inquiry">استفسار عام أو اقتراح</option>
                    </select>
                  </label>

                  <label className="form-label">
                    <span>تفاصيل الشكوى أو الملاحظة *</span>
                    <textarea
                      required
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="اكتب تفاصيل الملاحظة وتاريخ الرحلة وموقع الاستلام والتسليم..."
                    />
                  </label>

                  <div className="form-action-row">
                    <span className="required-legend">
                      الحقول المعلّمة * مطلوبة
                    </span>
                    <button className="btn-gold-submit" type="submit" disabled={isSubmitting}>
                      {isSubmitting ? "جارٍ إرسال الشكوى..." : "إرسال الشكوى"} <span>↖</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
