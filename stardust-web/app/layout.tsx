import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "星尘 Stardust - 在微信里陪伴你的 AI 伙伴",
  description: "连接独属于你的星尘。一个有长期记忆、会主动陪伴的 AI 伙伴，全部跑在你自己的设备上。",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500;600&family=Noto+Sans+SC:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
