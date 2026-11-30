import Link from "next/link";

export default function HomePage() {
  const learningTopics = [
    {
      icon: "✦",
      title: "ออกแบบ Responsive",
      description:
        "หน้าเว็บแสดงผลสวยงามทั้งบนมือถือ แท็บเล็ต และคอมพิวเตอร์ จัดสัดส่วนชัดเจนอ่านง่าย",
      tag: "Tailwind CSS",
    },
    {
      icon: "⚡",
      title: "รวดเร็วด้วย Next.js",
      description:
        "สร้างหน้าเว็บที่เสิร์ฟไว โหลดเร็วทันใจ และรองรับการค้นหาเจอบน Google อย่างมีประสิทธิภาพ",
      tag: "App Router",
    },
    {
      icon: "❖",
      title: "พัฒนาด้วย Docker",
      description:
        "สภาพแวดล้อมเหมือนกันทุกเครื่อง พร้อมจัดการเวอร์ชันโค้ดได้อย่างเป็นระบบด้วย Git & GitHub",
      tag: "Container & Git",
    },
  ];

  const marqueeItems = [
    "HTML5 & SEMANTIC WEB",
    "TAILWIND CSS",
    "NEXT.JS APP ROUTER",
    "DOCKER CONTAINER",
    "GIT & GITHUB",
    "RESPONSIVE DESIGN",
    "FRONT-END DEVELOPER",
  ];

  return (
    <div className="space-y-12">
      {/* ส่วนที่ 1: Hero Section แบ่งซ้าย-ขวา */}
      <section
        aria-labelledby="hero-heading"
        className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
      >
        {/* ฝั่งซ้าย: ชื่อ ตำแหน่ง คำแนะนำตัว ปุ่ม และกล่องสถิติเรืองแสง */}
        <div className="lg:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-500/50 bg-pink-500/15 px-4 py-1.5 text-xs font-semibold tracking-wider text-pink-300 shadow-[0_0_20px_rgba(255,30,138,0.4)]">
            <span className="h-2 w-2 animate-ping rounded-full bg-pink-400"></span>
            <span>พร้อมรับงาน / ฝึกงานสายพัฒนาเว็บไซต์</span>
          </div>

          <h1 id="hero-heading" className="mb-3 font-extrabold tracking-tight">
            <span className="pink-shimmer-text block text-4xl leading-tight sm:text-5xl lg:text-[3.5rem]">
              นรีชญา เพชรสมบัติ
            </span>
            <span className="mt-2 block text-2xl font-bold text-pink-400 drop-shadow-[0_0_10px_rgba(255,30,138,0.4)] sm:text-3xl">
              Front-End Developer
            </span>
          </h1>

          <p className="mt-5 max-w-xl rounded-2xl border border-pink-500/30 border-l-4 border-l-pink-500 bg-zinc-950/80 px-5 py-4 text-base leading-relaxed text-zinc-200 shadow-[0_0_25px_rgba(255,30,138,0.12)]">
            นักศึกษา ปวส. สาขาเทคโนโลยีสารสนเทศ มุ่งมั่นพัฒนาเว็บไซต์สมัยใหม่ที่สวยงาม
            โหลดเร็ว ถูกต้องตามหลัก Semantic HTML และรองรับการใช้งานบนทุกอุปกรณ์
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-600 via-pink-500 to-rose-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(255,30,138,0.75)] transition hover:scale-105 hover:from-pink-500 hover:to-rose-400"
            >
              <span>ดูผลงานของฉัน</span>
              <span>✦</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-pink-500/60 bg-zinc-950/90 px-7 py-3 text-sm font-semibold text-pink-300 shadow-[0_0_15px_rgba(255,30,138,0.25)] transition hover:bg-pink-500/20 hover:text-white hover:shadow-[0_0_22px_rgba(255,30,138,0.5)]"
            >
              <span>ติดต่อฉัน</span>
            </Link>
          </div>

          {/* แถบสถิติเรืองแสงเติมเต็มพื้นที่ฝั่งซ้าย */}
          <div className="mt-7 grid max-w-xl grid-cols-3 gap-3">
            <div className="rounded-xl border border-pink-500/35 bg-zinc-950/85 p-3.5 text-center shadow-[0_0_18px_rgba(255,30,138,0.18)]">
              <p className="pink-shimmer-text text-xl font-extrabold sm:text-2xl">6+</p>
              <p className="mt-0.5 text-xs font-medium text-zinc-400">ทักษะทางเทคนิค</p>
            </div>
            <div className="rounded-xl border border-pink-500/35 bg-zinc-950/85 p-3.5 text-center shadow-[0_0_18px_rgba(255,30,138,0.18)]">
              <p className="pink-shimmer-text text-xl font-extrabold sm:text-2xl">100%</p>
              <p className="mt-0.5 text-xs font-medium text-zinc-400">Responsive UI</p>
            </div>
            <div className="rounded-xl border border-pink-500/35 bg-zinc-950/85 p-3.5 text-center shadow-[0_0_18px_rgba(255,30,138,0.18)]">
              <p className="pink-shimmer-text text-xl font-extrabold sm:text-2xl">Next.js</p>
              <p className="mt-0.5 text-xs font-medium text-zinc-400">&amp; Docker Ready</p>
            </div>
          </div>
        </div>

        {/* ฝั่งขวา: การ์ดจำลองหน้าต่างโค้ดและโปรไฟล์กรอบไฟวิ่ง */}
        <div className="lg:col-span-5">
          <div className="pink-glow-frame">
            <div className="pink-glow-inner p-6">
              <div className="mb-5 flex items-center justify-between border-b border-pink-500/25 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-pink-500 shadow-[0_0_10px_#ff1e8a]"></span>
                  <span className="h-3 w-3 rounded-full bg-amber-400"></span>
                  <span className="h-3 w-3 rounded-full bg-emerald-400"></span>
                </div>
                <span className="text-xs font-medium text-pink-300/80">nareechaya.profile.jsx</span>
              </div>

              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-600 to-fuchsia-500 p-0.5 shadow-[0_0_24px_rgba(255,30,138,0.7)]">
                  <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#0b0b0f] text-xl font-bold text-pink-400">
                    นญ
                  </div>
                </div>
                <div>
                  <p className="text-base font-bold text-white">นรีชญา เพชรสมบัติ</p>
                  <p className="text-xs text-pink-300">ปวส. สาขาเทคโนโลยีสารสนเทศ</p>
                  <span className="mt-1 inline-block rounded-md border border-pink-500/30 bg-pink-500/15 px-2 py-0.5 text-[11px] font-medium text-pink-300">
                    UI/UX &amp; Web Design
                  </span>
                </div>
              </div>

              <div className="space-y-2 rounded-xl border border-pink-500/30 bg-black/80 p-4 font-mono text-xs shadow-inner">
                <p className="text-pink-400">
                  const <span className="text-white">developer</span> = &#123;
                </p>
                <p className="pl-4 text-zinc-300">
                  role: <span className="text-pink-300">&quot;Front-End Developer&quot;</span>,
                </p>
                <p className="pl-4 text-zinc-300">
                  stack: [<span className="text-rose-300">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-rose-300">&quot;Tailwind&quot;</span>,{" "}
                  <span className="text-rose-300">&quot;Docker&quot;</span>],
                </p>
                <p className="pl-4 text-zinc-300">
                  passion: <span className="text-emerald-400">true</span>
                </p>
                <p className="text-pink-400">&#125;;</p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-center text-xs font-semibold">
                <Link
                  href="/skills"
                  className="rounded-xl border border-pink-500/40 bg-pink-500/15 py-2.5 text-pink-300 transition hover:bg-pink-500/30 hover:text-white"
                >
                  ทักษะทั้งหมด →
                </Link>
                <a
                  href="https://github.com/69319010003-fah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-zinc-700 bg-zinc-900 py-2.5 text-zinc-200 transition hover:border-pink-500/60 hover:text-pink-300"
                >
                  GitHub Profile ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* แถบตัวอักษรวิ่งสไตล์รถซิ่งคาดกลางหน้า */}
      <div
        aria-hidden="true"
        className="overflow-hidden rounded-2xl border border-pink-500/40 bg-gradient-to-r from-pink-950/60 via-zinc-950/90 to-pink-950/60 py-3 shadow-[0_0_25px_rgba(255,30,138,0.25)]"
      >
        <div className="marquee-track flex items-center gap-8 text-xs font-bold tracking-widest text-pink-300 uppercase">
          {[...marqueeItems, ...marqueeItems].map((text, index) => (
            <span key={index} className="flex items-center gap-8 whitespace-nowrap">
              <span>{text}</span>
              <span className="text-pink-500 drop-shadow-[0_0_8px_#ff1e8a]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ส่วนที่ 2: สิ่งที่ฉันกำลังเรียนรู้ (3 การ์ดเรียงแนวนอน) */}
      <section aria-labelledby="learning-heading">
        <div className="mb-8 text-center">
          <span className="mb-1 inline-block text-xs font-semibold tracking-widest text-pink-400 uppercase">
            ✦ CURRENTLY LEARNING ✦
          </span>
          <h2
            id="learning-heading"
            className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
          >
            สิ่งที่ฉันกำลัง<span className="pink-shimmer-text">เรียนรู้</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {learningTopics.map((item) => (
            <article key={item.title} className="pink-card-sparkle">
              <div className="relative z-10 flex h-full flex-col justify-between rounded-[calc(1rem-2px)] bg-[#0f0f14] p-6">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-pink-500/50 bg-pink-500/15 text-xl text-pink-400 shadow-[0_0_18px_rgba(255,30,138,0.45)]">
                      {item.icon}
                    </div>
                    <span className="rounded-full border border-pink-500/35 bg-pink-500/15 px-3 py-1 text-[11px] font-semibold text-pink-300">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mb-2.5 text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-300">{item.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}