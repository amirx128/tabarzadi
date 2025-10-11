"use client";
export default function Footer() {
  return (
    <footer className="footer">
      <p>📍 آدرس: تهران، خیابان پیروزی، کنارگذر امام علی جنوب، نرسیده به تقاطع بزرگراه محلاتی</p>
      <p>☎️ تلفن ثابت: ۰۲۱۳۳۱۸۶۰۶۰</p>
      <p>📱 موبایل: ۰۹۱۹۳۰۵۹۳۲۳ | ۰۹۰۳۹۱۹۹۳۲۳</p>

      <style jsx>{`
        .footer {
          background-color: #2e7d32;
          color: white;
          text-align: center;
          padding: 24px;
          margin-top: 60px;
          box-shadow: 0 -2px 6px rgba(0,0,0,0.1);
          font-size: 16px;
          line-height: 1.8;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
        }

        .footer p {
          margin: 8px 0;
        }
      `}</style>
    </footer>
  );
}