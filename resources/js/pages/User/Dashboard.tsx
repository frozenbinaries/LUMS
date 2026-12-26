import { Head } from "@inertiajs/react";
import {
    ArrowUpRight,
    BookOpen,
    CalendarDays,
    CheckCircle2,
    Clock3,
    FileText,
    MoreHorizontal,
    TrendingUp,
    TrendingDown,
    Plus,
    ChevronDown,
    Star,
} from "lucide-react";

import UserLayout from "@/layouts/UserLayout";

const stats = [
    {
        title: "My Applications",
        value: "08",
        delta: "+8.5%",
        trend: "up" as const,
        description: "Than last week",
        accent: "yellow" as const,
    },
    {
        title: "Pending Requests",
        value: "03",
        delta: "+3.2%",
        trend: "up" as const,
        description: "Than last week",
        accent: "white" as const,
    },
    {
        title: "Completed Tasks",
        value: "12",
        delta: "-1.5%",
        trend: "down" as const,
        description: "Than last week",
        accent: "white" as const,
    },
];

const activities = [
    {
        title: "Application submitted",
        description: "Your application was successfully submitted.",
        date: "Today, 09:30 AM",
        status: "Completed",
    },
    {
        title: "Profile information updated",
        description: "You updated your personal information.",
        date: "Yesterday, 02:15 PM",
        status: "Completed",
    },
    {
        title: "Request under review",
        description: "Your request is currently being reviewed.",
        date: "20 Dec 2026",
        status: "Pending",
    },
];

/* Solid-color bar heights (percent) — no gradients */
const monthly = [
    { label: "Jan", value: 42 },
    { label: "Mar", value: 68 },
    { label: "May", value: 78 },
    { label: "Jul", value: 92 },
    { label: "Sep", value: 80 },
    { label: "Nov", value: 56 },
];

