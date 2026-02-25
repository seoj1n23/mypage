import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '김서진 | Frontend Developer Portfolio',
  description:
    '사용자 경험을 최우선으로 생각하는 프론트엔드 개발자 김서진의 포트폴리오입니다. React, Next.js, TypeScript 전문.',
  keywords: ['프론트엔드 개발자', 'Frontend Developer', 'React', 'Next.js', 'TypeScript', '포트폴리오'],
  openGraph: {
    title: '김서진 | Frontend Developer Portfolio',
    description: '사용자 경험을 최우선으로 생각하는 프론트엔드 개발자 김서진의 포트폴리오',
    type: 'website',
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title: '김서진 | Frontend Developer Portfolio',
    description: '사용자 경험을 최우선으로 생각하는 프론트엔드 개발자 김서진의 포트폴리오',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
