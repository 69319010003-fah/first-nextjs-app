import Link from "next/link";

export default function Navbar() {
  const navItems = [
    { label: "เกี่ยวกับฉัน", href: "/" },
    { label: "ทักษะ", href: "/skills" },
    { label: "ผลงาน", href: "/projects" },
    { label: "ติดต่อ", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-pink-500/30 bg-black/80 shadow-lg shadow-pink-500/10 backdrop-blur-md">
      <nav
        aria-label="เมนูหลัก"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6"
      >
        <Link href="/" className="flex items-center gap-1.5 text-xl font-bold text-pink-500">
          <span className="text-pink-400 drop-shadow-[0_0_8px_#ff1e8a]">✦</span>
          <span className="pink-shimmer-text">Portfolio.dev</span>
        </Link>
        <ul className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm font-medium">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="rounded-full border border-transparent px-3.5 py-1.5 text-zinc-300 transition hover:border-pink-500/50 hover:bg-pink-500/15 hover:text-pink-300 hover:shadow-[0_0_15px_rgba(255,30,138,0.4)]"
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