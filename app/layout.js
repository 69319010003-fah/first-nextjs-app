"use client";

import { Prompt } from "next/font/google";
import { usePathname } from "next/navigation";
import "./globals.css";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

function CuteKittyWatermark({ className }) {
  return (
    <svg
      viewBox="0 0 220 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M52 72 L40 24 L86 48 Q110 43 134 48 L180 24 L168 72 C188 92 188 134 162 154 C138 172 82 172 58 154 C32 134 32 92 52 72 Z"
        stroke="#ff4da6"
        strokeWidth="3.5"
        strokeLinejoin="round"
        fill="rgba(255, 30, 138, 0.05)"
      />
      <g transform="translate(148, 42) rotate(22)">
        <path
          d="M-6 0 C-26 -18 -34 18 -6 0 Z"
          fill="#ff1e8a"
          fillOpacity="0.4"
          stroke="#ff7eb9"
          strokeWidth="2.5"
        />
        <path
          d="M6 0 C26 -18 34 18 6 0 Z"
          fill="#ff1e8a"
          fillOpacity="0.4"
          stroke="#ff7eb9"
          strokeWidth="2.5"
        />
        <circle cx="0" cy="0" r="6" fill="#ff4da6" stroke="#ffffff" strokeWidth="1.5" />
      </g>
      <ellipse cx="78" cy="112" rx="5.5" ry="7.5" fill="#ff7eb9" />
      <ellipse cx="142" cy="112" rx="5.5" ry="7.5" fill="#ff7eb9" />
      <ellipse cx="110" cy="126" rx="7" ry="4.5" fill="#ff1e8a" stroke="#ffb3d9" strokeWidth="1.5" />
      <line x1="20" y1="104" x2="48" y2="108" stroke="#ff7eb9" strokeWidth="3" strokeLinecap="round" />
      <line x1="16" y1="118" x2="46" y2="118" stroke="#ff7eb9" strokeWidth="3" strokeLinecap="round" />
      <line x1="22" y1="132" x2="48" y2="127" stroke="#ff7eb9" strokeWidth="3" strokeLinecap="round" />
      <line x1="172" y1="108" x2="200" y2="104" stroke="#ff7eb9" strokeWidth="3" strokeLinecap="round" />
      <line x1="174" y1="118" x2="204" y2="118" stroke="#ff7eb9" strokeWidth="3" strokeLinecap="round" />
      <line x1="172" y1="127" x2="198" y2="132" stroke="#ff7eb9" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <html lang="th" className="dark">
      <head>
        <title>นรีชญา เพชรสมบัติ | Front-End Developer</title>
        <meta
          name="description"
          content="เว็บไซต์แฟ้มสะสมผลงานส่วนตัว พัฒนาด้วย Next.js และ Tailwind CSS"
        />
      </head>
      <body
        className={`${prompt.className} cyber-pink-grid relative min-h-screen bg-[#060609] text-zinc-100 antialiased selection:bg-pink-500 selection:text-white`}
      >
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-32 -left-32 h-[30rem] w-[30rem] rounded-full bg-pink-600/25 blur-[130px]" />
          <div className="absolute right-0 bottom-0 h-[32rem] w-[32rem] rounded-full bg-fuchsia-600/20 blur-[140px]" />

          <div className="laser-beam top-[22%] left-0" style={{ animationDelay: "0s" }} />
          <div className="laser-beam top-[64%] left-0" style={{ animationDelay: "2.2s" }} />
          <div className="laser-beam top-[86%] left-0" style={{ animationDelay: "1.1s" }} />

          <CuteKittyWatermark className="kitty-bg-watermark absolute -right-4 bottom-6 h-72 w-72 opacity-25 sm:right-8 sm:bottom-10 sm:h-96 sm:w-96" />
          <CuteKittyWatermark className="kitty-bg-watermark absolute top-24 left-4 h-40 w-40 opacity-20" />

          <span className="sparkle-dot absolute top-28 left-[18%] text-lg text-pink-400">✦</span>
          <span
            style={{ animationDelay: "0.6s" }}
            className="sparkle-dot absolute top-36 right-[14%] text-xl text-pink-300"
          >
            ✧
          </span>
          <span
            style={{ animationDelay: "1.2s" }}
            className="sparkle-dot absolute top-[55%] left-[6%] text-base text-fuchsia-400"
          >
            ✦
          </span>
          <span
            style={{ animationDelay: "1.8s" }}
            className="sparkle-dot absolute right-[26%] bottom-24 text-lg text-pink-500"
          >
            ✦
          </span>
        </div>

        <Navbar />

        {isHome ? (
          <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
            {children}
          </main>
        ) : (
          <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Sidebar />
            </div>
            <main className="lg:col-span-8">{children}</main>
          </div>
        )}

        <footer className="relative z-10 mt-14 border-t border-pink-500/30 bg-black/80 py-6 text-center text-sm text-pink-300/80 backdrop-blur">
          <p>© 2026 นรีชญา เพชรสมบัติ — Portfolio.dev</p>
        </footer>
      </body>
    </html>
  );
}