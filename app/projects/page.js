export const metadata = {
  title: "ผลงานเด่น | Portfolio",
};

export default function ProjectsPage() {
  const projects = [
    {
      title: "เว็บไซต์แฟ้มสะสมผลงานส่วนตัว (Personal Portfolio)",
      description:
        "พัฒนาเว็บแอปพลิเคชันแสดงประวัติและผลงานด้วย Next.js App Router, Tailwind CSS และ CSS Modules โดยเน้นโครงสร้าง Semantic HTML",
      tags: ["Next.js", "Tailwind CSS", "Semantic HTML"],
    },
    {
      title: "ระบบจัดการรายการสิ่งที่ต้องทำ (Task Manager App)",
      description:
        "เว็บแอปสำหรับเพิ่ม แก้ไข และจัดหมวดหมู่รายการงานประจำวัน พร้อมระบบกรองสถานะและบันทึกข้อมูลลง LocalStorage",
      tags: ["JavaScript", "CSS Grid", "LocalStorage"],
    },
  ];

  return (
    <section aria-labelledby="projects-heading" className="pink-glow-frame">
      <div className="pink-glow-inner p-7 sm:p-10">
        <div className="mb-7 border-b border-pink-500/25 pb-4">
          <span className="mb-1 block text-xs font-semibold tracking-widest text-pink-400 uppercase">
            ✦ FEATURED PROJECTS
          </span>
          <h1
            id="projects-heading"
            className="pink-shimmer-text text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            ผลงานเด่น (Featured Projects)
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="pink-card-sparkle">
              <div className="relative z-10 flex h-full flex-col justify-between rounded-[calc(1rem-2px)] bg-[#111116] p-6">
                <div>
                  <h2 className="mb-3 text-xl font-bold leading-snug text-pink-300">
                    {project.title}
                  </h2>
                  <p className="mb-5 text-sm leading-relaxed text-zinc-300">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-pink-500/35 bg-pink-500/15 px-3 py-1 text-xs font-medium text-pink-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}