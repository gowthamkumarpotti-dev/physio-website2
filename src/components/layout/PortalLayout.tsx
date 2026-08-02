import React from 'react';
import Sidebar from './Sidebar';

interface PortalLayoutProps {
  children: React.ReactNode;
  type: 'lender' | 'customer' | 'admin';
}

export default function PortalLayout({ children, type }: PortalLayoutProps) {
  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <Sidebar type={type} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-6 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
