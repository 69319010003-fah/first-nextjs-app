export const metadata = {
  title: "ติดต่อสอบถาม | Portfolio",
};

export default function ContactPage() {
  return (
    <section aria-labelledby="contact-heading" className="pink-glow-frame">
      <div className="pink-glow-inner p-6 sm:p-8">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-xl text-pink-500">✦</span>
          <h1 id="contact-heading" className="pink-shimmer-text text-2xl font-bold sm:text-3xl">
            ติดต่อสอบถาม / ร่วมงาน (Contact)
          </h1>
        </div>

        <div className="mb-6 rounded-2xl border border-pink-100 bg-pink-50/40 p-5">
          <p className="text-slate-700">
            หากสนใจพูดคุย แลกเปลี่ยนความรู้ หรือติดต่อเรื่องฝึกงาน สามารถส่งอีเมลติดต่อได้โดยตรงครับ
          </p>
        </div>

        <a
          href="mailto:69319010003@bncc.ac.th"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-pink-200 transition hover:from-pink-600 hover:to-rose-600"
        >
          <span>ส่งอีเมลหาฉัน (69319010003@bncc.ac.th)</span>
          <span>✦</span>
        </a>
      </div>
    </section>
  );
}