'use client';

import React from 'react';
import MaterialSymbol from '../Common/MaterialSymbol';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Navigation items
const navItems = [
  { to: "/", icon: 'dashboard', label: 'Dashboard' },
  // { to: "/deals", icon: 'package', label: 'Deals' },
  { to: "/leads", icon: 'cases', label: 'Leads' },
  { to: "/clients", icon: 'group', label: 'Clients' },
  // { to: "/map", icon: 'map', label: 'Map' },
];

const BottomNav = () => {
  const pathname = usePathname(); // Current route

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-gray-200 bg-background-light/80 backdrop-blur-lg dark:border-white/10 dark:bg-primary pb-safe">
      <div className="mx-auto flex h-16 max-w-md items-center justify-around px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.to;

          return (
            <Link
              key={item.label}
              href={item.to}
              className={`flex flex-col items-center justify-center gap-1 ${
                isActive ? "text-[#00ffcc]" : "text-gray-500 dark:text-gray-400"
              }`}
            >
              <MaterialSymbol
                icon={item.icon}
                size="text-2xl"
                fill={isActive}
                bold={isActive}
              />
              <span className={`text-xs ${isActive ? "font-bold" : "font-medium"}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
