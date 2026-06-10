import { prisma } from '@/lib/db';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SearchBar from '@/components/ui/SearchBar';

export const revalidate = 60; // 每分钟重新生成

const vLabels: Record<string, string> = { FALSE: '不实', MISLEADING: '误导', UNVERIFIED: '待核实', TRUE: '属实' };
const vClasses: Record<string, string> = { FALSE: 'badge-false', MISLEADING: 'badge-misleading', UNVERIFIED: 'badge-unverified', TRUE: 'badge-true' };

async function getHomeData() {
  const [featured, secondary, latest, papers, stats] = await Promise.all([
    prisma.check.findFirst({ where: { status: 'PUBLISHED' }, orderBy: { publishedAt: 'desc' }, include: { sources: true } }),
    prisma.check.findMany({ where: { status: 'PUBLISHED' }, orderBy: { publishedAt: 'desc' }, skip: 1, take:2 }),
    prisma.check.findMany({ where: { status: 'PUBLISHED' }, orderBy: { publishedAt: 'desc' }, skip: 3, take: 8 }),
    prisma.paper.findMany({ where: { status: 'PUBLISHED' }, orderBy: { publishedAt: 'desc' }, take: 3 }),
    prisma.check.count({ where: { status: 'PUBLISHED' } }),
  ]);

  const categories = await prisma.check.groupBy({ by: ['category'], where: { status: 'PUBLISHED' }, _count: { id: true } });

  return { featured, secondary, latest, papers, totalChecks: stats, categories };
}

