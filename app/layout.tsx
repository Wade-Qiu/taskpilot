import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TaskPilot",
    template: "%s | TaskPilot",
  },
  description: "TaskPilot 学习项目：用看板管理任务并实践现代前端技术。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-gray-50 text-gray-900">
        <header className="border-b border-gray-200 bg-white">
          <nav
            aria-label="主导航"
            className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
          >
            <Link href="/" className="text-lg font-bold text-gray-900">
              TaskPilot
            </Link>
            <div className="flex items-center gap-5 text-sm font-medium">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                任务看板
              </Link>
              <Link
                href="/about"
                className="text-gray-600 hover:text-gray-900"
              >
                项目介绍
              </Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}
