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
    <html lang="th" className="dark">
      <body
        className={`${prompt.className} relative min-h-screen bg-[#07070a] text-zinc-100 antialiased selection:bg-pink-500 selection:text-white`}
      >
        {/* แสงฟุ้งนีออนสีชมพู + ดาววิบวับพื้นหลัง */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-pink-600/20 blur-[120px]" />
          <div className="absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-fuchsia-600/15 blur-[130px]" />

          <span className="sparkle-dot absolute top-24 left-[8%] text-lg text-pink-400">✦</span>
          <span
            style={{ animationDelay: "0.7s" }}
            className="sparkle-dot absolute top-40 right-[12%] text-xl text-pink-300"
          >
            ✧
          </span>
          <span
            style={{ animationDelay: "1.4s" }}
            className="sparkle-dot absolute bottom-28 left-[18%] text-base text-fuchsia-400"
          >
            ✦
          </span>
          <span
            style={{ animationDelay: "2s" }}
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

        <footer className="relative z-10 mt-12 border-t border-pink-500/25 bg-black/70 py-6 text-center text-sm text-pink-300/70 backdrop-blur">
          <p>© 2026 นริชญา เพชรสมบัติ — Portfolio.dev</p>
        </footer>
      </body>
    </html>
  );
}