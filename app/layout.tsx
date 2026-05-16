import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "汪喵泡泡 Pet Spa | 宠物洗护店",
  description:
    "汪喵泡泡宠物洗护店：温和洗护、精修造型、深层护理、除毛护理，一站式宠物美容服务。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
