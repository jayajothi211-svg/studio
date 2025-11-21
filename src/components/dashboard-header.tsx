import { UserNav } from '@/components/user-nav';

export function DashboardHeader() {
  // In a real app, you'd get the title dynamically based on the route
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-end gap-4 border-b bg-card px-4 md:px-6">
        <UserNav />
    </header>
  );
}
