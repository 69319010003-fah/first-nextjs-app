export const metadata = {
  title: "ทักษะทางเทคนิค | Portfolio",
};

export default function SkillsPage() {
  const skills = [
    { name: "HTML5 & Semantic Web", level: "เชี่ยวชาญ" },
    { name: "CSS3 / Tailwind CSS", level: "เชี่ยวชาญ" },
    { name: "JavaScript (ES6+)", level: "ปานกลาง" },
    { name: "React & Next.js", level: "ปานกลาง" },
    { name: "Git & Docker", level: "พื้นฐาน" },
    { name: "Responsive Design", level: "เชี่ยวชาญ" },
  ];

  return (
    <section aria-labelledby="skills-heading" className="pink-glow-frame">
      <div className="pink-glow-inner p-7 sm:p-10">
        <div className="mb-7 border-b border-pink-500/25 pb-4">
          <span className="mb-1 block text-xs font-semibold tracking-widest text-pink-400 uppercase">
            ✦ TECHNICAL SKILLS
          </span>
          <h1
            id="skills-heading"
            className="pink-shimmer-text text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            ทักษะทางเทคนิค (Technical Skills)
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skills.map((skill) => (
            <div key={skill.name} className="pink-card-sparkle">
              <div className="relative z-10 flex items-center justify-between rounded-[calc(1rem-2px)] bg-[#111116] px-4 py-3.5">
                <span className="font-medium text-zinc-100">{skill.name}</span>
                <span className="rounded-full border border-pink-500/40 bg-pink-500/15 px-3 py-1 text-xs font-semibold text-pink-300 shadow-[0_0_10px_rgba(255,30,138,0.25)]">
                  {skill.level}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}