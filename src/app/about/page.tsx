import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const team = [
  { name: '陈明远', role: '创始人 & CEO', bio: '前资深媒体人，曾任职于多家主流媒体，拥有15年新闻从业经验。' },
  { name: '林晓雯', role: '主编', bio: '传播学博士，专注于虚假信息传播机制研究。' },
  { name: '王志强', role: '技术总监', bio: '计算机科学与数据科学双学位，负责技术架构和数据分析系统。' },
  { name: '张雨萱', role: '运营总监', bio: '拥有丰富的互联网产品运营经验，负责内容运营和用户增长。' },
];

const advisors = [
  { name: '李教授', affiliation: '北京大学新闻与传播学院', field: '新闻学' },
  { name: '刘博士', affiliation: '中国科学院计算技术研究所', field: '人工智能' },
  { name: '王主任', affiliation: '中国食品药品检定研究院', field: '食品安全' },
];

const partners = ['中国记协', '中国互联网联合辟谣平台', '中国科协', '北京大学', '清华大学', '复旦大学'];

export default function AboutPage() {
  return (<>
    <Header />
    <main>
      <section className="bg-neutral-900 text-white py-24"><div className="container"><div className="max-w-3xl"><h1 className="text-4xl font-bold mb-6 text-white">关于 TruthScope</h1><p className="text-lg text-neutral-300 leading-relaxed">TruthScope 成立于2026年，是一家专注于事实核查和虚假信息治理的非营利组织。我们致力于通过严谨的调查和科学的方法，帮助公众识别虚假信息，维护健康的信息生态环境。</p></div></div></section>
      <section className="py-24"><div className="container"><div className="grid md:grid-cols-3 gap-12">{[{ title: '我们的使命', desc: '打击虚假信息，维护信息环境的清朗，帮助公众获取真实、准确的信息。' }, { title: '我们的愿景', desc: '成为最受信赖的事实核查平台，让每个人都能轻松辨别信息真伪。' }, { title: '我们的价值观', desc: '客观、公正、严谨、透明。我们相信事实的力量，坚持用证据说话。' }].map((item, i) => (<div key={i} className="text-center"><h3 className="text-lg font-semibold text-neutral-900 mb-3">{item.title}</h3><p className="text-neutral-600 leading-relaxed">{item.desc}</p></div>))}</div></div></section>
      <section className="py-24 bg-neutral-50"><div className="container"><div className="text-center mb-14"><h2 className="text-2xl font-bold text-neutral-900 mb-3">核查方法</h2><p className="text-neutral-500">严格的事实核查流程，确保每一份报告都有据可依</p></div><div className="max-w-4xl mx-auto"><div className="grid md:grid-cols-2 gap-8">{[{ title: '信息收集', desc: '多渠道收集网络流传的待核实信息，建立线索库' }, { title: '专业评估', desc: '由领域专家评估信息的重要性和核查价值' }, { title: '多方求证', desc: '查阅权威资料，联系相关方核实事实细节' }, { title: '发布报告', desc: '基于证据撰写核查报告，公开所有参考来源' }].map((item, i) => (<div key={i} className="bg-white border border-neutral-200 rounded-lg p-8"><div className="flex items-center gap-4 mb-4"><span className="w-10 h-10 bg-neutral-100 text-neutral-600 rounded-full flex items-center justify-center font-bold">{i + 1}</span><h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3></div><p className="text-neutral-600 leading-relaxed">{item.desc}</p></div>))}</div></div></div></section>
      <section className="py-24"><div className="container"><div className="text-center mb-14"><h2 className="text-2xl font-bold text-neutral-900 mb-3">核心团队</h2><p className="text-neutral-500">来自新闻、技术和学术领域的专业人士</p></div><div className="grid md:grid-cols-4 gap-10">{team.map((m, i) => (<div key={i} className="text-center"><div className="w-28 h-28 bg-neutral-100 rounded-full mx-auto mb-5 flex items-center justify-center"><span className="text-4xl text-neutral-300 font-light">{m.name[0]}</span></div><h3 className="font-semibold text-neutral-900 text-lg">{m.name}</h3><p className="text-sm text-primary-700 font-medium mb-3">{m.role}</p><p className="text-sm text-neutral-500 leading-relaxed">{m.bio}</p></div>))}</div></div></section>
      <section className="py-24 bg-neutral-50"><div className="container"><div className="text-center mb-14"><h2 className="text-2xl font-bold text-neutral-900 mb-3">专家顾问</h2><p className="text-neutral-500">来自各领域的权威专家为我们的核查工作提供指导</p></div><div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">{advisors.map((a, i) => (<div key={i} className="bg-white border border-neutral-200 rounded-lg p-8 text-center"><div className="w-20 h-20 bg-neutral-100 rounded-full mx-auto mb-5 flex items-center justify-center"><span className="text-2xl text-neutral-400 font-light">{a.name[0]}</span></div><h3 className="font-semibold text-neutral-900 text-lg">{a.name}</h3><p className="text-sm text-neutral-500 mt-1">{a.affiliation}</p><p className="text-sm text-primary-700 font-medium mt-2">{a.field}</p></div>))}</div></div></section>
      <section className="py-24"><div className="container"><div className="text-center mb-14"><h2 className="text-2xl font-bold text-neutral-900 mb-3">合作伙伴</h2><p className="text-neutral-500">感谢以下机构对我们的支持与信任</p></div><div className="flex flex-wrap justify-center gap-6">{partners.map((name, i) => (<div key={i} className="px-8 py-4 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-600 font-medium">{name}</div>))}</div></div></section>
      <section className="py-24 bg-neutral-900 text-white"><div className="container text-center"><h2 className="text-2xl font-bold mb-4 text-white">联系我们</h2><p className="text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">如果您有任何问题、建议或合作意向，欢迎随时与我们联系。</p><Link href="/contact" className="btn bg-white text-neutral-900 hover:bg-neutral-100 font-medium">获取联系方式</Link></div></section>
    </main>
    <Footer />
  </>);
}