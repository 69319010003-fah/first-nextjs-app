export default function Sidebar() {
  return (
    <aside
      aria-label="ข้อมูลสรุปโปรไฟล์"
      className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:w-72 lg:shrink-0"
    >
      <div className="mb-4 flex flex-col items-center text-center">
        <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full bg-brand/10 text-2xl font-bold text-brand">
          นญ
        </div>
        <h2 className="text-lg font-bold text-slate-900">นรีชญา เพชรสมบัติ</h2>
        <p className="text-sm text-slate-500">Front-End Developer</p>
      </div>

      <hr className="my-4 border-slate-100" />

      <div className="space-y-3 text-sm text-slate-600">
        <div>
          <span className="block font-semibold text-slate-800">สถานศึกษา</span>
          <span>ระดับ ปวส. สาขาเทคโนโลยีสารสนเทศ</span>
        </div>
        <div>
          <span className="block font-semibold text-slate-800">ความสนใจ</span>
          <span>Web Development, UI/UX, Next.js</span>
        </div>
        <div>
          <span className="block font-semibold text-slate-800">สถานะ</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            พร้อมรับงาน / ฝึกงาน
          </span>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-slate-900 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-slate-800"
        >
          GitHub Profile
        </a>
        <a
          href="#contact"
          className="rounded-lg border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          ส่งข้อความติดต่อ
        </a>
      </div>
    </aside>
  );
}