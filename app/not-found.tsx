import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <h1 className="text-2xl font-semibold text-emerald-900 mb-2">404</h1>
      <p className="text-emerald-700 mb-4">页面不存在</p>
      <Link href="/zh" className="text-emerald-600 hover:underline">
        返回首页
      </Link>
    </div>
  );
}
