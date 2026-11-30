import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="pink-glow-frame">
      <div className="pink-glow-inner p-6">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-pink-500 via-rose-400 to-fuchsia-400 p-1 shadow-md shadow-pink-200">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-2xl font-bold text-pink-600">
              นญ
            </div>
            <span className="sparkle-dot absolute -top-1 -right-1 text-base text-pink-500">✦</span>
          </div>
          <h2 className="text-lg font-bold text-slate-900">นริชญา เพชรสมบัติ</h2>
          <p className="mt-0.5 rounded-full bg-pink-50 px-3 py-0.5 text-xs font-medium text-pink-600">
            Front-End Developer
          </p>
        </div>

        <hr className="my-5 border-pink-100" />

        <div className="space-y-4 text-sm">
          <div className="rounded-xl border border-pink-100 bg-pink-50/40 p-3">
            <p className="font-semibold text-pink-900">สถานศึกษา</p>
            <p className="text-slate-600">ระดับ ปวส. สาขาเทคโนโลยีสารสนเทศ</p>
          </div>
          <div className="rounded-xl border border-pink-100 bg-pink-50/40 p-3">
            <p className="font-semibold text-pink-900">ความสนใจ</p>
            <p className="text-slate-600">Web Development, UI/UX, Next.js</p>
          </div>
          <div className="rounded-xl border border-pink-100 bg-pink-50/40 p-3">
            <p className="font-semibold text-pink-900">สถานะ</p>
            <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
              <span className="h-2 w-2 animate-ping rounded-full bg-pink-500"></span>
              พร้อมรับงาน / ฝึกงาน
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <a
            href="https://github.com/69319010003-fah"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-md shadow-pink-200 transition hover:from-pink-600 hover:to-rose-600"
          >
            GitHub Profile
          </a>
          <Link
            href="/contact"
            className="w-full rounded-xl border border-pink-200 bg-pink-50/50 px-4 py-2.5 text-center text-sm font-semibold text-pink-700 transition hover:bg-pink-100/70"
          >
            ส่งข้อความติดต่อ
          </Link>
        </div>
      </div>
    </aside>
  );
}