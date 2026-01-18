'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/Icon';

interface SidebarItem {
    name: string;
    href: string;
    icon: string;
}

interface SidebarProps {
    items: SidebarItem[];
    title: string;
}

export default function Sidebar({ items, title }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-gradient-to-b from-stone-800 to-stone-900 shadow-xl">
            {/* Logo */}
            <div className="flex h-16 items-center justify-center border-b border-stone-700">
                <Link href="/" className="flex items-center gap-2">
                    <Icon name="coffee" size="xl" className="text-amber-500" />
                    <span className="text-xl font-bold text-white">{title}</span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="mt-6 px-4">
                <ul className="space-y-2">
                    {items.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${isActive
                                        ? 'bg-amber-700 text-white shadow-lg'
                                        : 'text-stone-300 hover:bg-stone-700 hover:text-white'
                                        }`}
                                >
                                    <Icon name={item.icon} size="lg" className={isActive ? 'text-white' : 'text-stone-400'} />
                                    <span>{item.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer */}
            <div className="absolute bottom-4 left-4 right-4">
                <Link
                    href="/"
                    className="flex items-center justify-center gap-2 rounded-lg bg-stone-700 px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-600"
                >
                    <Icon name="arrowLeft" size="md" className="text-white" />
                    <span>Kembali ke Home</span>
                </Link>
            </div>
        </aside>
    );
}
