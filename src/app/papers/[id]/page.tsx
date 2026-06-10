import { prisma } from '@/lib/db';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { notFound } from 'next/navigation';

interface Props { params: { id: string } }

const vLabels: Record<string, string> = { FALSE: '不实', MISLEADING: '部分属实', UNVERIFIED: '待核实', TRUE: '属实' };
const vDescs: Record<string, string> = { FALSE: '经核查，该指控不成立', MISLEADING: '经核查，该论文存在部分问题', UNVERIFIED: '目前无法得出明确结论', TRUE: '经核查，该论文确实存在问题' };
const vDots: Record<string, string> = { FALSE: 'bg-neutral-400', MISLEADING: 'bg-amber-500', UNVERIFIED: 'bg-neutral-400', TRUE: 'bg-green-500' };

export async function generateMetadata({ params }: Props) {
  const paper = await prisma.paper.findUnique({ where: { slug: params.id } });
  if (!paper) return { title: '论文详情 - TruthScope' };
  return { title: `${paper.title} - TruthScope`, description: paper.summary };
}

export default async function PaperDetailPage({ params }: Props) {
  const paper = await prisma.paper.findUnique({ where: { slug: params.id }, include: { sources: true } });
  if (!paper) notFound();

  return (<>
    <Header />
    <main className="py-16">
      <div className="container max-w-3xl">
        <nav className="text-sm text-neutral-400 mb-8"><Link href="/" className="hover:text-neutral-700">首页</Link><span className="mx-2">/</span><Link href="/papers" className="hover:text-neutral-700">学术</Link><span className="mx-2">/</span><span className="text-neutral-600">论文详情</span></nav>
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4 text-sm text-neutral-400"><span>{paper.journal}</span><span>·</span><span>{paper.year}</span><span>·</span><time>{paper.publishedAt?.toLocaleDateString('zh-CN')}</time></div>
          <h1 className="text-3xl font-bold text-neutral-900 leading-tight mb-3">{paper.title}</h1>
          <p className="text-sm text-neutral-500 mb-6">作者：{paper.authors}</p>
          <div className="flex items-center gap-3 p-4 bg-neutral-50 rounded-lg border border-neutral-200"><span className={`w-3 h-3 rounded-full ${vDots[paper.verdict]}`} /><div><span className="font-semibold text-neutral-900">{vLabels[paper.verdict]}</span><p className="text-sm text-neutral-500 mt-0.5">{vDescs[paper.verdict]}</p></div></div>
        </header>
        <section className="mb-10 p-6 bg-neutral-50 rounded-lg border-l-4 border-neutral-300"><h2 className="text-xs font-medium text-neutral-400 uppercase tracking-wider mb-3">摘要</h2><p className="text-neutral-700 leading-relaxed">{paper.summary}</p></section>
        <article className="prose prose-neutral max-w-none mb-12" dangerouslySetInnerHTML={{ __html: paper.content }} />
        {paper.sources.length > 0 && <section className="mb-12"><h2 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-4">参考来源</h2><ul className="space-y-3">{paper.sources.map((s, i) => (<li key={i}><Link href={s.url} className="text-sm text-neutral-600 hover:text-primary-700 flex items-start gap-2"><span className="text-neutral-300">→</span><span>{s.title}</span></Link></li>))}</ul></section>}
        <hr className="divider" />
        <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-neutral-400"><div><span>调查：{paper.author}</span><span className="mx-2">·</span><span>审核：{paper.reviewer}</span></div><div className="flex items-center gap-4"><button className="text-neutral-400 hover:text-neutral-700 transition-colors">分享</button><button className="text-neutral-400 hover:text-neutral-700 transition-colors">反馈</button></div></footer>
      </div>
    </main>
    <Footer />
  </>);
}