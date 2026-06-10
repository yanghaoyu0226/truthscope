import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function ContactPage() {
  return (<>
    <Header />
    <main className="py-16">
      <div className="container max-w-4xl">
        <h1 className="text-3xl font-bold text-neutral-900 mb-3">联系我们</h1>
        <p className="text-neutral-500 mb-14 max-w-xl">如果您有任何问题、建议或合作意向，欢迎随时与我们联系。</p>
        <div className="grid md:grid-cols-2 gap-16">
          <div><h2 className="text-lg font-semibold text-neutral-900 mb-8">联系方式</h2>
            <div className="space-y-8">{[
              { label: '一般咨询', value: 'info@truthscope.cn' },
              { label: '信息提供', value: 'tips@truthscope.cn' },
              { label: '商务合作', value: 'partnership@truthscope.cn' },
              { label: '媒体联络', value: 'press@truthscope.cn' },
            ].map((item, i) => (<div key={i}><h3 className="text-sm font-medium text-neutral-400 mb-1">{item.label}</h3><p className="text-neutral-700">{item.value}</p></div>))}
              <div className="pt-6 border-t border-neutral-200"><h3 className="text-sm font-medium text-neutral-400 mb-1">办公地址</h3><p className="text-neutral-700 leading-relaxed">北京市朝阳区<br />某某大厦 A 座 1001 室<br />邮编：100000</p></div>
              <div><h3 className="text-sm font-medium text-neutral-400 mb-1">工作时间</h3><p className="text-neutral-700">周一至周五 9:00 - 18:00</p></div>
            </div>
          </div>
          <div><h2 className="text-lg font-semibold text-neutral-900 mb-8">发送消息</h2>
            <form className="space-y-5">
              <div><label className="block text-sm font-medium text-neutral-600 mb-1.5">您的姓名</label><input type="text" required className="input-field" placeholder="请输入您的姓名" /></div>
              <div><label className="block text-sm font-medium text-neutral-600 mb-1.5">邮箱地址</label><input type="email" required className="input-field" placeholder="your@email.com" /></div>
              <div><label className="block text-sm font-medium text-neutral-600 mb-1.5">主题</label><select className="input-field"><option>一般咨询</option><option>信息提供</option><option>商务合作</option><option>媒体联络</option><option>其他</option></select></div>
              <div><label className="block text-sm font-medium text-neutral-600 mb-1.5">消息内容</label><textarea rows={5} required className="input-field resize-none" placeholder="请详细描述您的问题或建议..." /></div>
              <button type="submit" className="btn btn-primary w-full py-3">发送消息</button>
            </form>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </>);
}