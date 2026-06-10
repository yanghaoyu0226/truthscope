import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-400">
      <div className="container py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="font-bold text-white text-lg">TruthScope</Link>
            <p className="text-sm mt-4 leading-relaxed text-neutral-500">
              致力于帮助公众辨别信息真伪，维护健康、可信的信息环境。
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4 text-sm">内容</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/checks" className="hover:text-white transition-colors">信息核查</Link></li>
              <li><Link href="/papers" className="hover:text-white transition-colors">学术诚信</Link></li>
              <li><Link href="/submit" className="hover:text-white transition-colors">与我们分享</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4 text-sm">关于</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">团队介绍</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">联系我们</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-medium mb-4 text-sm">法律</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/terms" className="hover:text-white transition-colors">使用条款</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">隐私政策</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neutral-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-600">
          <p>© 2026 TruthScope. 保留所有权利。</p>
          <p>京ICP备XXXXXXXX号</p>
        </div>
      </div>
    </footer>
  );
}