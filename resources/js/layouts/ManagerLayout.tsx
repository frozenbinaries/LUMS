
import {
    LayoutDashboard,
    Users,
    BarChart3,
    ClipboardList,
    Settings,
    ShieldCheck,
    FolderKanban,
    Activity,
} from "lucide-react";

import AppShell from "./AppShell";

const navigation = [
    { label: "Dashboard", href: "/manager/dashboard", icon: LayoutDashboard },
    { label: "User Management", href: "/manager/users", icon: Users },
    { label: "Management", href: "/manager/management", icon: FolderKanban },
    { label: "Applications", href: "/manager/applications", icon: ClipboardList },
    { label: "Reports & Analytics", href: "/manager/reports", icon: BarChart3 },
    { label: "Activity Logs", href: "/manager/activity", icon: Activity },
    { label: "Access Control", href: "/manager/access-control", icon: ShieldCheck },
    { label: "Settings", href: "/manager/settings", icon: Settings },
];

interface ManagerLayoutProps {
    children: React.ReactNode;
}

export default function ManagerLayout({ children }: ManagerLayoutProps) {
    return (
        <AppShell
            role="Manager"
            appName="LUMS"
            navigation={navigation}
        >
            {children}
        </AppShell>
    );
}
