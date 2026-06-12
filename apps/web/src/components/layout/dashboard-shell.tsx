import { ReactNode } from 'react';

import { Sidebar } from './sidebar';
import { Header } from './header';

interface Props {
  children: ReactNode;
}

export function DashboardShell({
  children,
}: Props) {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="flex-1 overflow-y-auto p-6 bg-muted/20">
          {children}
        </main>
      </div>
    </div>
  );
}