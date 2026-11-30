import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav
        aria-label="เมนูหลัก"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4"
      >
        <Link href="/" className="text-xl font-bold text-brand">
          Portfolio.dev
        </Link>

        <ul className="flex items-center gap-6 text-sm font-medium text-slate-700">
          <li>
            <Link href="#about" className="transition hover:text-brand">
              เกี่ยวกับฉัน
            </Link>
          </li>
          <li>
            <Link href="#skills" className="transition hover:text-brand">
              ทักษะ
            </Link>
          </li>
          <li>
            <Link href="#projects" className="transition hover:text-brand">
              ผลงาน
            </Link>
          </li>
          <li>
            <Link href="#contact" className="transition hover:text-brand">
              ติดต่อ
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}