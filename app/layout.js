import { Prompt } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata = {
  title: "นริชญา เพชรสมบัติ | Front-End Developer",
  description: "เว็บไซต์แฟ้มสะสมผลงานส่วนตัว พัฒนาด้วย Next.js และ Tailwind CSS",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body
        className={`${prompt.className} relative min-h-screen bg-gradient-to-br from-pink-50 via-rose-50/70 to-fuchsia-50 text-slate-800 antialiased`}
      >
        {/* ประกายวิบวับตกแต่งพื้นหลัง */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
          <span className="sparkle-dot absolute top-24 left-[8%] text-lg text-pink-400">✦</span>
          <span
            style={{ animationDelay: "0.8s" }}
            className="sparkle-dot absolute top-40 right-[12%] text-xl text-rose-400"
          >
            ✧
          </span>
          <span
            style={{ animationDelay: "1.5s" }}
            className="sparkle-dot absolute bottom-28 left-[18%] text-base text-fuchsia-400"
          >
            ✦
          </span>
          <span
            style={{ animationDelay: "2.1s" }}
            className="sparkle-dot absolute right-[20%] bottom-20 text-lg text-pink-500"
          >
            ✦
          </span>
        </div>

        <Navbar />

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Sidebar />
          </div>
          <main className="lg:col-span-8">{children}</main>
        </div>

        <footer className="relative z-10 mt-12 border-t border-pink-200/70 bg-white/70 py-6 text-center text-sm text-pink-900/70 backdrop-blur">
          <p>© 2026 นริชญา เพชรสมบัติ — Portfolio.dev</p>
        </footer>
      </body>
    </html>
  );
}