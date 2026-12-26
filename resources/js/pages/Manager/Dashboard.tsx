import { Head } from '@inertiajs/react';
import {
    Activity,
    ArrowRight,
    ArrowUpRight,
    Bell,
    CheckCircle2,
    ChevronDown,
    Clock3,
    FileText,
    MoreHorizontal,
    Plus,
    ShieldCheck,
    TrendingDown,
    TrendingUp,
    UserCheck,
    UserPlus,
    Users,
} from 'lucide-react';

import ManagerLayout from '@/layouts/ManagerLayout';

const stats = [
    {
        title: 'Total Users',
        value: '1,248',
        delta: '+12.5%',
        trend: 'up' as const,
        description: 'Than last month',
        accent: 'yellow' as const,
    },
    {
        title: 'Active Users',
        value: '1,082',
        delta: '+8.2%',
        trend: 'up' as const,
        description: 'Than last month',
        accent: 'white' as const,
    },
    {
        title: 'Pending Approvals',
        value: '24',
        delta: 'Needs attention',
        trend: 'neutral' as const,
        description: 'Awaiting review',
        accent: 'white' as const,
    },
    {
        title: 'System Activities',
        value: '356',
        delta: '+15.3%',
        trend: 'up' as const,
        description: 'Than last month',
        accent: 'white' as const,
    },
];

const weeklyActivity = [
    { day: 'Mon', value: 45 },
    { day: 'Tue', value: 65 },
    { day: 'Wed', value: 55 },
    { day: 'Thu', value: 85 },
    { day: 'Fri', value: 70 },
    { day: 'Sat', value: 40 },
    { day: 'Sun', value: 60 },
];

const recentUsers = [
    { name: 'John Banda', email: 'john.banda@example.com', date: '22 Dec 2026', status: 'Active', initials: 'JB' },
    { name: 'Mary Phiri', email: 'mary.phiri@example.com', date: '21 Dec 2026', status: 'Active', initials: 'MP' },
    { name: 'Peter Mbewe', email: 'peter.mbewe@example.com', date: '20 Dec 2026', status: 'Pending', initials: 'PM' },
    { name: 'Grace Chirwa', email: 'grace.chirwa@example.com', date: '19 Dec 2026', status: 'Active', initials: 'GC' },
];

const pendingTasks = [
    { title: 'Review new registrations', description: '12 new accounts require verification.', count: 12, icon: UserPlus },
    { title: 'Review pending requests', description: '8 requests are awaiting approval.', count: 8, icon: FileText },
    { title: 'System notifications', description: '4 notifications need your attention.', count: 4, icon: Bell },
];

const systemMetrics = [
    { label: 'Jan', value: 42 },
    { label: 'Mar', value: 68 },
    { label: 'May', value: 78 },
    { label: 'Jul', value: 92 },
    { label: 'Sep', value: 80 },
    { label: 'Nov', value: 56 },
];

