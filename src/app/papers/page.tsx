import { prisma } from '@/lib/db';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const vLabels: Record<string, string> = { TRUE: '属实', MISLEADING: '部分属实', FALSE: '不实', UNVERIFIED: '待核实' };
const vClasses: Record<string, string> = { TRUE: 'badge-true', MISLEADING: 'badge-misleading', FALSE: 'badge-false', UNVERIFIED: 'badge-unverified' };

export default async function PapersPage() {
  const [papers, stats] = await Promise.all([
    prisma.paper.findMany({ where: { status: 'PUBLISHED' }, orderBy: { publishedAt: 'desc' } }),
    { total: await prisma.paper.count({ where: { status: 'PUBLISHED' } }), confirmed: await prisma.paper.count({ where: { status: 'PUBLISHED', verdict: 'TRUE' } }), partial: await prisma.paper.count({ where: { status: 'PUBLISHED', verdict: 'MISLEADING' } }), submissions: 156 },
  ]);

  return (<>
    <Header />
    <main className="py-16">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-16"><h1 className="text-3xl font-bold text-neutral-900 mb-3">学术诚信</h1><p className="text-neutral-500 leading-relaxed">我们关注学术诚信问题，对涉嫌学术不端的论文进行调查核实。所有调查均基于公开可查的证据。</p></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="text-center p-6 bg-neutral-50 rounded-lg"><div className="text-2xl font-bold text-neutral-900 mb-1">{stats.total}</div><div className="text-sm text-neutral-500">已核查论文</div></div>
          <div className="text-center p-6 bg-neutral-50 rounded-lg"><div className="text-2xl font-bold text-neutral-900 mb-1">{stats.confirmed}</div><div className="text-sm text-neutral-500">确认问题</div></div>
          <div className="text-center p-6 bg-neutral-50 rounded-lg"><div className="text-2xl font-bold text-neutral-900 mb-1">{stats.partial}</div><div className="text-sm text-neutral-500">部分问题</div></div>
          <div className="text-center p-6 bg-neutral-50 rounded-lg"><div className="text-2xl font-bold text-neutral-900 mb-1">{stats.submissions}</div><div className="text-sm text-neutral-500">收到线索</div></div>
        </div>
        <div className="space-y-4">{papers.map((p) => (<article key={p.id} className="card group"><Link href={`/papers/${p.slug}`} className="block"><div className="flex items-start justify-between gap-4"><div className="flex-1"><div className="flex items-center gap-2 mb-2"><span className={`badge ${vClasses[p.verdict]}`}>{vLabels[p.verdict]}</span><span className="text-xs text-neutral-400">{p.publishedAt?.toLocaleDateString('zh-CN')}</span></div><h3 className="font-semibold text-neutral-900 group-hover:text-primary-700 transition-colors mb-1">{p.title}</h3><p className="text-sm text-neutral-400 mb-2">{p.journal} · {p.year}</p><p className="text-sm text-neutral-500">{p.summary}</p></div></div></Link></article>))}</div>
        <div className="mt-16 p-10 bg-neutral-50 rounded-lg text-center border border-neutral-200"><h2 className="text-xl font-semibold text-neutral-900 mb-3">发现疑似学术不端行为？</h2><p className="text-neutral-500 mb-6 max-w-lg mx-auto">向我们提供相关信息，我们的团队将进行调查核实。</p><Link href="/submit" className="btn btn-primary px-10 py-3">与我们分享</Link></div>
      </div>
    </main>
    <Footer />
  </>);
}