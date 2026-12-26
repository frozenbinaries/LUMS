import { Form, Head } from '@inertiajs/react';
import {
    ArrowRight,
    LockKeyhole,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';

import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import PasskeyVerify from '@/components/passkey-verify';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';

import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Log in" />

            <PasskeyVerify />

            {/* Background decorations — solid shapes only, no gradients */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
            >
                {/* Top-right soft circle */}
                <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full border-[2px] border-[#225147]/10 bg-[#225147]/5" />

                {/* Bottom-left dashed ring */}
                <div className="absolute -bottom-24 -left-24 h-[26rem] w-[26rem] rounded-full border-[3px] border-dashed border-[#d7b018]/30 bg-[#d7b018]/5" />

                {/* Rotated square accent */}
                <div className="absolute left-[6%] top-[22%] h-24 w-24 rotate-45 rounded-2xl border-[2px] border-[#81ac91]/25 bg-[#81ac91]/10" />

                {/* Thin ring accent */}
                <div className="absolute bottom-[18%] right-[8%] h-44 w-44 rounded-full border-[8px] border-[#225147]/8" />

                {/* Dot cluster */}
                <div className="absolute left-[30%] top-[10%] h-2 w-2 rounded-full bg-[#d7b018]/30 shadow-[40px_30px_0_#22514720,90px_-20px_0_#81ac9140,130px_60px_0_#d7b01825]" />

                {/* Small plus marks */}
                <div className="absolute right-[18%] top-[38%] h-4 w-4">
                    <div className="absolute left-1/2 top-0 h-4 w-[2px] -translate-x-1/2 bg-[#225147]/15" />
                    <div className="absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 bg-[#225147]/15" />
                </div>
                <div className="absolute bottom-[26%] left-[12%] h-3 w-3">
                    <div className="absolute left-1/2 top-0 h-3 w-[2px] -translate-x-1/2 bg-[#d7b018]/25" />
                    <div className="absolute left-0 top-1/2 h-[2px] w-3 -translate-y-1/2 bg-[#d7b018]/25" />
                </div>
            </div>

            <div className="relative z-10 mx-auto w-full max-w-md">

                {/* Login Card */}
                <div className="relative w-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl shadow-[#225147]/5">

                    {/* Header */}
                    <div className="relative overflow-hidden bg-[#225147] px-6 py-8 text-center sm:px-10">
                        <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full border-[25px] border-white/5" />

                        <div className="absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-[#81ac91]/20 blur-2xl" />

                        {/* Tiny accent dots in header */}
                        <div className="absolute left-6 top-6 h-1.5 w-1.5 rounded-full bg-[#d7b018]/70" />
                        <div className="absolute right-10 top-10 h-1 w-1 rounded-full bg-white/30" />
                        <div className="absolute bottom-8 right-16 h-1.5 w-1.5 rounded-full bg-white/20" />

                        <div className="relative z-10">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d7b018] text-[#225147] shadow-lg shadow-black/10">
                                <LockKeyhole size={27} strokeWidth={2.2} />
                            </div>

                            {/* <h1 className="text-2xl font-bold tracking-tight text-white">
                                Welcome Back!
                            </h1> */}

                            <p className="mt-2 text-sm text-white/75">
                                Sign in to access your account.
                            </p>

                            {/* <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-[#d7b018]">
                                <ShieldCheck size={15} />
                                Secure Account Access
                            </div> */}
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-6 sm:p-8">

                        {status && (
                            <div className="mb-6 flex items-center gap-2 rounded-lg border border-[#81ac91]/40 bg-[#81ac91]/10 px-4 py-3 text-sm font-medium text-[#225147]">
                                <ShieldCheck size={18} />
                                {status}
                            </div>
                        )}

                        <Form
                            {...store.form()}
                            resetOnSuccess={['password']}
                            disableWhileProcessing
                            className="flex flex-col gap-6"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div className="space-y-5">

                                        {/* Email */}
                                        <div className="grid gap-2">
                                            <Label
                                                htmlFor="email"
                                                className="font-semibold text-gray-700"
                                            >
                                                Email Address
                                            </Label>

                                            <Input
                                                id="email"
                                                type="email"
                                                name="email"
                                                required
                                                autoFocus
                                                tabIndex={1}
                                                autoComplete="email"
                                                placeholder="name@example.com"
                                                className="h-12 rounded-lg border-gray-200 bg-gray-50/50 transition focus-visible:border-[#81ac91] focus-visible:ring-[#81ac91]/30"
                                            />

                                            <InputError message={errors.email} />
                                        </div>

                                        {/* Password */}
                                        <div className="grid gap-2">
                                            <div className="flex items-center justify-between">
                                                <Label
                                                    htmlFor="password"
                                                    className="font-semibold text-gray-700"
                                                >
                                                    Password
                                                </Label>

                                                {canResetPassword && (
                                                    <TextLink
                                                        href={request()}
                                                        className="text-xs font-semibold text-[#225147] transition hover:text-[#81ac91]"
                                                        tabIndex={5}
                                                    >
                                                        Forgot password?
                                                    </TextLink>
                                                )}
                                            </div>

                                            <PasswordInput
                                                id="password"
                                                name="password"
                                                required
                                                tabIndex={2}
                                                autoComplete="current-password"
                                                placeholder="Enter your password"
                                            />

                                            <InputError message={errors.password} />
                                        </div>

                                        {/* Remember Me */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <Checkbox
                                                    id="remember"
                                                    name="remember"
                                                    tabIndex={3}
                                                />

                                                <Label
                                                    htmlFor="remember"
                                                    className="cursor-pointer text-sm font-normal text-gray-600"
                                                >
                                                    Remember me
                                                </Label>
                                            </div>

                                            <div className="flex items-center gap-1.5 text-xs text-gray-400">
                                                <ShieldCheck size={14} />
                                                Protected login
                                            </div>
                                        </div>

                                        {/* Submit Button */}
                                        <Button
                                            type="submit"
                                            className="mt-2 h-12 w-full rounded-lg bg-[#225147] font-semibold text-white shadow-md shadow-[#225147]/15 transition hover:bg-[#1a4038]"
                                            tabIndex={4}
                                            disabled={processing}
                                            data-test="login-button"
                                        >
                                            {processing ? (
                                                <>
                                                    <Spinner />
                                                    Signing in...
                                                </>
                                            ) : (
                                                <>
                                                    Sign In
                                                    <ArrowRight
                                                        size={18}
                                                        className="ml-2"
                                                    />
                                                </>
                                            )}
                                        </Button>
                                    </div>

                                    {/* Registration Link */}
                                    <div className="border-t border-gray-100 pt-5 text-center">
                                        <p className="text-sm text-gray-500">
                                            Don't have an account?{' '}
                                            <TextLink
                                                href={register()}
                                                tabIndex={6}
                                                className="font-bold text-[#225147] hover:text-[#81ac91]"
                                            >
                                                Create an account
                                            </TextLink>
                                        </p>
                                    </div>
                                </>
                            )}
                        </Form>
                    </div>

                    {/* Bottom Accent */}
                    <div className="h-1.5 w-full bg-[#ececec]" />
                </div>

                {/* Security Note */}
                {/* <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
                    <Sparkles size={13} className="text-[#d7b018]" />
                    Your security and privacy matter to us.
                </div> */}
            </div>
        </>
    );
}

Login.layout = {
    title: 'Log in to your account',
    description: 'Enter your credentials below to securely access your account.',
};