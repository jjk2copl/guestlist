import type { Metadata } from "next";
import { Black_Han_Sans } from "next/font/google";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

// 제목 글꼴 (DESIGN.md --font-display)
const blackHanSans = Black_Han_Sans({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-black-han",
});

export const metadata: Metadata = {
  title: "우리반클래스",
  description: "우리 반 모두의 한마디",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={blackHanSans.variable}>
      <body>{children}</body>
    </html>
  );
}
