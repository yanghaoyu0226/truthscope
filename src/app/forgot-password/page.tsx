import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function ForgotPasswordPage() {
  return (<>
    <Header />
    <main className="py-20"><div className="container max-w-md">
      <div className="text-center mb-10"><h1 className="text-2xl font-bold text-neutral-900 mb-2">忘记密码</h1><p className="text-neutral-500 text-sm">输入您的邮箱地址，我们将发送重置链接</p></div>
      <form className="space-y-5">
        <div><label className="block text-sm font-medium text-neutral-700 mb-1.5">邮箱地址</label><input type="email" required className="input-field" placeholder="your@email.com" /></div>
        <button type="submit" className="btn btn-primary w-full py-3">发送重置链接</button>
      </form>
      <div className="mt-8 text-center text-sm text-neutral-500"><Link href="/login" className="text-neutral-900 font-medium hover:underline">返回登录</Link></div>
    </div></main>
    <Footer />
  </>);
}