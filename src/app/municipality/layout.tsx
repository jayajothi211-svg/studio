import type { ReactNode } from 'react';
import { MunicipalitySidebar } from '@/components/municipality-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';

export default function MunicipalityLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen w-full">
      <MunicipalitySidebar />
      <div className="flex flex-col flex-1">
        <DashboardHeader />
        <main className="flex-1 p-4 md:p-6 lg:p-8 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}
