import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function SubmitPage() {
  return (<>
    <Header />
    <main className="py-16"><div className="container max-w-2xl">
      <div className="text-center mb-12"><h1 className="text-3xl font-bold text-neutral-900 mb-3">与我们分享</h1><p className="text-neutral-500 leading-relaxed max-w-lg mx-auto">如果您发现了可疑的信息，欢迎提供给我们。我们的团队会认真对待每一条信息，并基于事实给出客观的核查结果。</p></div>
      <form className="space-y-6">
        <div><label className="block text-sm font-medium text-neutral-700 mb-3">信息类型</label>
          <div className="grid grid-cols-2 gap-4">
            <label className="flex items-center gap-3 p-4 border border-neutral-200 rounded-lg cursor-pointer has-[:checked]:border-neutral-900 has-[:checked]:bg-neutral-50"><input type="radio" name="type" value="claim" defaultChecked className="text-neutral-900" /><div><div className="font-medium text-neutral-900 text-sm">网络信息</div><div className="text-xs text-neutral-500">流传的说法、图片、视频等</div></div></label>
            <label className="flex items-center gap-3 p-4 border border-neutral-200 rounded-lg cursor-pointer has-[:checked]:border-neutral-900 has-[:checked]:bg-neutral-50"><input type="radio" name="type" value="paper" className="text-neutral-900" /><div><div className="font-medium text-neutral-900 text-sm">学术内容</div><div className="text-xs text-neutral-500">论文、研究报告等</div></div></label>
          </div>
        </div>
        <div><label className="block text-sm font-medium text-neutral-700 mb-1.5">标题 <span className="text-red-500">*</span></label><input type="text" required className="input-field" placeholder="请简要描述该信息的核心内容" /></div>
        <div><label className="block text-sm font-medium text-neutral-700 mb-1.5">原始说法 <span className="text-red-500">*</span></label><textarea rows={4} required className="input-field resize-none" placeholder="请粘贴或描述您想核实的原始说法..." /></div>
        <div><label className="block text-sm font-medium text-neutral-700 mb-1.5">来源链接</label><input type="url" className="input-field" placeholder="https://example.com（选填）" /><p className="text-xs text-neutral-400 mt-1.5">提供信息来源链接有助于我们更快核实</p></div>
        <div><label className="block text-sm font-medium text-neutral-700 mb-1.5">补充说明</label><textarea rows={3} className="input-field resize-none" placeholder="您对该信息的看法或已知的其他相关信息（选填）" /></div>
        <hr className="divider" />
        <div><h2 className="text-lg font-semibold text-neutral-900 mb-4">联系方式（可选）</h2><p className="text-sm text-neutral-500 mb-4">留下联系方式，我们可以在需要时与您沟通。您的个人信息将被严格保密。</p>
          <div className="grid md:grid-cols-2 gap-4"><div><label className="block text-sm font-medium text-neutral-700 mb-1.5">您的姓名</label><input type="text" className="input-field" placeholder="怎么称呼您" /></div><div><label className="block text-sm font-medium text-neutral-700 mb-1.5">邮箱地址</label><input type="email" className="input-field" placeholder="your@email.com" /></div></div>
        </div>
        <button type="submit" className="btn btn-primary w-full py-3">提交信息</button>
      </form>
      <p className="text-xs text-neutral-400 text-center mt-6 leading-relaxed">提交即表示您同意我们的<Link href="/terms" className="text-neutral-600 hover:underline">使用条款</Link>。我们承诺对您的个人信息严格保密。</p>
    </div></main>
    <Footer />
  </>);
}