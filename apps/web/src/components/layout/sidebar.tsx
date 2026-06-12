'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const items = [
  {
    label: 'Dashboard',
    href: '/',
  },
  {
    label: 'Inventory',
    href: '/inventory',
  },
  {
    label: 'Procurement',
    href: '/procurement',
  },
  {
    label: 'Reports',
    href: '/reports',
  },
   {
    label: 'Suppliers',
    href: '/suppliers',
  },
   {
    label: 'Risk',
    href: '/risk',
  },
   {
    label: 'Activity',
    href: '/activity',
  },
   {
    label: 'Copilot',
    href: '/copilot',
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r h-screen p-4">
      <h2 className="font-bold text-xl mb-6">
        Procurement AI
      </h2>

      <nav className="space-y-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block rounded px-3 py-2 ${
              pathname === item.href
                ? 'bg-gray-200'
                : ''
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}