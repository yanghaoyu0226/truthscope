import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function NotFoundPage() {
  return (<>
    <Header />
    <main className="py-32"><div className="container text-center max-w-md">
      <div className="text-6xl font-light text-neutral-200 mb-6">404</div>
      <h1 className="text-2xl font-bold text-neutral-900 mb-3">页面未找到</h1>
      <p className="text-neutral-500 mb-8 leading-relaxed">抱歉，您访问的页面不存在或已被移除。</p>
      <div className="flex flex-wrap justify-center gap-4"><Link href="/" className="btn btn-primary">返回首页</Link><Link href="/checks" className="btn btn-secondary">浏览核查</Link></div>
    </div></main>
    <Footer />
  </>);
}