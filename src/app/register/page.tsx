import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function RegisterPage() {
  return (<>
    <Header />
    <main className="py-20"><div className="container max-w-md">
      <div className="text-center mb-10"><h1 className="text-2xl font-bold text-neutral-900 mb-2">创建账户</h1><p className="text-neutral-500 text-sm">注册即可参与信息核查与讨论</p></div>
      <form className="space-y-5">
        <div><label className="block text-sm font-medium text-neutral-700 mb-1.5">姓名</label><input type="text" required className="input-field" placeholder="请输入您的姓名" /></div>
        <div><label className="block text-sm font-medium text-neutral-700 mb-1.5">邮箱地址</label><input type="email" required className="input-field" placeholder="your@email.com" /></div>
        <div><label className="block text-sm font-medium text-neutral-700 mb-1.5">密码</label><input type="password" required minLength={8} className="input-field" placeholder="至少8个字符" /></div>
        <div><label className="block text-sm font-medium text-neutral-700 mb-1.5">确认密码</label><input type="password" required className="input-field" placeholder="再次输入密码" /></div>
        <div className="flex items-start gap-2"><input type="checkbox" required className="rounded border-neutral-300 mt-0.5" /><span className="text-sm text-neutral-500">我已阅读并同意<Link href="/terms" className="text-neutral-900 hover:underline">使用条款</Link>和<Link href="/privacy" className="text-neutral-900 hover:underline">隐私政策</Link></span></div>
        <button type="submit" className="btn btn-primary w-full py-3">创建账户</button>
      </form>
      <div className="mt-8 text-center text-sm text-neutral-500">已有账户？{' '}<Link href="/login" className="text-neutral-900 font-medium hover:underline">立即登录</Link></div>
    </div></main>
    <Footer />
  </>);
}