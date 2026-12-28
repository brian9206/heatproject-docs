import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <span aria-hidden="true" className="site-mark">
        H
      </span>
      <h1 className="text-2xl font-semibold">找不到頁面</h1>
      <p className="text-fd-muted-foreground">你要尋找的頁面可能已被移除或不存在。</p>
      <Link
        href="/"
        className="rounded-lg bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-85"
      >
        返回文件首頁
      </Link>
    </main>
  );
}
