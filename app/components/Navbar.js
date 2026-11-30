import Link from "next/link";

export default function Navbar() {
  const navItems = [
    { label: "เกี่ยวกับฉัน", href: "/" },
    { label: "ทักษะ", href: "/skills" },
    { label: "ผลงาน", href: "/projects" },
    { label: "ติดต่อ", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-pink-200/80 bg-white/85 shadow-sm shadow-pink-100/50 backdrop-blur-md">
      <nav
        aria-label="เมนูหลัก"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6"
      >
        <Link href="/" className="flex items-center gap-1.5 text-xl font-bold text-pink-600">
          <span className="text-pink-400">✦</span>
          <span className="pink-shimmer-text">Portfolio.dev</span>
        </Link>
        <ul className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm font-medium">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-slate-700 transition hover:bg-pink-100/80 hover:text-pink-600"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}