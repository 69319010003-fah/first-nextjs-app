import { Noto_Sans_Thai } from "next/font/google";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import "./globals.css";

const notoSansThai = Noto_Sans_Thai({ subsets: ["thai", "latin"] });

export const metadata = {
  title: "นรีชญา เพชรสมบัติ | Front-End Developer",
  description: "เว็บไซต์แฟ้มสะสมผลงานของนักศึกษา ปวส. สาขาเทคโนโลยีสารสนเทศ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body
        className={`${notoSansThai.className} flex min-h-screen flex-col bg-slate-50 text-slate-800`}
      >
        <Navbar />
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-8 lg:flex-row lg:items-start">
          <Sidebar />
          <main className="min-w-0 flex-1">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}