export default function Dashboard() {
    const maxActivity = Math.max(...weeklyActivity.map((item) => item.value));

    return (
        <>
            <Head title="Manager Dashboard" />

            <div className="space-y-6">
                {/* Stats Row — matches reference */}
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat, idx) => {
                        const isYellow = stat.accent === 'yellow';
                        const TrendIcon =
                            stat.trend === 'up'
                                ? TrendingUp
                                : stat.trend === 'down'
                                  ? TrendingDown
                                  : null;

                        return (
                            <div
                                key={stat.title}
                                className={`relative overflow-hidden rounded-3xl p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                                    isYellow
                                        ? 'bg-[#e8e62f] text-[#173e35]'
                                        : 'bg-white text-[#173e35]'
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div
                                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                                            isYellow
                                                ? 'bg-[#173e35] text-[#e8e62f]'
                                                : 'bg-[#173e35] text-white'
                                        }`}
                                    >
                                        {idx === 0 ? (
                                            <Users size={18} />
                                        ) : idx === 1 ? (
                                            <UserCheck size={18} />
                                        ) : idx === 2 ? (
                                            <Clock3 size={18} />
                                        ) : (
                                            <Activity size={18} />
                                        )}
                                    </div>
                                    <button
                                        className={`rounded-full p-1.5 ${
                                            isYellow
                                                ? 'hover:bg-black/10'
                                                : 'hover:bg-slate-100'
                                        }`}
                                        aria-label="More"
                                    >
                                        <MoreHorizontal size={18} />
                                    </button>
                                </div>

                                <p
                                    className={`mt-5 text-xs font-semibold ${
                                        isYellow
                                            ? 'text-[#173e35]/70'
                                            : 'text-slate-500'
                                    }`}
                                >
                                    {stat.title}
                                </p>

                                <h3 className="mt-1 text-3xl font-bold tracking-tight">
                                    {stat.value}
                                </h3>

                                <div className="mt-3 flex items-center gap-1.5 text-xs">
                                    {TrendIcon && (
                                        <TrendIcon
                                            size={14}
                                            className={
                                                stat.trend === 'up'
                                                    ? isYellow
                                                        ? 'text-[#173e35]'
                                                        : 'text-emerald-600'
                                                    : 'text-red-500'
                                            }
                                        />
                                    )}
                                    <span
                                        className={`font-semibold ${
                                            stat.trend === 'up'
                                                ? isYellow
                                                    ? 'text-[#173e35]'
                                                    : 'text-emerald-600'
                                                : stat.trend === 'down'
                                                  ? 'text-red-500'
                                                  : isYellow
                                                    ? 'text-[#173e35]/80'
                                                    : 'text-amber-600'
                                        }`}
                                    >
                                        {stat.delta}
                                    </span>
                                    <span
                                        className={
                                            isYellow
                                                ? 'text-[#173e35]/60'
                                                : 'text-slate-400'
                                        }
                                    >
                                        {stat.description}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </section>

                {/* Middle — chart + gauge/metrics */}
                <div className="grid gap-4 lg:grid-cols-3">
                    {/* Bar chart card */}
                    <section className="rounded-3xl bg-white p-5 shadow-sm lg:col-span-2">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-base font-bold text-[#173e35]">
                                    Weekly System Activity
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Platform activity over the last seven days
                                </p>
                            </div>
                            <button className="flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50">
                                This week
                                <ChevronDown size={14} />
                            </button>
                        </div>

                        <div className="mt-6 flex gap-3">
                            <div className="flex flex-col justify-between pb-7 text-[10px] text-slate-400">
                                <span>100</span>
                                <span>80</span>
                                <span>60</span>
                                <span>40</span>
                                <span>20</span>
                                <span>0</span>
                            </div>

                            <div className="flex flex-1 items-end justify-between gap-2 sm:gap-4">
                                {weeklyActivity.map((m, i) => {
                                    const isHighlight = i === 3;
                                    const pct = Math.round(
                                        (m.value / maxActivity) * 100
                                    );
                                    return (
                                        <div
                                            key={m.day}
                                            className="flex flex-1 flex-col items-center gap-2"
                                        >
                                            {isHighlight && (
                                                <span className="rounded-full bg-[#225147] px-2.5 py-0.5 text-[10px] font-bold text-white">
                                                    {m.value}
                                                </span>
                                            )}
                                            <div className="relative flex h-40 w-full items-end">
                                                <div
                                                    className={`w-full rounded-2xl ${
                                                        isHighlight
                                                            ? 'bg-[#225147]'
                                                            : 'bg-[#81ac91]'
                                                    }`}
                                                    style={{ height: `${pct}%` }}
                                                />
                                            </div>
                                            <span className="text-[11px] font-medium text-slate-500">
                                                {m.day}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Pending Tasks */}
                    <section className="rounded-3xl bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-base font-bold text-[#173e35]">
                                    Pending Tasks
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Items requiring attention
                                </p>
                            </div>
                            <button
                                className="rounded-full border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                                aria-label="Add"
                            >
                                <Plus size={15} />
                            </button>
                        </div>

                        <div className="mt-5 space-y-2.5">
                            {pendingTasks.map((task) => {
                                const Icon = task.icon;
                                return (
                                    <div
                                        key={task.title}
                                        className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3 transition hover:border-[#81ac91] hover:bg-[#81ac91]/10"
                                    >
                                        <div className="rounded-xl bg-[#81ac91]/20 p-2 text-[#225147]">
                                            <Icon size={18} />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-slate-800">
                                                {task.title}
                                            </p>
                                            <p className="text-[11px] text-slate-400">
                                                {task.description}
                                            </p>
                                        </div>
                                        <span className="rounded-full bg-[#d7b018]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#967600]">
                                            {task.count}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#225147] py-3 text-sm font-semibold text-white transition hover:bg-[#1a4038]">
                            View All Tasks
                            <ArrowRight size={16} />
                        </button>
                    </section>
                </div>

                {/* Bottom row — recent registrations + gauge/metrics */}
                <div className="grid gap-4 lg:grid-cols-3">
                    {/* Recent Users */}
                    <section className="rounded-3xl bg-white p-5 shadow-sm lg:col-span-2">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h2 className="text-base font-bold text-[#173e35]">
                                    Recent User Registrations
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Recently registered accounts
                                </p>
                            </div>
                            <button className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#225147] transition hover:text-[#81ac91]">
                                View all users
                                <ArrowUpRight size={16} />
                            </button>
                        </div>

                        <div className="hidden grid-cols-12 gap-3 border-b border-slate-100 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 sm:grid">
                            <span className="col-span-5">User</span>
                            <span className="col-span-4">Email Address</span>
                            <span className="col-span-2">Date</span>
                            <span className="col-span-1 text-right">Status</span>
                        </div>

                        <div className="mt-2 divide-y divide-slate-100">
                            {recentUsers.map((user) => (
                                <div
                                    key={user.email}
                                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:items-center sm:gap-3"
                                >
                                    <div className="flex items-center gap-3 sm:col-span-5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#81ac91]/25 text-xs font-bold text-[#225147]">
                                            {user.initials}
                                        </div>
                                        <span className="truncate text-sm font-semibold text-slate-800">
                                            {user.name}
                                        </span>
                                    </div>

                                    <div className="pl-12 text-xs text-slate-500 sm:col-span-4 sm:pl-0">
                                        {user.email}
                                    </div>

                                    <div className="pl-12 text-xs text-slate-500 sm:col-span-2 sm:pl-0">
                                        {user.date}
                                    </div>

                                    <div className="pl-12 sm:col-span-1 sm:pl-0 sm:text-right">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                                user.status === 'Active'
                                                    ? 'bg-[#81ac91]/25 text-[#225147]'
                                                    : 'bg-[#d7b018]/20 text-[#967600]'
                                            }`}
                                        >
                                            {user.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* System Health / Gauge */}
                    <section className="rounded-3xl bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-base font-bold text-[#173e35]">
                                    System Health
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Overall platform status
                                </p>
                            </div>
                            <button
                                className="rounded-full p-1.5 hover:bg-slate-100"
                                aria-label="More"
                            >
                                <MoreHorizontal size={18} />
                            </button>
                        </div>

                        {/* Status pill */}
                        <div className="mt-4 flex items-center gap-2 rounded-full bg-[#81ac91]/20 px-3 py-2 text-xs font-medium text-[#225147]">
                            <ShieldCheck size={14} className="text-[#225147]" />
                            All systems operational
                        </div>

                        {/* Solid segmented gauge */}
                        <div className="mt-6 flex justify-center">
                            <div className="relative h-28 w-52 overflow-hidden">
                                <div className="absolute inset-0 flex items-end justify-center">
                                    {Array.from({ length: 18 }).map((_, i) => {
                                        const angle = 180 - (i * 180) / 17;
                                        const rad = (angle * Math.PI) / 180;
                                        const r = 78;
                                        const x = Math.cos(rad) * r;
                                        const y = Math.sin(rad) * r;
                                        const isActive = i < 14;
                                        return (
                                            <span
                                                key={i}
                                                className={`absolute h-5 w-2.5 origin-bottom rounded-sm ${
                                                    isActive
                                                        ? 'bg-[#173e35]'
                                                        : 'bg-[#d9e6dd]'
                                                }`}
                                                style={{
                                                    transform: `translate(${x}px, ${-y}px) rotate(${90 - angle}deg)`,
                                                    bottom: '0px',
                                                }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="text-center">
                            <p className="text-3xl font-bold text-[#173e35]">
                                94%
                            </p>
                            <p className="text-xs text-slate-400">
                                System uptime this month
                            </p>
                        </div>

                        <div className="mt-4 flex items-center justify-center gap-4 text-xs">
                            <span className="flex items-center gap-1.5 text-slate-600">
                                <span className="h-2 w-2 rounded-full bg-[#173e35]" />
                                Healthy
                            </span>
                            <span className="flex items-center gap-1.5 text-slate-600">
                                <span className="h-2 w-2 rounded-full bg-[#d9e6dd]" />
                                Idle
                            </span>
                        </div>
                    </section>
                </div>

                {/* Footer status bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#81ac91]/20 bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-[#81ac91]/20 p-2 text-[#225147]">
                            <ShieldCheck size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-[#173e35]">
                                System Status: Operational
                            </p>
                            <p className="text-xs text-slate-400">
                                All platform services are running normally
                            </p>
                        </div>
                    </div>

                    <span className="flex items-center gap-2 rounded-full bg-[#81ac91]/20 px-3 py-1.5 text-xs font-semibold text-[#225147]">
                        <span className="h-2 w-2 rounded-full bg-[#81ac91]" />
                        All systems operational
                    </span>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = (page: React.ReactNode) => (
    <ManagerLayout>{page}</ManagerLayout>
);