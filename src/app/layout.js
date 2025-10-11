// app/layout.js
import './globals.css';
import Nav from '@/components/Nav';
import Footer from "@/components/Footer";

export const metadata = {
  title: 'علیرضا طبرزدی',
  description: 'سایت رسمی علیرضا طبرزدی',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}