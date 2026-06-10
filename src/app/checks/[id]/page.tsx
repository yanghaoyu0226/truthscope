import { prisma } from '@/lib/db';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { notFound } from 'next/navigation';

interface Props { params: { id: string } }

const vLabels: Record<string, string> = { FALSE: '不实信息', MISLEADING: '存在误导', UNVERIFIED: '尚待核实', TRUE: '基本属实' };
const vDescs: Record<string, string> = { FALSE: '经核查，该信息为虚假内容', MISLEADING: '经核查，该信息存在误导性', UNVERIFIED: '目前无法证实该信息的真实性', TRUE: '经核查，该信息基本属实' };
const vDots: Record<string, string> = { FALSE: 'bg-red-500', MISLEADING: 'bg-amber-500', UNVERIFIED: 'bg-neutral-400', TRUE: 'bg-green-500' };
const vClasses: Record<string, string> = { FALSE: 'badge-false', MISLEADING: 'badge-misleading', UNVERIFIED: 'badge-unverified', TRUE: 'badge-true' };

export async function generateMetadata({ params }: Props) {
  const check = await prisma.check.findUnique({ where: { slug: params.id } });
  if (!check) return { title: '核查详情 - TruthScope' };
  return { title: `${check.title} - TruthScope`, description: check.summary };
}

export default async function CheckDetailPage({ params }: Props) {
  const check = await prisma.check.findUnique({ where: { slug: params.id }, include: { sources: true } });
  if (!check) notFound();

  const related = await prisma.check.findMany({
    where: { category: check.category, id: { not: check.id }, status: 'PUBLISHED' },
    take: 3,
    orderBy: { publishedAt: 'desc' },
  });

  return (<>
    <Header />
    <main className="py-16">
      <div className="container max-w-3xl">
        <nav className="text-sm text-neutral-400 mb-8"><Link href="/" className="hover:text-neutral-700">首页</Link><span className="mx-2">/</span><Link href="/checks" className="hover:text-neutral-700">核查</Link><span className="mx-2">/</span><span className="text-neutral-600">{check.category}</span></nav>
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4 text-sm text-neutral-400"><span>{check.category}</span><span>·</span><time>{check.publishedAt?.toLocaleDateString('zh-CN')}</time></div>
          <h1 className="text-3xl font-bold text-neutral-900 leading-tight mb-6">{check.title}</h1>
          <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-lg border border-neutral-200"><span className={`w-3 h-3 rounded-full ${vDots[check.verdict]}`} /><div><span className="font-semibold text-neutral-900">{vLabels[check.verdict]}</span><p className="text-sm text-neutral-500 mt-0.5">{vDescs[check.verdict]}</p></div></div>
        </header>
        <section className="mb-10 p-6 bg-neutral-50 rounded-lg border-l-4 border-neutral-300"><h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-3">原始说法</h2><p className="text-lg text-neutral-700 italic leading-relaxed">&ldquo;{check.claim}&rdquo;</p></section>
        {check.background && <section className="mb-10"><h2 className="text-lg font-semibold text-neutral-900 mb-4">核查背景</h2><p className="text-neutral-600 leading-relaxed">{check.background}</p></section>}
        {check.process && <section className="mb-10"><h2 className="text-lg font-semibold text-neutral-900 mb-4">核查过程</h2><div className="text-neutral-600 leading-relaxed whitespace-pre-line">{check.process}</div></section>}
        <section className="mb-10 p-6 bg-neutral-50 rounded-lg border border-neutral-200"><h2 className="text-lg font-semibold text-neutral-900 mb-4">核查结论</h2><p className="text-neutral-700 leading-relaxed">{check.conclusion}</p></section>
        {check.expertOpinion && <section className="mb-10 p-6 border border-neutral-200 rounded-lg"><h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-4">专家意见</h2><blockquote className="text-neutral-600 italic leading-relaxed mb-3">&ldquo;{check.expertOpinion}&rdquo;</blockquote><cite className="text-sm text-neutral-400 not-italic">— {check.expertTitle}</cite></section>}
        {check.sources.length > 0 && <section className="mb-12"><h2 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-4">参考来源</h2><ul className="space-y-3">{check.sources.map((s, i) => (<li key={i}><Link href={s.url} className="text-sm text-neutral-600 hover:text-primary-700 flex items-start gap-2 transition-colors"><span className="text-neutral-300 mt-0.5 shrink-0">→</span><span>{s.title}</span></Link></li>))}</ul></section>}
        {related.length > 0 && <section className="mb-12"><h2 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-4">相关核查</h2><div className="space-y-3">{related.map((r) => (<Link key={r.id} href={`/checks/${r.slug}`} className="flex items-center justify-between p-4 border border-neutral-200 rounded-lg hover:bg-neutral-50 transition-colors group"><span className="text-sm text-neutral-700 group-hover:text-primary-700 transition-colors">{r.title}</span><span className={`badge ${vClasses[r.verdict]} shrink-0`}>{vLabels[r.verdict]}</span></Link>))}</div></section>}
        <hr className="divider" />
        <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-neutral-400"><div><span>核查：{check.author}</span><span className="mx-2">·</span><span>审核：{check.reviewer}</span></div><div className="flex items-center gap-4"><button className="text-neutral-400 hover:text-neutral-700 transition-colors">分享</button><button className="text-neutral-400 hover:text-neutral-700 transition-colors">反馈</button></div></footer>
      </div>
    </main>
    <Footer />
  </>);
}