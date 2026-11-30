import Link from "next/link";

export default function HomePage() {
  return (
    <section aria-labelledby="about-heading" className="pink-glow-frame">
      <div className="pink-glow-inner p-6 sm:p-8">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-pink-200 bg-pink-50 px-3.5 py-1 text-xs font-semibold text-pink-600">
          <span>✦</span>
          <span>สวัสดี ยินดีต้อนรับสู่เว็บไซต์ของฉัน</span>
        </div>

        <h1
          id="about-heading"
          className="pink-shimmer-text mb-4 text-3xl font-bold tracking-tight sm:text-4xl"
        >
          นริชญา เพชรสมบัติ — นักพัฒนาเว็บไซต์สาย Front-End
        </h1>

        <div className="mb-6 rounded-2xl border border-pink-100 bg-gradient-to-br from-pink-50/60 to-white p-5">
          <p className="leading-relaxed text-slate-700">
            นักศึกษาระดับ ปวส. สาขาเทคโนโลยีสารสนเทศ ที่มีความสนใจในการพัฒนาเว็บไซต์สมัยใหม่
            มุ่งเน้นการเขียนโค้ดที่เป็นระเบียบ ถูกต้องตามหลัก Semantic HTML รองรับการแสดงผลทุกขนาดหน้าจอ
            (Responsive Web Design) และใส่ใจประสบการณ์การใช้งานของผู้ใช้ (UX/UI)
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/projects"
            className="rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-pink-200 transition hover:from-pink-600 hover:to-rose-600"
          >
            ดูผลงานทั้งหมด ✦
          </Link>
          <Link
            href="/skills"
            className="rounded-xl border border-pink-200 bg-white px-6 py-2.5 text-sm font-semibold text-pink-700 transition hover:bg-pink-50"
          >
            ดูทักษะทางเทคนิค
          </Link>
        </div>
      </div>
    </section>
  );
}