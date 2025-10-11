"use client";

export default function ContactPage() {
  return (<div  >

    <main className="mt-24 px-6 py-10 max-w-4xl mx-auto text-right space-y-12 bg-white rounded-lg shadow-md border border-gray-200  ">
      <h1 className="text-4xl text-center font-bold text-green-700 border-b pb-4">نوشته‌ها و اطلاعات تماس</h1>

      <section>
        <h2 className="text-2xl text-center font-semibold text-gray-800 mb-4">📝 نوشته‌ها</h2>
        <ul className="text-center list-inside space-y-1">

          <li>انسان متعادل</li>
          <li>...</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">📞 راه‌های ارتباطی</h2>
        <div className="space-y-3 text-gray-700 text-center leading-relaxed">
          <p>📍 <strong>آدرس:</strong> تهران، خیابان پیروزی، کنارگذر امام علی جنوب، نرسیده به تقاطع بزرگراه محلاتی</p>
          <p>☎️ <strong>تلفن ثابت:</strong> ۰۲۱۳۳۱۸۶۰۶۰</p>
          <p>📱 <strong>موبایل:</strong> ۰۹۱۹۳۰۵۹۳۲۳ | ۰۹۰۳۹۱۹۹۳۲۳</p>
          <p>📷 <strong>اینستاگرام:</strong> <a href="https://instagram.com/alireza.tabarzadii" className="text-green-700 underline">Instagram.com/alireza.tabarzadii</a></p>
          <p>✈️ <strong>تلگرام:</strong> <span className="text-green-700">@AliRezaTabarzadi</span></p>
          <p>📢 <strong>کانال‌ها:</strong> <a href="https://t.me/KhodDarmanieMosbat" className="text-green-700 underline">KhodDarmanieMosbat</a> | <a href="https://t.me/Teaching_Coaching_Tabarzadi" className="text-green-700 underline">Teaching_Coaching_Tabarzadi</a></p>
          <p>📧 <strong>ایمیل:</strong> <span className="text-green-700">alirezatabarzadi02@gmail.com</span></p>
        </div>
      </section>
    </main>

  </div>
  );
}