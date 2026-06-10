'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? 'shadow-sm border-b border-neutral-200' : 'border-b border-neutral-100'
      }`}
    >
      <div className="container">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-14' : 'h-[72px]'}`}>
          <Link
            href="/"
            className={`font-bold text-neutral-900 tracking-tight transition-all duration-300 ${scrolled ? 'text-xl' : 'text-[1.65rem]'}`}
          >
            TruthScope
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { href: '/checks', label: '核查' },
              { href: '/papers', label: '学术' },
              { href: '/about', label: '关于' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-medium tracking-wide transition-all duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-neutral-900 after:transition-all after:duration-300 hover:after:w-full ${
                  scrolled ? 'text-xs' : 'text-[0.9rem]'
                } text-neutral-600 hover:text-neutral-900`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className={`font-medium transition-all duration-300 ${scrolled ? 'text-xs' : 'text-[0.9rem]'} text-neutral-600 hover:text-neutral-900`}
            >
              登录
            </Link>
            <Link
              href="/submit"
              className={`btn rounded-full font-medium transition-all duration-300 bg-neutral-900 text-white hover:bg-neutral-800 ${
                scrolled ? 'text-xs py-[6px] px-6' : 'text-[0.85rem] py-[8px] px-8'
              }`}
            >
              与我们分享
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}