'use client';

import type { ComponentProps } from 'react';
import { RootProvider } from 'fumadocs-ui/provider/next';
import SearchDialog from '@/components/search';

export function Provider({ children, search, ...props }: ComponentProps<typeof RootProvider>) {
  return (
    <RootProvider search={{ ...search, SearchDialog }} {...props}>
      {children}
    </RootProvider>
  );
}
