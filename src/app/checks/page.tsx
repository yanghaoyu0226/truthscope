import { prisma } from '@/lib/db';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SearchBar from '@/components/ui/SearchBar';

interface Props { searchParams: { q?: string; category?: string; page?: string } }

const vLabels: Record<string, string> = { FALSE: '不实', MISLEADING: '误导', UNVERIFIED: '待核实', TRUE: '属实' };
const vClasses: Record<string, string> = { FALSE: 'badge-false', MISLEADING: 'badge-misleading', UNVERIFIED: 'badge-unverified', TRUE: 'badge-true' };
const PAGE_SIZE = 10;

export default async function ChecksPage({ searchParams }: Props) {
  const query = searchParams.q || '';
  const category = searchParams.category || '';
  const page = parseInt(searchParams.page || '1');

  const where: any = { status: 'PUBLISHED' };
  if (category) where.category = category;
  if (query) where.OR = [{ title: { contains: query } }, { claim: { contains: query } }, { category: { contains: query } }];

  const [checks, total, categories] = await Promise.all([
    prisma.check.findMany({ where, orderBy: { publishedAt: 'desc' }, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    prisma.check.count({ where }),
    prisma.check.groupBy({ by: ['category'], where: { status: 'PUBLISHED' }, _count: { id: true } }),
  ]);

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (<>
    <Header />
    <main className="py-16">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <h1 className="text-3xl font-bold text-neutral-900 mb-3">信息核查</h1>
          <p className="text-neutral-500 mb-8">浏览我们的核查数据库，了解各类信息的真伪</p>
          <SearchBar />
        </div>
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-8 border-b border-neutral-200">
          <span className="text-sm text-neutral-400 mr-2">分类</span>
          <Link href="/checks" className={`px-4 py-2 text-sm rounded-full transition-colors ${!category ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}>全部</Link>
          {categories.map((cat) => (
            <Link key={cat.category} href={`/checks?category=${encodeURIComponent(cat.category)}`} className={`px-4 py-2 text-sm rounded-full transition-colors ${category === cat.category ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'}`}>{cat.category}</Link>
          ))}
        </div>
        <div className="flex items-center justify-between mb-6"><p className="text-sm text-neutral-400">{query && <span>搜索 &ldquo;{query}&rdquo;，</span>}共 <span className="text-neutral-700 font-medium">{total}</span> 条结果</p></div>
        {checks.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {checks.map((c) => (
              <Link key={c.id} href={`/checks/${c.slug}`}><article className="card group cursor-pointer">
                <div className="flex items-center gap-2 mb-3"><span className={`badge ${vClasses[c.verdict]}`}>{vLabels[c.verdict]}</span><span className="text-xs text-neutral-400">{c.category}</span><span className="text-neutral-300 ml-auto text-xs">{c.publishedAt?.toLocaleDateString('zh-CN')}</span></div>
                <h3 className="font-semibold text-neutral-900 mb-2 group-hover:text-primary-700 transition-colors leading-snug">{c.title}</h3>
                <p className="text-sm text-neutral-500 line-clamp-2">&ldquo;{c.claim}&rdquo;</p>
              </article></Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20"><h2 className="text-lg font-semibold text-neutral-900 mb-2">未找到相关结果</h2><p className="text-neutral-500 mb-6">请尝试其他关键词或浏览分类</p><Link href="/checks" className="btn btn-secondary">查看全部核查</Link></div>
        )}
        {totalPages > 1 && (
          <div className="flex justify-center mt-14"><nav className="flex items-center gap-1">
            {page > 1 && <Link href={`/checks?page=${page - 1}${category ? `&category=${category}` : ''}${query ? `&q=${query}` : ''}`} className="px-3 py-2 text-sm text-neutral-400 hover:text-neutral-600">上一页</Link>}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link key={p} href={`/checks?page=${p}${category ? `&category=${category}` : ''}${query ? `&q=${query}` : ''}`} className={`w-9 h-9 text-sm rounded-full transition-colors flex items-center justify-center ${p === page ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:bg-neutral-100'}`}>{p}</Link>
            ))}
            {page < totalPages && <Link href={`/checks?page=${page + 1}${category ? `&category=${category}` : ''}${query ? `&q=${query}` : ''}`} className="px-3 py-2 text-sm text-neutral-400 hover:text-neutral-600">下一页</Link>}
          </nav></div>
        )}
      </div>
    </main>
    <Footer />
  </>);
}