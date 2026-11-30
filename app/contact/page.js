export const metadata = {
  title: "ติดต่อสอบถาม | Portfolio",
};

export default function ContactPage() {
  return (
    <section aria-labelledby="contact-heading" className="pink-glow-frame">
      <div className="pink-glow-inner p-6 sm:p-8">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-xl text-pink-400 drop-shadow-[0_0_8px_#ff1e8a]">✦</span>
          <h1 id="contact-heading" className="pink-shimmer-text text-2xl font-bold sm:text-3xl">
            ติดต่อสอบถาม / ร่วมงาน (Contact)
          </h1>
        </div>

        <div className="mb-6 rounded-2xl border border-pink-500/25 bg-zinc-900/75 p-5">
          <p className="text-zinc-300">
            หากสนใจพูดคุย แลกเปลี่ยนความรู้ หรือติดต่อเรื่องฝึกงาน สามารถส่งอีเมลติดต่อได้โดยตรงครับ
          </p>
        </div>

        <a
          href="mailto:69319010003@bncc.ac.th"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-600 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_22px_rgba(255,30,138,0.65)] transition hover:from-pink-500 hover:to-rose-400"
        >
          <span>ส่งอีเมลหาฉัน (69319010003@bncc.ac.th)</span>
          <span>✦</span>
        </a>
      </div>
    </section>
  );
}