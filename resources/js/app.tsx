
import { createInertiaApp } from '@inertiajs/react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';

import { initializeTheme } from '@/hooks/use-appearance';

import AppLayout from '@/layouts/app-layout';
import AuthLayout from '@/layouts/auth-layout';
import SettingsLayout from '@/layouts/settings/layout';

import ManagerLayout from './layouts/ManagerLayout';
import UserLayout from './layouts/UserLayout';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),

    layout: (name) => {
        switch (true) {
            // Public welcome page
            // case name === 'welcome':
            //     return null;

            // // Authentication pages
            // case name.startsWith('auth/'):
            //     return AuthLayout;

            // // Settings pages
            // case name.startsWith('settings/'):
            //     return [AppLayout, SettingsLayout];

            // Manager pages
            case name.startsWith('Manager/'):
                return null;

            // User pages
            case name.startsWith('User/'):
                return null;

            // Default application layout
            default:
                return null;
        }
    },

    strictMode: true,

    withApp(app) {
        return (
            <TooltipProvider delayDuration={0}>
                {app}

                <Toaster
                    position="top-right"
                    richColors
                    closeButton
                    toastOptions={{
                        classNames: {
                            toast: 'border-[#81ac91]/30',
                            title: 'text-[#225147] font-semibold',
                            description: 'text-gray-600',
                            success: 'border-[#81ac91] bg-[#81ac91]/10 text-[#225147]',
                            error: 'border-red-200 bg-red-50 text-red-700',
                            warning: 'border-[#d7b018]/40 bg-[#d7b018]/10 text-[#225147]',
                            info: 'border-[#81ac91]/30 bg-[#81ac91]/10 text-[#225147]',
                        },
                    }}
                />
            </TooltipProvider>
        );
    },

    progress: {
        color: '#225147',
        showSpinner: true,
    },
});

// Initialize application theme
initializeTheme();
