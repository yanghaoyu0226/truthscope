'use client';
import { useRouter, useSearchParams } from 'next/navigation';

interface SearchBarProps { placeholder?: string; }

export default function SearchBar({ placeholder = '搜索待核查的信息...' }: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultQuery = searchParams.get('q') || '';

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const query = new FormData(e.currentTarget).get('query') as string;
    if (query.trim()) router.push(`/checks?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <input
        type="text" name="query" placeholder={placeholder} defaultValue={defaultQuery}
        className="w-full px-4 py-3 pr-24 bg-white border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-500 focus:ring-1 focus:ring-neutral-500 transition-colors"
      />
      <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-neutral-900 text-white text-sm font-medium rounded-full hover:bg-neutral-800 transition-colors">
        搜索
      </button>
    </form>
  );
}