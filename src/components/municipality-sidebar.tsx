'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, Users, Trash2, User } from 'lucide-react';

const navItems = [
  { href: '/municipality', label: 'Overview', icon: LayoutDashboard },
  { href: '/municipality/users', label: 'Users', icon: Users },
  { href: '/municipality/bins', label: 'Bins', icon: Trash2 },
];

export function MunicipalitySidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 flex-col border-r bg-card md:flex">
      <div className="flex h-16 items-center border-b px-6">
        <Logo />
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => (
          <Button
            key={item.href}
            asChild
            variant={pathname === item.href ? 'secondary' : 'ghost'}
            className="w-full justify-start"
          >
            <Link href={item.href}>
              <item.icon className="mr-2 h-4 w-4" />
              {item.label}
            </Link>
          </Button>
        ))}
      </nav>
      <div className="mt-auto p-4">
        <Button asChild variant="outline" className="w-full justify-start">
          <Link href="/dashboard">
            <User className="mr-2 h-4 w-4" />
            User View
          </Link>
        </Button>
      </div>
    </aside>
  );
}
