import Link from "next/link";

export default function HomePage() {
  return (
    <section aria-labelledby="about-heading" className="pink-glow-frame">
      <div className="pink-glow-inner p-7 sm:p-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-500/40 bg-pink-500/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-pink-300 shadow-[0_0_15px_rgba(255,30,138,0.25)]">
          <span className="text-pink-400">✦</span>
          <span>สวัสดี ยินดีต้อนรับสู่เว็บไซต์ของฉัน</span>
        </div>

        <h1
          id="about-heading"
          className="mb-6 leading-tight font-extrabold tracking-tight"
        >
          <span className="pink-shimmer-text block text-4xl sm:text-5xl">
            นริชญา เพชรสมบัติ
          </span>
          <span className="mt-2 block text-xl font-semibold text-pink-300 sm:text-2xl">
            — นักพัฒนาเว็บไซต์สาย Front-End
          </span>
        </h1>

        <div className="mb-7 rounded-2xl border border-pink-500/25 bg-zinc-900/75 p-5 sm:p-6">
          <p className="text-base leading-relaxed text-zinc-300">
            นักศึกษาระดับ ปวส. สาขาเทคโนโลยีสารสนเทศ ที่มีความสนใจในการพัฒนาเว็บไซต์สมัยใหม่
            มุ่งเน้นการเขียนโค้ดที่เป็นระเบียบ ถูกต้องตามหลัก Semantic HTML รองรับการแสดงผลทุกขนาดหน้าจอ
            (Responsive Web Design) และใส่ใจประสบการณ์การใช้งานของผู้ใช้ (UX/UI)
          </p>
        </div>

        <div className="flex flex-wrap gap-3.5">
          <Link
            href="/projects"
            className="rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(255,30,138,0.6)] transition hover:from-pink-500 hover:to-rose-400"
          >
            ดูผลงานทั้งหมด ✦
          </Link>
          <Link
            href="/skills"
            className="rounded-xl border border-pink-500/40 bg-zinc-900/90 px-6 py-3 text-sm font-semibold text-pink-300 transition hover:bg-pink-500/20 hover:text-white"
          >
            ดูทักษะทางเทคนิค
          </Link>
        </div>
      </div>
    </section>
  );
}