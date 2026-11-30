export default function HomePage() {
  const skills = [
    { name: "HTML5 & Semantic Web", level: "เชี่ยวชาญ" },
    { name: "CSS3 / Tailwind CSS", level: "เชี่ยวชาญ" },
    { name: "JavaScript (ES6+)", level: "ปานกลาง" },
    { name: "React & Next.js", level: "ปานกลาง" },
    { name: "Git & Docker", level: "พื้นฐาน" },
    { name: "Responsive Design", level: "เชี่ยวชาญ" },
  ];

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
    <div className="space-y-8">
      {/* ส่วนที่ 1: แนะนำตัว (About) */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <p className="mb-2 text-sm font-semibold text-brand">
          สวัสดีค่ะ ยินดีต้อนรับสู่เว็บไซต์ของฉัน
        </p>
        <h1
          id="about-heading"
          className="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
        >
          นรีชญา เพชรสมบัติ — นักพัฒนาเว็บไซต์สาย Front-End
        </h1>
        <p className="leading-relaxed text-slate-600">
          นักศึกษาระดับ ปวส. สาขาเทคโนโลยีสารสนเทศ ที่มีความสนใจในการพัฒนาเว็บไซต์สมัยใหม่
          มุ่งเน้นการเขียนโค้ดที่เป็นระเบียบ ถูกต้องตามหลัก Semantic HTML รองรับการแสดงผลทุกขนาดหน้าจอ
          (Responsive Web Design) และใส่ใจประสบการณ์การใช้งานของผู้ใช้ (UX/UI)
        </p>
      </section>

      {/* ส่วนที่ 2: ทักษะความสามารถ (Skills) */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <h2 id="skills-heading" className="mb-6 text-2xl font-bold text-slate-900">
          ทักษะทางเทคนิค (Technical Skills)
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
            >
              <span className="font-medium text-slate-800">{skill.name}</span>
              <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                {skill.level}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ส่วนที่ 3: ผลงานที่ผ่านมา (Projects) */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <h2 id="projects-heading" className="mb-6 text-2xl font-bold text-slate-900">
          ผลงานเด่น (Featured Projects)
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between rounded-xl border border-slate-200 p-5 transition hover:border-brand/50 hover:shadow-md"
            >
              <div>
                <h3 className="mb-2 text-lg font-bold text-slate-900">{project.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ส่วนที่ 4: ช่องทางติดต่อ (Contact) */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <h2 id="contact-heading" className="mb-3 text-2xl font-bold text-slate-900">
          ติดต่อสอบถาม / ร่วมงาน (Contact)
        </h2>
        <p className="mb-5 text-slate-600">
          หากสนใจพูดคุย แลกเปลี่ยนความรู้ หรือติดต่อเรื่องฝึกงาน สามารถส่งอีเมลติดต่อได้โดยตรงครับ
        </p>
        <a
          href="mailto:student@example.com"
          className="inline-block rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
        >
          ส่งอีเมลหาฉัน (69319010003@bncc.ac.th)
        </a>
      </section>
    </div>
  );
}