import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "JobPlex",
  description: "A simple, public job board built with Next.js + JSON data.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F6F8FC] text-slate-900">
        <header className="bg-[#0A2342] text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded bg-[#F5A623] text-[#0A2342]">
                JP
              </span>
              <span className="text-lg tracking-tight">JobPlex</span>
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link className="hover:text-[#F5A623]" href="/jobs">
                Jobs
              </Link>
              <Link className="hover:text-[#F5A623]" href="/seekers">
                Seekers
              </Link>
              <Link className="hover:text-[#F5A623]" href="/employers">
                Employers
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} JobPlex. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
