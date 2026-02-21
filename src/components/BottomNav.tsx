'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const tabs = [
  { href: '/today', label: 'Today', icon: '◎' },
  { href: '/build', label: 'Builder', icon: '⚙' },
  { href: '/bell', label: 'Bell', icon: '🔔' },
  { href: '/ground', label: 'Ground', icon: '◒' },
] as const;

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-breath/30 bg-stone-100/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-md justify-around py-2">
        {tabs.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-0.5 px-4 py-1 text-xs transition-colors ${
                active ? 'text-stone-900' : 'text-breath'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