export default function Dashboard() {
    return (
        <>
            <Head title="User Dashboard" />

            <div className="space-y-6">
                {/* Top row — stat cards like reference */}
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {stats.map((stat, idx) => {
                        const isYellow = stat.accent === "yellow";
                        const TrendIcon =
                            stat.trend === "up" ? TrendingUp : TrendingDown;

                        return (
                            <div
                                key={stat.title}
                                className={`relative overflow-hidden rounded-3xl p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                                    isYellow
                                        ? "bg-[#e8e62f] text-[#173e35]"
                                        : "bg-white text-[#173e35]"
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div
                                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                                            isYellow
                                                ? "bg-[#173e35] text-[#e8e62f]"
                                                : "bg-[#173e35] text-white"
                                        }`}
                                    >
                                        {idx === 0 ? (
                                            <FileText size={18} />
                                        ) : idx === 1 ? (
                                            <Clock3 size={18} />
                                        ) : (
                                            <CheckCircle2 size={18} />
                                        )}
                                    </div>
                                    <button
                                        className={`rounded-full p-1.5 ${
                                            isYellow
                                                ? "hover:bg-black/10"
                                                : "hover:bg-slate-100"
                                        }`}
                                        aria-label="More"
                                    >
                                        <MoreHorizontal size={18} />
                                    </button>
                                </div>

                                <p
                                    className={`mt-5 text-xs font-semibold ${
                                        isYellow
                                            ? "text-[#173e35]/70"
                                            : "text-slate-500"
                                    }`}
                                >
                                    {stat.title}
                                </p>

                                <h3 className="mt-1 text-3xl font-bold tracking-tight">
                                    {stat.value}
                                </h3>

                                <div className="mt-3 flex items-center gap-1.5 text-xs">
                                    <TrendIcon
                                        size={14}
                                        className={
                                            stat.trend === "up"
                                                ? isYellow
                                                    ? "text-[#173e35]"
                                                    : "text-emerald-600"
                                                : "text-red-500"
                                        }
                                    />
                                    <span
                                        className={`font-semibold ${
                                            stat.trend === "up"
                                                ? isYellow
                                                    ? "text-[#173e35]"
                                                    : "text-emerald-600"
                                                : "text-red-500"
                                        }`}
                                    >
                                        {stat.delta}
                                    </span>
                                    <span
                                        className={
                                            isYellow
                                                ? "text-[#173e35]/60"
                                                : "text-slate-400"
                                        }
                                    >
                                        {stat.description}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </section>

                {/* Middle row — chart + satisfaction-like card */}
                <div className="grid gap-4 lg:grid-cols-3">
                    {/* Bar chart card */}
                    <section className="rounded-3xl bg-white p-5 shadow-sm lg:col-span-2">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-base font-bold text-[#173e35]">
                                    Activity statistics
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Overview of your monthly activity
                                </p>
                            </div>
                            <button className="flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50">
                                This month
                                <ChevronDown size={14} />
                            </button>
                        </div>

                        {/* Y axis + bars */}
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
                                {monthly.map((m, i) => {
                                    const isHighlight = i === 3;
                                    return (
                                        <div
                                            key={m.label}
                                            className="flex flex-1 flex-col items-center gap-2"
                                        >
                                            {isHighlight && (
                                                <span className="rounded-full bg-[#225147] px-2.5 py-0.5 text-[10px] font-bold text-white">
                                                    {m.value}%
                                                </span>
                                            )}
                                            <div className="relative flex h-40 w-full items-end">
                                                <div
                                                    className={`w-full rounded-2xl ${
                                                        isHighlight
                                                            ? "bg-[#225147]"
                                                            : "bg-[#81ac91]"
                                                    }`}
                                                    style={{
                                                        height: `${m.value}%`,
                                                    }}
                                                />
                                            </div>
                                            <span className="text-[11px] font-medium text-slate-500">
                                                {m.label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* Gauge card — solid segmented arc, no gradient */}
                    <section className="rounded-3xl bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-base font-bold text-[#173e35]">
                                    Profile strength
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Keep improving your profile
                                </p>
                            </div>
                            <button
                                className="rounded-full p-1.5 hover:bg-slate-100"
                                aria-label="More"
                            >
                                <MoreHorizontal size={18} />
                            </button>
                        </div>

                        <div className="mt-4 flex items-center gap-2 rounded-full bg-[#81ac91]/20 px-3 py-2 text-xs font-medium text-[#225147]">
                            <Star size={14} className="text-[#d7b018]" />
                            Top performance this month
                        </div>

                        {/* Segmented arc made with solid blocks (no gradient) */}
                        <div className="mt-6 flex justify-center">
                            <div className="relative h-28 w-52 overflow-hidden">
                                <div className="absolute inset-0 flex items-end justify-center">
                                    {Array.from({ length: 18 }).map((_, i) => {
                                        // angles from 180° down to 0° (semi circle)
                                        const angle = 180 - (i * 180) / 17;
                                        const rad = (angle * Math.PI) / 180;
                                        const r = 78;
                                        const x = Math.cos(rad) * r;
                                        const y = Math.sin(rad) * r;
                                        const isActive = i < 12; // ~550/800
                                        return (
                                            <span
                                                key={i}
                                                className={`absolute h-5 w-2.5 origin-bottom rounded-sm ${
                                                    isActive
                                                        ? "bg-[#173e35]"
                                                        : "bg-[#d9e6dd]"
                                                }`}
                                                style={{
                                                    transform: `translate(${x}px, ${-y}px) rotate(${90 - angle}deg)`,
                                                    bottom: "0px",
                                                }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        <div className="text-center">
                            <p className="text-3xl font-bold text-[#173e35]">
                                550
                            </p>
                            <p className="text-xs text-slate-400">
                                Points this month
                            </p>
                        </div>

                        <div className="mt-4 flex items-center justify-center gap-4 text-xs">
                            <span className="flex items-center gap-1.5 text-slate-600">
                                <span className="h-2 w-2 rounded-full bg-[#173e35]" />
                                High
                            </span>
                            <span className="flex items-center gap-1.5 text-slate-600">
                                <span className="h-2 w-2 rounded-full bg-[#d9e6dd]" />
                                Low
                            </span>
                        </div>
                    </section>
                </div>

                {/* Bottom row — recent activity table-like card + quick actions */}
                <div className="grid gap-4 lg:grid-cols-3">
                    <section className="rounded-3xl bg-white p-5 shadow-sm lg:col-span-2">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h2 className="text-base font-bold text-[#173e35]">
                                    Recent Activity
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Your latest account activities
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50">
                                    This month
                                    <ChevronDown size={14} />
                                </button>
                                <button
                                    className="rounded-full border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50"
                                    aria-label="More"
                                >
                                    <ArrowUpRight size={15} />
                                </button>
                            </div>
                        </div>

                        {/* Table header */}
                        <div className="hidden grid-cols-12 gap-3 border-b border-slate-100 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 sm:grid">
                            <span className="col-span-5">Activity</span>
                            <span className="col-span-4">Date</span>
                            <span className="col-span-3 text-right">Status</span>
                        </div>

                        <div className="mt-2 divide-y divide-slate-100">
                            {activities.map((activity, index) => (
                                <div
                                    key={activity.title}
                                    className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:items-center sm:gap-3"
                                >
                                    <div className="flex items-center gap-3 sm:col-span-5">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#81ac91]/20 text-[#225147]">
                                            {index === 0 ? (
                                                <FileText size={16} />
                                            ) : index === 1 ? (
                                                <CheckCircle2 size={16} />
                                            ) : (
                                                <Clock3 size={16} />
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-slate-800">
                                                {activity.title}
                                            </p>
                                            <p className="truncate text-xs text-slate-400">
                                                {activity.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pl-12 text-xs text-slate-500 sm:col-span-4 sm:pl-0">
                                        {activity.date}
                                    </div>

                                    <div className="pl-12 sm:col-span-3 sm:pl-0 sm:text-right">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                                activity.status === "Completed"
                                                    ? "bg-[#81ac91]/25 text-[#225147]"
                                                    : "bg-[#d7b018]/20 text-[#967600]"
                                            }`}
                                        >
                                            {activity.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Quick actions card */}
                    <section className="rounded-3xl bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-base font-bold text-[#173e35]">
                                    Quick Actions
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Frequently used features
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
                            {[
                                {
                                    icon: FileText,
                                    title: "My Applications",
                                    sub: "View your submissions",
                                },
                                {
                                    icon: BookOpen,
                                    title: "Resources",
                                    sub: "Browse available resources",
                                },
                                {
                                    icon: CalendarDays,
                                    title: "My Schedule",
                                    sub: "Check upcoming events",
                                },
                            ].map(({ icon: Icon, title, sub }) => (
                                <button
                                    key={title}
                                    className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 p-3 text-left transition hover:border-[#81ac91] hover:bg-[#81ac91]/10"
                                >
                                    <div className="rounded-xl bg-[#81ac91]/20 p-2 text-[#225147]">
                                        <Icon size={18} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-slate-800">
                                            {title}
                                        </p>
                                        <p className="text-[11px] text-slate-400">
                                            {sub}
                                        </p>
                                    </div>
                                    <ArrowUpRight
                                        size={16}
                                        className="text-slate-400"
                                    />
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = (page: React.ReactNode) => (
    <UserLayout>{page}</UserLayout>
);