"use client";
import Link from "next/link"; 
export default function Nav() {
  return (
    <header className="nav-header">
      <nav className="nav-container">
        <Link href="/" className="nav-link">خانه</Link>
        <Link href="/courses" className="nav-link">دوره‌ها</Link>
        <Link href="/contact" className="nav-link">تماس</Link>
      </nav>
    </header>
  );
}