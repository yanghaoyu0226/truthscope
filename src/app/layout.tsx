import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: { default: 'TruthScope - 信息核查平台', template: '%s - TruthScope' },
  description: '帮助公众辨别信息真伪，维护健康、可信的信息环境。基于事实核查，为您提供客观的信息验证服务。',
  keywords: ['谣言核查', '事实核查', '论文打假', '虚假信息', '信息验证', '学术诚信'],
  authors: [{ name: 'TruthScope' }],
  creator: 'TruthScope',
  publisher: 'TruthScope',
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: 'TruthScope',
    title: 'TruthScope - 信息核查平台',
    description: '帮助公众辨别信息真伪，维护健康、可信的信息环境。',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}