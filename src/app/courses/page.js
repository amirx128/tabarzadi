import Footer from "@/components/Footer";

export default function CoursesPage() {
  return (
    <>    <div >

      <main className="mt-24 p-6 max-w-3xl mx-auto text-center space-y-8 main-wrapper">
        <h1 className="text-3xl font-bold">دوره‌ها و جلسات</h1>

        <section>
          <h2 className="text-2xl font-semibold mb-2">دوره‌های پولی</h2>
          <ul className="text-center list-inside space-y-1">
            <li>دوره خلق خوشبختی</li>
            <li>دوره حل مسائل زندگی</li>
            <li>دوره ترسیم آینده (صوتی و تصویری)</li>
            <li>دوره اعتماد به نفس</li>
            <li>تحول فردی</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">دوره‌های پولی کوتاه</h2>
          <ul className="text-center list-inside space-y-1">

            <li>کوچینگ ثروت درون و بیرون</li>
            <li>ترمیم گذشته (در حال آماده‌سازی)</li>
            <li>بالغ شو، بالغانه زندگی کن</li>
            <li>والد حامی خویشتن باش</li>
            <li>شفای کودک درون</li>
            <li>پرش از موانع مسیر بهبود</li>
            <li>فرمول شگفت‌انگیز برای تغییر</li>
            <li>اضطرابت را ضربه‌فنی کن</li>
            <li>توانمندسازی والدین (اعتماد به نفس کودکان)</li>
            <li>مدیریت روحیه</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">جلسات هدیه برای بهبود فردی و ملی</h2>
          <ul className="text-center list-inside space-y-1">
            <li>سرسخت شو خوشبخت شو</li>
            <li>نیمه‌ی مربیان</li>
            <li>مدیریت استرس</li>
            <li>قار خودسازی</li>
            <li>خلف و بهبود کسب‌وکار</li>
            <li>درمان و بهبود عشق</li>
            <li>فقط از خود بطلب هر آنچه خواهی تویی</li>
            <li>قیام امام حسین</li>
            <li>کربلا ۱۴۰۰ سال پیش، کربلا ۱۴۰۰</li>
            <li>معرفت حسینی</li>
            <li>چهارشنبه‌های وویس چتی</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">جلسات برنامه آیینه</h2>
          <p className="text-gray-600">۷ فایل جداگانه در آینده اضافه خواهند شد.</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">هماهنگی جلسات</h2>
          <p>جهت جلسات فردی، گروهی و سازمانی با ما در تماس باشید.</p>
        </section>
      </main>
    </div>
    </>
  );
}