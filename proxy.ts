import { NextRequest, NextResponse } from 'next/server';
import { isMarkdownPreferred, rewritePath } from 'fumadocs-core/negotiation';

const { rewrite: rewriteDocs } = rewritePath('/{*path}', '/llms.mdx/{*path}');

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    !isMarkdownPreferred(request) ||
    /\.(md|txt)$/.test(pathname) ||
    /^\/(api|og|llms)/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const result = pathname === '/' ? '/llms.mdx/index' : rewriteDocs(pathname);

  if (result) {
    return NextResponse.rewrite(new URL(result, request.nextUrl), {
      // this URL has two representations, selected by `Accept`
      headers: { Vary: 'Accept' },
    });
  }

  return NextResponse.next();
}
