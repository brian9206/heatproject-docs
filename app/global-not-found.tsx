import Link from 'next/link';
import { Inter } from 'next/font/google';
import './global.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata = {
  title: 'Page not found | HEAT Project Research Compendium',
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <main className="flex min-h-screen flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
          <span aria-hidden="true" className="site-mark">
            H
          </span>
          <h1 className="text-2xl font-semibold">Page not found</h1>
          <p className="text-fd-muted-foreground">
            The page you are looking for may have been removed or does not exist.
          </p>
          <Link
            href="/en"
            className="rounded-lg bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-85"
          >
            Back to docs home
          </Link>
        </main>
      </body>
    </html>
  );
}
