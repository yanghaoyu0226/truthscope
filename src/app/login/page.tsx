import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function LoginPage() {
  return (<>
    <Header />
    <main className="py-20"><div className="container max-w-md">
      <div className="text-center mb-10"><h1 className="text-2xl font-bold text-neutral-900 mb-2">欢迎回来</h1><p className="text-neutral-500 text-sm">登录您的账户以继续使用</p></div>
      <form className="space-y-5">
        <div><label className="block text-sm font-medium text-neutral-700 mb-1.5">邮箱地址</label><input type="email" required className="input-field" placeholder="your@email.com" /></div>
        <div><label className="block text-sm font-medium text-neutral-700 mb-1.5">密码</label><input type="password" required className="input-field" placeholder="请输入密码" /></div>
        <div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="rounded border-neutral-300" /><span className="text-neutral-500">记住我</span></label><Link href="/forgot-password" className="text-neutral-500 hover:text-neutral-900">忘记密码？</Link></div>
        <button type="submit" className="btn btn-primary w-full py-3">登录</button>
      </form>
      <div className="mt-8 text-center text-sm text-neutral-500">还没有账户？{' '}<Link href="/register" className="text-neutral-900 font-medium hover:underline">立即注册</Link></div>
    </div></main>
    <Footer />
  </>);
}