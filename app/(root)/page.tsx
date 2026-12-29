import type { Metadata } from 'next';
import Link from 'next/link';
import { i18n } from '@/lib/i18n';
import { withBasePath } from '@/lib/base-path';

const target = withBasePath(`/${i18n.defaultLanguage}`);

export const metadata: Metadata = {
  title: 'HEAT Project Research Compendium',
};

export default function Page() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <main className="flex min-h-screen flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-fd-muted-foreground">
          Redirecting to <Link href={target}>{target}</Link>…
        </p>
      </main>
    </>
  );
}