export default async function HomePage() {
  const { featured, secondary, latest, papers, totalChecks, categories } = await getHomeData();

  if (!featured) {
    return (<><Header /><main className="py-20"><div className="container text-center"><h1 className="text-2xl font-bold text-neutral-900">暂无内容</h1></div></main><Footer /></>);
  }

  return (
    <>
      <Header />

      {/* 封面热点 */}
      <section className="pt-10 pb-14 border-b border-neutral-200">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <Link href={`/checks/${featured.slug}`}>
                <div className="aspect-[16/9] bg-neutral-100 rounded-lg mb-6 relative overflow-hidden border border-neutral-200">
                  {featured.coverImage ? (
                    <img src={featured.coverImage} alt={featured.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center"><div className="text-center"><div className="w-16 h-16 bg-neutral-200 rounded-full mx-auto mb-3" /><span className="text-sm text-neutral-400">封面图片</span></div></div>
                  )}
                  <div className="absolute top-4 left-4"><span className={`badge ${vClasses[featured.verdict]}`}>{vLabels[featured.verdict]}</span></div>
                </div>
              </Link>
              <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 leading-tight mb-4">
                <Link href={`/checks/${featured.slug}`} className="hover:text-primary-700 transition-colors">{featured.title}</Link>
              </h1>
              <p className="text-neutral-600 text-sm leading-relaxed mb-4">{featured.summary}</p>
              <div className="flex items-center gap-3 text-sm text-neutral-400">
                <span>{featured.category}</span><span>·</span><time>{featured.publishedAt?.toLocaleDateString('zh-CN')}</time>
              </div>
            </div>
            <div className="lg:col-span-2 flex flex-col gap-6">
              {secondary.map((story) => (
                <article key={story.id} className="group">
                  <Link href={`/checks/${story.slug}`}>
                    <div className="aspect-[16/9] bg-neutral-100 rounded-lg mb-3 relative overflow-hidden border border-neutral-200">
                      <div className="absolute inset-0 flex items-center justify-center"><div className="w-12 h-12 bg-neutral-200 rounded-full" /></div>
                      <div className="absolute top-3 left-3"><span className={`badge ${vClasses[story.verdict]} text-xs`}>{vLabels[story.verdict]}</span></div>
                    </div>
                    <h2 className="font-semibold text-neutral-900 group-hover:text-primary-700 transition-colors leading-snug">{story.title}</h2>
                  </Link>
                  <div className="flex items-center gap-3 text-xs text-neutral-400 mt-2"><span>{story.category}</span><span>·</span><time>{story.publishedAt?.toLocaleDateString('zh-CN')}</time></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 搜索 */}
      <section className="py-8 border-b border-neutral-200 bg-neutral-50">
        <div className="container"><div className="max-w-xl mx-auto"><h2 className="text-center text-sm font-medium text-neutral-500 mb-3">输入您想核实的说法或关键词</h2><SearchBar /></div></div>
      </section>

      {/* 数据概览 */}
      <section className="py-10 border-b border-neutral-100">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center"><div className="text-2xl font-bold text-neutral-900 mb-1">{totalChecks}+</div><div className="text-xs text-neutral-500">累计核查</div></div>
            <div className="text-center"><div className="text-2xl font-bold text-neutral-900 mb-1">28</div><div className="text-xs text-neutral-500">合作机构</div></div>
            <div className="text-center"><div className="text-2xl font-bold text-neutral-900 mb-1">56</div><div className="text-xs text-neutral-500">专家团队</div></div>
            <div className="text-center"><div className="text-2xl font-bold text-neutral-900 mb-1">99.2%</div><div className="text-xs text-neutral-500">准确率</div></div>
          </div>
        </div>
      </section>

      {/* 最新核查 */}
      <section className="py-12">
        <div className="container">
          <div className="flex items-end justify-between mb-8 pb-4 border-b border-neutral-200">
            <div><h2 className="text-xl font-bold text-neutral-900">最新核查</h2><p className="text-sm text-neutral-500 mt-1">基于事实与证据的信息验证</p></div>
            <Link href="/checks" className="text-sm text-primary-700 hover:text-primary-800 font-medium flex items-center gap-1">查看全部<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {latest.map((c) => (
              <article key={c.id} className="group"><Link href={`/checks/${c.slug}`} className="block">
                <div className="flex items-center gap-2 mb-3"><span className={`badge ${vClasses[c.verdict]}`}>{vLabels[c.verdict]}</span><span className="text-xs text-neutral-400">{c.category}</span></div>
                <h3 className="font-medium text-neutral-900 mb-2 group-hover:text-primary-700 transition-colors text-sm leading-snug line-clamp-2">{c.title}</h3>
                <p className="text-xs text-neutral-500 line-clamp-2 mb-3">&ldquo;{c.claim}&rdquo;</p>
                <time className="text-xs text-neutral-400">{c.publishedAt?.toLocaleDateString('zh-CN')}</time>
              </Link></article>
            ))}
          </div>
        </div>
      </section>

      {/* 学术诚信 + 热门话题 */}
      <section className="py-12 bg-neutral-50 border-t border-neutral-200">
        <div className="container"><div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6"><h2 className="text-lg font-bold text-neutral-900">学术诚信</h2><Link href="/papers" className="text-sm text-primary-700 hover:text-primary-800 font-medium">更多 →</Link></div>
            <div className="space-y-4">{papers.map((p) => (
              <article key={p.id} className="bg-white border border-neutral-200 rounded-lg p-5 group hover:shadow-sm transition-shadow">
                <div className="flex items-center gap-2 mb-2"><span className={`badge ${vClasses[p.verdict]}`}>{vLabels[p.verdict]}</span><span className="text-xs text-neutral-400">{p.publishedAt?.toLocaleDateString('zh-CN')}</span></div>
                <h3 className="font-semibold text-neutral-900 group-hover:text-primary-700 transition-colors mb-1"><Link href={`/papers/${p.slug}`}>{p.title}</Link></h3>
                <p className="text-sm text-neutral-500">{p.journal}</p>
              </article>
            ))}</div>
          </div>
          <div>
            <h2 className="text-lg font-bold text-neutral-900 mb-6">热门话题</h2>
            <div className="bg-white border border-neutral-200 rounded-lg divide-y divide-neutral-100">
              {categories.map((cat, i) => (
                <Link key={cat.category} href={`/checks?category=${encodeURIComponent(cat.category)}`} className="flex items-center justify-between px-5 py-4 hover:bg-neutral-50 transition-colors group">
                  <div><div className="flex items-center gap-2"><span className="text-xs text-neutral-400 font-medium w-4">{i + 1}</span><span className="font-medium text-neutral-900 text-sm group-hover:text-primary-700 transition-colors">{cat.category}</span></div><span className="text-xs text-neutral-400 ml-6">{cat._count.id} 篇核查</span></div>
                </Link>
              ))}
            </div>
          </div>
        </div></div>
      </section>

      {/* 核查方法 */}
      <section className="py-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-10"><h2 className="text-xl font-bold text-neutral-900 mb-3">我们的工作方法</h2><p className="text-neutral-500 text-sm">严格的事实核查流程，确保每一份报告都有据可依、有理可循</p></div>
          <div className="grid md:grid-cols-4 gap-6">{[{ num: '01', title: '信息收集', desc: '多渠道收集网络流传的待核实信息，建立线索库' }, { num: '02', title: '专业评估', desc: '由领域专家评估信息的重要性和核查价值' }, { num: '03', title: '多方求证', desc: '查阅权威资料，联系相关方核实事实细节' }, { num: '04', title: '发布报告', desc: '基于证据撰写核查报告，公开所有参考来源' }].map((item, i) => (
            <div key={i} className="text-center"><div className="text-2xl font-light text-neutral-300 mb-3">{item.num}</div><h3 className="font-semibold text-neutral-900 mb-2 text-sm">{item.title}</h3><p className="text-xs text-neutral-500 leading-relaxed">{item.desc}</p></div>
          ))}</div>
        </div>
      </section>

      {/* 合作机构 */}
      <section className="py-10 bg-neutral-50 border-t border-neutral-200">
        <div className="container"><h2 className="text-center text-sm font-medium text-neutral-400 mb-6">合作机构</h2><div className="flex flex-wrap justify-center items-center gap-6">{['中国记协', '中国互联网联合辟谣平台', '中国科协', '北京大学', '清华大学', '复旦大学'].map((name, i) => (<div key={i} className="px-4 py-2 bg-white border border-neutral-200 rounded text-sm text-neutral-500">{name}</div>))}</div></div>
      </section>

      {/* CTA */}
      <section className="py-14 border-t border-neutral-200">
        <div className="container"><div className="max-w-xl mx-auto text-center"><h2 className="text-xl font-bold text-neutral-900 mb-3">一起维护信息环境</h2><p className="text-neutral-500 text-sm mb-8 leading-relaxed">如果您发现了可疑的信息，欢迎提供给我们。我们的团队会认真对待每一条信息，并基于事实给出客观的核查结果。</p><Link href="/submit" className="btn btn-primary px-10 py-3">与我们分享</Link></div></div>
      </section>

      <Footer />
    </>
  );
}