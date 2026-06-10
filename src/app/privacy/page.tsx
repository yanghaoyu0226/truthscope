import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function PrivacyPage() {
  return (<>
    <Header />
    <main className="py-16"><div className="container max-w-3xl">
      <h1 className="text-3xl font-bold text-neutral-900 mb-2">隐私政策</h1>
      <p className="text-sm text-neutral-400 mb-12">最后更新：2026年6月9日</p>
      <div className="prose prose-neutral max-w-none">
        <h2>1. 信息收集</h2><p>我们收集您直接提供的信息，包括注册时提供的姓名、邮箱等基本信息，以及您主动提交的核查线索和反馈。我们也会自动收集部分技术信息，如浏览器类型、访问时间等，用于改善服务质量。</p>
        <h2>2. 信息使用</h2><p>我们使用收集的信息用于提供和维护核查服务、处理您提交的线索和反馈、发送重要通知和服务更新、改善网站体验和内容质量。</p>
        <h2>3. 信息共享</h2><p>我们不会出售、交易或转让您的个人信息。仅在获得您的明确同意、法律法规要求、或保护 TruthScope 或他人的权利和安全时可能共享。</p>
        <h2>4. 数据安全</h2><p>我们采取适当的技术和管理措施保护您的个人信息，防止未经授权的访问、泄露或破坏。</p>
        <h2>5. 您的权利</h2><p>您有权访问和更正您的个人信息、要求删除您的个人信息、撤回您的同意。</p>
        <h2>6. Cookie 使用</h2><p>我们使用 Cookie 来改善您的浏览体验。您可以通过浏览器设置管理 Cookie 偏好。</p>
        <h2>7. 政策更新</h2><p>我们可能不时更新本隐私政策。更新后的政策将在本网站上公布。</p>
        <h2>8. 联系我们</h2><p>如果您对本隐私政策有任何疑问，请通过邮箱 privacy@truthscope.cn 联系我们。</p>
      </div>
    </div></main>
    <Footer />
  </>);
}