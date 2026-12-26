import {
    LayoutDashboard,
    FileText,
    History,
    UserCircle,
    Bell,
    HelpCircle,
    Settings,
} from "lucide-react";

import AppShell from "./AppShell";

const navigation = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "My Applications", href: "/applications", icon: FileText },
    { label: "My Activities", href: "/activities", icon: History },
    { label: "Notifications", href: "/notifications", icon: Bell },
    { label: "My Profile", href: "/profile", icon: UserCircle },
    { label: "Help & Support", href: "/support", icon: HelpCircle },
    { label: "Settings", href: "/settings", icon: Settings },
];

interface UserLayoutProps {
    children: React.ReactNode;
}

export default function UserLayout({ children }: UserLayoutProps) {
    return (
        <AppShell role="User" appName="LUMS" navigation={navigation}>
            {children}
        </AppShell>
    );
}