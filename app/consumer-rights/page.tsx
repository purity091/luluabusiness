import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "حقوق والتزامات المستفيدين | لؤلؤة الأعمال",
  description:
    "وثيقة حقوق والتزامات المستفيدين من خدمات النقل واللوجستيات الصادرة وفق لوائح الهيئة العامة للنقل في المملكة العربية السعودية.",
};

const rightsList = [
  {
    num: "01",
    title: "الحق في وثيقة نقل معتمدة",
    desc: "الحصول على وثيقة نقل وبوليصة شحن إلكترونية رسمية ومعتمدة من الهيئة العامة للنقل، تتضمن نوع الشحنة، الأوزان، مسار الرحلة، الأجور الإجمالية، والموعد المتوقع للتسليم.",
  },
  {
    num: "02",
    title: "الحق في التتبع والشفافية",
    desc: "إتاحة التتبع الإلكتروني اللحظي لحالة وموقع الشحنة، وإشعار المستفيد آلياً بأي مستجدات تشغيلية أو طارئة قد تؤثر على موعد الوصول.",
  },
  {
    num: "03",
    title: "الحق في سلامة المنقولات",
    desc: "تسليم الشحنة بالحالة السليمة التي تم استلامها بها، مع الحفاظ على التبريد أو التجميد المطلوب للأغذية والأدوية طوال فترة النقل.",
  },
  {
    num: "04",
    title: "الحق في التعويض عن الضرر أو التأخير",
    desc: "الحصول على تعويض عادل ومحدد نظاماً في حال ثبوت تلف الشحنة أو فقدانها أو التأخر غير المبرر في تسليمها وفق أحكام اللائحة التنفيذية لهيئة النقل.",
  },
  {
    num: "05",
    title: "الحق في الشكوى وسرعة المعالجة",
    desc: "تقديم الشكاوى والملاحظات عبر قنوات ميسرة، وتلقي رد رسمي ومسبب خلال مدة لا تتجاوز 7 إلى 10 أيام عمل كحد أقصى.",
  },
  {
    num: "06",
    title: "الحق في سرية المعلومات",
    desc: "حماية كافة البيانات الشخصية والتجارية للمستفيد وعدم استخدامها أو الإفصاح عنها إلا في حدود تنفيذ الخدمة أو بموجب أمر قضائي/نظامي.",
  },
];

const obligationsList = [
  {
    num: "01",
    title: "صحة ودقة البيانات",
    desc: "تزويد الناقل ببيانات صحيحة ودقيقة تشمل أرقام التواصل الفعالة، والعناوين المفصلة، وإحداثيات مواقع الاستلام والتسليم.",
  },
  {
    num: "02",
    title: "الإفصاح الكامل عن المحتويات",
    desc: "توضيح طبيعة المنقولات بدقة، وما إذا كانت تتطلب شروط تداول خاصة مثل الحساسية للكسر، أو الحاجة لدرجة حرارة معينة.",
  },
  {
    num: "03",
    title: "التعبئة والتغليف السليم",
    desc: "تغليف البضائع بأغلفة متينة وواقية تحميها من الاهتزاز والضغط أثناء التحميل والتفريغ والنقل على الطرق.",
  },
  {
    num: "04",
    title: "الخلو من المواد المحظورة",
    desc: "التأكد التام من خلو الشحنة من أي مواد ممنوعة أمنياً أو نظامياً في المملكة العربية السعودية وتحمل المسؤولية القانونية الكاملة.",
  },
  {
    num: "05",
    title: "سداد الأجور والرسوم",
    desc: "الالتزام بدفع الأجور المتفق عليها للنقل والتوصيل وأي رسوم إضافية معتمدة وفق الفاتورة الضريبية الصادرة.",
  },
  {
    num: "06",
    title: "الاستلام في الموعد المحدد",
    desc: "التواجد أو تفويض من يستلم الشحنة في الوقت والمكان المتفق عليهما لتفادي رسوم الانتظار أو إعادة التوصيل.",
  },
];

export default function ConsumerRightsPage() {
  return (
    <div className="page-wrapper">
      <Header />

      <section className="subpage-hero">
        <div className="subpage-hero-inner">
          <h1 className="subpage-title">حقوق والتزامات المستفيدين</h1>
          <p className="subpage-description">
            وثيقة حقوق والتزامات المستفيدين من خدمات النقل واللوجستيات المعتمدة
            وفق لوائح الهيئة العامة للنقل في المملكة العربية السعودية.
          </p>
        </div>
      </section>

      {/* RIGHTS SECTION */}
      <section className="light-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">حقوق المستفيد</h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              الحقوق والضمانات التي تلتزم بها الشركة تجاه عملائها بموجب لوائح
              النقل البري وأنظمة توجيه المركبات بالمملكة.
            </p>
          </div>
        </div>

        <div className="solutions-grid">
          {rightsList.map((item) => (
            <div className="solution-card" key={item.num}>
              <div className="card-bg-number">{item.num}</div>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-text">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OBLIGATIONS SECTION */}
      <section className="cream-section">
        <div className="section-header-split">
          <div className="header-right">
            <h2 className="section-heading-light">التزامات ومسؤوليات العميل</h2>
          </div>
          <div className="header-left">
            <p className="header-desc">
              المتطلبات التي تسهم في سلامة المنقولات وانضباط مواعيد الرحلات
              وسريان التغطية التأمينية دون عوائق.
            </p>
          </div>
        </div>

        <div className="business-grid">
          {obligationsList.map((item) => (
            <div className="business-card" key={item.num}>
              <div className="business-num">{item.num}</div>
              <div className="business-body">
                <h3 className="business-title">{item.title}</h3>
                <p className="business-text">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ESCALATION TO TGA */}
      <section className="statement-section">
        <div className="statement-grid">
          <div className="statement-right">
            <h2 className="section-heading-dark">
              إجراءات الشكاوى والتصعيد للهيئة العامة للنقل
            </h2>
          </div>
          <div className="statement-left">
            <p>
              في حال عدم التوصل إلى حل مرضي للشكوى خلال المدة النظامية المحددة، أو
              في حال انقضاء المدة دون تلقي رد مسبب، يحق للمستفيد تصعيد الشكوى
              مباشرة إلى الهيئة العامة للنقل عبر القنوات الرسمية التالية:
            </p>
            <div className="tga-contact-box">
              <p>
                <strong>الرقم الموحد للهيئة العامة للنقل:</strong> 19929
              </p>
              <p>
                <strong>البوابة الإلكترونية:</strong> tga.gov.sa
              </p>
              <p>
                <strong>تطبيق الجوال:</strong> تطبيق الهيئة العامة للنقل المعتمد
              </p>
            </div>
            <div style={{ marginTop: "24px" }}>
              <Link className="btn-gold" href="/complaints">
                تقديم شكوى عبر الموقع <span>↖</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
