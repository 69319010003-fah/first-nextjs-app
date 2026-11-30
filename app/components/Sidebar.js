import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="pink-glow-frame">
      <div className="pink-glow-inner p-6">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-pink-600 via-pink-500 to-fuchsia-400 p-1 shadow-[0_0_25px_rgba(255,30,138,0.7)]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0c0c10] text-2xl font-bold text-pink-400">
              นญ
            </div>
            <span className="sparkle-dot absolute -top-1 -right-1 text-base text-pink-400">✦</span>
          </div>
          <h2 className="text-lg font-bold text-white">นรีชญา เพชรสมบัติ</h2>
          <p className="mt-1 rounded-full border border-pink-500/40 bg-pink-500/15 px-3 py-0.5 text-xs font-medium text-pink-300">
            Front-End Developer
          </p>
        </div>

        <hr className="my-5 border-pink-500/25" />

        <div className="space-y-3.5 text-sm">
          <div className="rounded-xl border border-pink-500/25 bg-zinc-900/80 p-3">
            <p className="font-semibold text-pink-400">สถานศึกษา</p>
            <p className="text-zinc-300">ระดับ ปวส. สาขาเทคโนโลยีสารสนเทศ</p>
          </div>
          <div className="rounded-xl border border-pink-500/25 bg-zinc-900/80 p-3">
            <p className="font-semibold text-pink-400">ความสนใจ</p>
            <p className="text-zinc-300">Web Development, UI/UX, Next.js</p>
          </div>
          <div className="rounded-xl border border-pink-500/25 bg-zinc-900/80 p-3">
            <p className="font-semibold text-pink-400">สถานะ</p>
            <span className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-pink-500/40 bg-pink-500/15 px-3 py-1 text-xs font-semibold text-pink-300">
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
            className="w-full rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-[0_0_20px_rgba(255,30,138,0.55)] transition hover:from-pink-500 hover:to-rose-400"
          >
            GitHub Profile
          </a>
          <Link
            href="/contact"
            className="w-full rounded-xl border border-pink-500/40 bg-pink-500/10 px-4 py-2.5 text-center text-sm font-semibold text-pink-300 transition hover:bg-pink-500/20 hover:text-white"
          >
            ส่งข้อความติดต่อ
          </Link>
        </div>
      </div>
    </aside>
  );
}