import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function TermsPage() {
  return (<>
    <Header />
    <main className="py-16"><div className="container max-w-3xl">
      <h1 className="text-3xl font-bold text-neutral-900 mb-2">使用条款</h1>
      <p className="text-sm text-neutral-400 mb-12">最后更新：2026年6月9日</p>
      <div className="prose prose-neutral max-w-none">
        <h2>1. 接受条款</h2><p>访问和使用 TruthScope 网站，即表示您同意遵守这些使用条款。如果您不同意这些条款，请停止使用本网站。</p>
        <h2>2. 服务说明</h2><p>TruthScope 提供事实核查和信息验证服务。我们致力于提供准确、客观的核查结果，但不保证所有信息的完整性和时效性。</p>
        <h2>3. 用户责任</h2><p>用户应当：提供真实、准确的个人信息；不得利用本网站传播虚假信息；不得干扰或破坏本网站的正常运行；遵守相关法律法规。</p>
        <h2>4. 知识产权</h2><p>本网站的所有内容均受知识产权法保护。未经授权，不得复制、传播或用于商业目的。</p>
        <h2>5. 免责声明</h2><p>本网站提供的核查结果仅供参考，不构成专业建议。用户应自行判断并承担使用风险。</p>
        <h2>6. 隐私保护</h2><p>我们重视用户隐私。请查阅我们的<a href="/privacy">隐私政策</a>了解我们如何收集、使用和保护您的个人信息。</p>
        <h2>7. 条款修改</h2><p>我们保留随时修改这些条款的权利。修改后的条款将在本网站上公布。</p>
        <h2>8. 联系方式</h2><p>如果您对这些条款有任何疑问，请通过邮箱 legal@truthscope.cn 联系我们。</p>
      </div>
    </div></main>
    <Footer />
  </>);
}