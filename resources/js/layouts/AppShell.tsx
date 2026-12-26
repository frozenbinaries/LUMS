
import { useState, type ReactNode } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import type { LucideIcon } from "lucide-react";
import {
    Menu,
    X,
    Bell,
    ChevronDown,
    LogOut,
    UserCircle,
} from "lucide-react";

interface NavigationItem {
    label: string;
    href: string;
    icon: LucideIcon;
    badge?: string;
}

interface AuthUser {
    id: number;
    name: string;
    email: string;
}

interface SharedProps {
    auth: {
        user: AuthUser | null;
    };
}

interface AppShellProps {
    children: ReactNode;
    navigation: NavigationItem[];
    role?: string;
    appName?: string;
}

export default function AppShell({
    children,
    navigation,
    role = "User",
    appName = "LUMS",
}: AppShellProps) {
    const { auth } = usePage<SharedProps>().props;
    const user = auth?.user;

    const [mobileOpen, setMobileOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);

    const currentPath = usePage().url.split("?")[0];

    const isActive = (href: string): boolean =>
        currentPath === href ||
        (href !== "/" && currentPath.startsWith(`${href}/`));

    const initials = user?.name
        ? user.name
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")
              .toUpperCase()
        : "U";

    return (
        <div className="min-h-screen bg-[#f5f7f5] text-slate-800">

            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-[#225147] text-white transition-transform duration-300 lg:translate-x-0 ${
                    mobileOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d7b018] text-lg font-bold text-[#225147]">
                            {appName.charAt(0)}
                        </div>

                        <div>
                            <h1 className="text-lg font-bold">
                                {appName}
                            </h1>
                            <p className="text-xs text-white/60">
                                {role} Portal
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setMobileOpen(false)}
                        className="lg:hidden"
                        aria-label="Close menu"
                    >
                        <X size={22} />
                    </button>
                </div>

                <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
                    <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                        Main Menu
                    </p>

                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.label}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                                    active
                                        ? "bg-[#81ac91] text-[#173e35] shadow-lg"
                                        : "text-white/70 hover:bg-white/10 hover:text-white"
                                }`}
                            >
                                <Icon size={19} />
                                <span>{item.label}</span>

                                {item.badge && (
                                    <span className="ml-auto rounded-full bg-[#d7b018] px-2 py-0.5 text-xs font-bold text-[#225147]">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                <div className="border-t border-white/10 p-4">
                    <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#81ac91] font-bold text-[#225147]">
                            {initials}
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">
                                {user?.first_name + " " + user?.last_name || "Guest User"}
                            </p>
                            <p className="text-xs text-white/50">
                                {role}
                            </p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main content */}
            <div className="min-h-screen lg:pl-72">
                <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setMobileOpen(true)}
                            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                            aria-label="Open menu"
                        >
                            <Menu size={23} />
                        </button>

                        <div>
                            <p className="text-sm text-slate-400">
                                {appName}
                            </p>
                            <h2 className="text-sm font-bold text-[#225147]">
                                {role} Workspace
                            </h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-5">
                        <button
                            className="relative rounded-xl p-2.5 text-slate-500 hover:bg-[#81ac91]/15 hover:text-[#225147]"
                            aria-label="Notifications"
                        >
                            <Bell size={21} />
                            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#d7b018] ring-2 ring-white" />
                        </button>

                        <div className="relative">
                            <button
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-50"
                            >
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#81ac91]/30 text-sm font-bold text-[#225147]">
                                    {initials}
                                </div>

                                <div className="hidden text-left sm:block">
                                    <p className="text-sm font-semibold">
                                        {user?.first_name + " " + user?.last_name || "Guest User"}
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        {role}
                                    </p>
                                </div>

                                <ChevronDown size={16} />
                            </button>

                            {profileOpen && (
                                <div className="absolute right-0 mt-3 w-52 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-xl">
                                    <Link
                                        href="/profile"
                                        className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-slate-50"
                                    >
                                        <UserCircle size={17} />
                                        My Profile
                                    </Link>

                                    <button
                                        onClick={() => router.post("/logout")}
                                        className="flex w-full items-center gap-3 border-t border-slate-100 px-4 py-3 text-sm text-red-600 hover:bg-red-50"
                                    >
                                        <LogOut size={17} />
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                <main className="p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
