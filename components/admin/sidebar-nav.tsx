'use client';
import { useState, useEffect } from 'react';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';

import {
    Settings,
    LogOut,
    LayoutGrid,
    BriefcaseBusiness,
    BarChart3,
    Upload,
    Trash2,
    PanelLeftClose,
    PanelLeftOpen,
    Sun,
    Moon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export function SidebarNav({ expanded = false, onLinkClick, onToggleExpanded }: { readonly expanded?: boolean, readonly onLinkClick?: () => void, readonly onToggleExpanded?: () => void }) {
    const pathname = usePathname();
    const router = useRouter();
    const { theme, setTheme } = useTheme();

    const navItems = [
        { icon: LayoutGrid, label: 'Dashboard', href: '/admin' },
        { icon: BriefcaseBusiness, label: 'Lavori', href: '/admin/jobs' },
        { icon: Trash2, label: 'Cestino', href: '/admin/jobs/trash' },
        { icon: Upload, label: 'Importa', href: '/admin/imports' },
        { icon: BarChart3, label: 'Statistiche', href: '/admin/statistics' },
        { icon: Settings, label: 'Impostazioni', href: '/admin/settings' },
    ];

    const handleLogout = () => {
        router.push('/auth/signout');
    };


    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    return (
        <div className={`flex flex-col ${expanded ? 'items-start px-4' : 'items-center'} py-6 w-full h-full gap-6`}>
            {/* Il marchio resta nell'area operativa: il sito pubblico non interrompe il flusso admin. */}
            <div className={`mb-4 flex w-full items-center ${expanded ? 'justify-between gap-3' : 'justify-center'}`}>
                <Link href="/admin" title="Dashboard NTF Admin" className="flex min-w-0 items-center gap-3" onClick={onLinkClick}>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/20 transition-opacity hover:opacity-80">
                        <span className="text-lg font-black text-white">N</span>
                    </div>
                    {expanded && <span className="truncate text-xl font-bold tracking-tight text-foreground">NTF Admin</span>}
                </Link>
                {onToggleExpanded && <Button type="button" variant="ghost" size="icon" onClick={onToggleExpanded} className="h-10 w-10 shrink-0 rounded-xl text-muted-foreground hover:bg-secondary/50 hover:text-foreground" aria-label={expanded ? 'Riduci barra laterale' : 'Espandi barra laterale'} title={expanded ? 'Riduci barra laterale' : 'Espandi barra laterale'}>{expanded ? <PanelLeftClose className="h-5 w-5" /> : <PanelLeftOpen className="h-5 w-5" />}</Button>}
            </div>

            <div className={`flex-1 flex flex-col gap-4 w-full ${!expanded && 'px-2'}`}>
                <TooltipProvider delayDuration={0}>
                    {navItems.map((item) => {
                        const isActive = item.href === '/admin'
                            ? pathname === '/admin'
                            : item.href === '/admin/jobs'
                                ? pathname.startsWith('/admin/jobs') && !pathname.startsWith('/admin/jobs/trash')
                                : pathname === item.href;
                        const content = (
                            <Link href={item.href} className={expanded ? "w-full" : ""} onClick={onLinkClick}>
                                <Button
                                    variant="ghost"
                                    size={expanded ? "lg" : "icon"}
                                    className={`${expanded
                                        ? 'w-full justify-start h-14 px-4 gap-4 text-base font-medium'
                                        : 'w-12 h-12 justify-center'
                                        } rounded-xl transition-all duration-200 ${isActive
                                            ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.15)] border border-blue-500/20'
                                            : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                                        }`}
                                >
                                    <item.icon className={expanded ? "w-6 h-6" : "w-5 h-5"} />
                                    <span className={expanded ? "" : "sr-only"}>{item.label}</span>
                                </Button>
                            </Link>
                        );

                        if (expanded) {
                            return <div key={item.label} className="w-full">{content}</div>;
                        }

                        return (
                            <Tooltip key={item.label}>
                                <TooltipTrigger asChild>
                                    {content}
                                </TooltipTrigger>
                                <TooltipContent side="right" className="bg-card border-border text-foreground font-medium">
                                    {item.label}
                                </TooltipContent>
                            </Tooltip>
                        );
                    })}
                </TooltipProvider>
            </div>

            {/* Theme Toggle & Logout */}
            <div className={`mt-auto flex flex-col gap-2 ${expanded ? 'w-full' : 'px-2'}`}>
                <TooltipProvider>
                    {/* Theme Toggle */}
                    {(() => {
                        const themeBtn = (
                            <Button
                                variant="ghost"
                                size={expanded ? "lg" : "icon"}
                                onClick={toggleTheme}
                                className={`${expanded
                                    ? 'w-full justify-start h-14 px-4 gap-4 text-base font-medium'
                                    : 'w-12 h-12 justify-center'
                                    } rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50`}
                            >
                                {(() => {
                                    const iconSize = expanded ? "w-6 h-6" : "w-5 h-5";
                                    if (!mounted) return <div className={iconSize} />;
                                    if (theme === 'dark') return <Sun className={iconSize} />;
                                    return <Moon className={iconSize} />;
                                })()}
                                <span className={expanded ? "" : "sr-only"}>
                                    {(() => {
                                        if (!mounted) return '';
                                        return theme === 'dark' ? 'Modalità Chiara' : 'Modalità Scura';
                                    })()}
                                </span>
                            </Button>
                        );

                        if (expanded) return <div className="w-full">{themeBtn}</div>;

                        return (
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    {themeBtn}
                                </TooltipTrigger>
                                <TooltipContent side="right" className="bg-card border-border text-foreground font-medium">
                                    {(() => {
                                        if (!mounted) return 'Cambia Tema';
                                        return theme === 'dark' ? 'Modalità Chiara' : 'Modalità Scura';
                                    })()}
                                </TooltipContent>
                            </Tooltip>
                        );
                    })()}

                    {/* Logout */}
                    {(() => {
                        const logoutBtn = (
                            <Button
                                variant="ghost"
                                size={expanded ? "lg" : "icon"}
                                onClick={handleLogout}
                                className={`${expanded
                                    ? 'w-full justify-start h-14 px-4 gap-4 text-base font-medium'
                                    : 'w-12 h-12 justify-center'
                                    } rounded-xl text-muted-foreground hover:text-red-500 hover:bg-red-500/10`}
                            >
                                <LogOut className={expanded ? "w-6 h-6" : "w-5 h-5"} />
                                <span className={expanded ? "" : "sr-only"}>Disconnetti</span>
                            </Button>
                        );

                        if (expanded) return <div className="w-full">{logoutBtn}</div>;

                        return (
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    {logoutBtn}
                                </TooltipTrigger>
                                <TooltipContent side="right" className="bg-card border-border text-red-500">
                                    Disconnetti
                                </TooltipContent>
                            </Tooltip>
                        );
                    })()}
                </TooltipProvider>
            </div>
        </div>
    );
}
