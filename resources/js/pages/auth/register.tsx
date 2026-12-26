import { Form, Head } from '@inertiajs/react';
import { UserRound, ShieldCheck, Sparkles } from 'lucide-react';

import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';

import { login } from '@/routes';
import { store } from '@/routes/register';

type Props = {
    passwordRules: string;
};

const selectClass =
    'h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition-all focus:border-[#81ac91] focus:ring-2 focus:ring-[#81ac91]/20';

const inputClass =
    'h-11 rounded-lg border-slate-200 bg-white focus-visible:border-[#81ac91] focus-visible:ring-[#81ac91]/20';

export default function Register({ passwordRules }: Props) {
    return (
        <>
            <Head title="Create Account" />

            {/* Background decorations — solid shapes only, no gradients */}
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
            >
                {/* Top-left soft circle */}
                <div className="absolute -left-20 -top-24 h-80 w-80 rounded-full border-[2px] border-[#225147]/10 bg-[#225147]/5" />

                {/* Bottom-right dashed ring */}
                <div className="absolute -bottom-28 -right-28 h-[28rem] w-[28rem] rounded-full border-[3px] border-dashed border-[#d7b018]/30 bg-[#d7b018]/5" />

                {/* Rotated square accent (right side) */}
                <div className="absolute right-[8%] top-[18%] h-24 w-24 rotate-45 rounded-2xl border-[2px] border-[#81ac91]/25 bg-[#81ac91]/10" />

                {/* Thin ring accent (left side) */}
                <div className="absolute bottom-[22%] left-[6%] h-44 w-44 rounded-full border-[8px] border-[#225147]/8" />

                {/* Dot cluster */}
                <div className="absolute left-[34%] top-[8%] h-2 w-2 rounded-full bg-[#d7b018]/30 shadow-[44px_28px_0_#22514720,96px_-16px_0_#81ac9140,132px_58px_0_#d7b01825]" />

                {/* Small plus marks */}
                <div className="absolute right-[22%] top-[42%] h-4 w-4">
                    <div className="absolute left-1/2 top-0 h-4 w-[2px] -translate-x-1/2 bg-[#225147]/15" />
                    <div className="absolute left-0 top-1/2 h-[2px] w-4 -translate-y-1/2 bg-[#225147]/15" />
                </div>
                <div className="absolute bottom-[30%] left-[14%] h-3 w-3">
                    <div className="absolute left-1/2 top-0 h-3 w-[2px] -translate-x-1/2 bg-[#d7b018]/25" />
                    <div className="absolute left-0 top-1/2 h-[2px] w-3 -translate-y-1/2 bg-[#d7b018]/25" />
                </div>

                {/* Solid accent bar top-right corner (no gradient) */}
                <div className="absolute right-0 top-0 h-1.5 w-40 bg-[#d7b018]/60" />
                <div className="absolute left-0 top-0 h-1.5 w-24 bg-[#225147]/40" />
            </div>

            <div className="relative z-10 min-h-screen bg-[#f5f8f5] px-4 py-10 sm:px-6">
                <div className="mx-auto w-full max-w-2xl">

                    {/* Brand Header */}


                    {/* Registration Card */}
                    <div className="overflow-hidden rounded-2xl border border-[#81ac91]/20 bg-white shadow-xl shadow-[#225147]/5">

                        {/* Solid segmented accent bar (no gradient) */}
                        <div className="flex h-1.5 w-full">
                            <div className="h-full flex-1 bg-[#225147]" />
                            <div className="h-full flex-1 bg-[#81ac91]" />
                            <div className="h-full flex-1 bg-[#d7b018]" />
                        </div>

                        <div className="p-6 sm:p-9">

                            <div className="mb-7">
                                <h2 className="text-lg font-bold text-[#225147]">
                                    Personal Information
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Please provide accurate information.
                                </p>
                            </div>

                            <Form
                                {...store.form()}
                                resetOnSuccess={[
                                    'password',
                                    'password_confirmation',
                                ]}
                                disableWhileProcessing
                                onSuccess={() => {
                                    console.info(
                                        'Registration successful. Redirecting...'
                                    );
                                }}
                                onError={(errors) => {
                                    console.error(
                                        'Registration validation errors:',
                                        errors
                                    );
                                }}
                                className="flex flex-col gap-6"
                            >
                                {({ processing, errors }) => (
                                    <>
                                        {/* Error Summary */}
                                        {Object.keys(errors).length > 0 && (
                                            <div
                                                className="rounded-xl border border-red-200 bg-red-50 p-4"
                                                role="alert"
                                            >
                                                <p className="text-sm font-semibold text-red-700">
                                                    Please correct the following:
                                                </p>

                                                <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-red-600">
                                                    {Object.entries(errors).map(
                                                        ([field, message]) => (
                                                            <li key={field}>
                                                                {String(message)}
                                                            </li>
                                                        )
                                                    )}
                                                </ul>
                                            </div>
                                        )}

                                        {/* Names */}
                                        <div className="grid gap-5 sm:grid-cols-2">

                                            <div className="grid gap-2">
                                                <Label htmlFor="first_name" className="font-semibold text-slate-700">
                                                    First Name
                                                </Label>

                                                <Input
                                                    id="first_name"
                                                    name="first_name"
                                                    type="text"
                                                    required
                                                    autoFocus
                                                    autoComplete="given-name"
                                                    placeholder="Enter first name"
                                                    className={inputClass}
                                                />

                                                <InputError message={errors.first_name} />
                                            </div>

                                            <div className="grid gap-2">
                                                <Label htmlFor="last_name" className="font-semibold text-slate-700">
                                                    Last Name
                                                </Label>

                                                <Input
                                                    id="last_name"
                                                    name="last_name"
                                                    type="text"
                                                    required
                                                    autoComplete="family-name"
                                                    placeholder="Enter last name"
                                                    className={inputClass}
                                                />

                                                <InputError message={errors.last_name} />
                                            </div>

                                        </div>

                                        {/* Title & Gender — same row */}
                                        <div className="grid gap-5 sm:grid-cols-2">

                                            <div className="grid gap-2">
                                                <Label htmlFor="title" className="font-semibold text-slate-700">
                                                    Title
                                                </Label>

                                                <select
                                                    id="title"
                                                    name="title"
                                                    required
                                                    defaultValue=""
                                                    className={selectClass}
                                                >
                                                    <option value="" disabled>
                                                        Select your title
                                                    </option>
                                                    <option value="Mr">Mr</option>
                                                    <option value="Mrs">Mrs</option>
                                                    <option value="Miss">Miss</option>
                                                    <option value="Ms">Ms</option>
                                                    <option value="Dr">Dr</option>
                                                    <option value="Prof">Prof</option>
                                                </select>

                                                <InputError message={errors.title} />
                                            </div>

                                            <div className="grid gap-2">
                                                <Label htmlFor="gender" className="font-semibold text-slate-700">
                                                    Gender
                                                </Label>

                                                <select
                                                    id="gender"
                                                    name="gender"
                                                    required
                                                    defaultValue=""
                                                    className={selectClass}
                                                >
                                                    <option value="" disabled>
                                                        Select gender
                                                    </option>
                                                    <option value="male">Male</option>
                                                    <option value="female">Female</option>
                                                    <option value="other">Other</option>
                                                </select>

                                                <InputError message={errors.gender} />
                                            </div>

                                        </div>

                                        {/* Email */}
                                        <div className="grid gap-2">
                                            <Label htmlFor="email" className="font-semibold text-slate-700">
                                                Email Address
                                            </Label>

                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                required
                                                autoComplete="email"
                                                placeholder="email@example.com"
                                                className={inputClass}
                                            />

                                            <InputError message={errors.email} />
                                        </div>

                                        {/* Password */}
                                        <div className="grid gap-2">
                                            <Label htmlFor="password" className="font-semibold text-slate-700">
                                                Password
                                            </Label>

                                            <PasswordInput
                                                id="password"
                                                name="password"
                                                required
                                                autoComplete="new-password"
                                                placeholder="Create a password"
                                                passwordrules={passwordRules}
                                            />

                                            <InputError message={errors.password} />
                                        </div>

                                        {/* Confirm Password */}
                                        <div className="grid gap-2">
                                            <Label htmlFor="password_confirmation" className="font-semibold text-slate-700">
                                                Confirm Password
                                            </Label>

                                            <PasswordInput
                                                id="password_confirmation"
                                                name="password_confirmation"
                                                required
                                                autoComplete="new-password"
                                                placeholder="Confirm your password"
                                                passwordrules={passwordRules}
                                            />

                                            <InputError
                                                message={errors.password_confirmation}
                                            />
                                        </div>

                                        {/* Security Notice */}
                                        <div className="flex items-start gap-3 rounded-xl bg-[#81ac91]/10 p-4">
                                            <ShieldCheck
                                                size={21}
                                                className="mt-0.5 shrink-0 text-[#225147]"
                                            />

                                            <p className="text-xs leading-5 text-slate-600">
                                                Your information will be handled
                                                securely. All new accounts are
                                                registered with standard user
                                                access.
                                            </p>
                                        </div>

                                        {/* Submit */}
                                        <Button
                                            type="submit"
                                            disabled={processing}
                                            className="mt-1 h-12 w-full rounded-lg bg-[#225147] font-semibold text-white shadow-md shadow-[#225147]/15 transition-all hover:bg-[#173e35] disabled:opacity-60"
                                            data-test="register-user-button"
                                        >
                                            {processing ? (
                                                <>
                                                    <Spinner />
                                                    Creating Account...
                                                </>
                                            ) : (
                                                'Create Account'
                                            )}
                                        </Button>

                                        {/* Login Link */}
                                        <div className="text-center text-sm text-slate-500">
                                            Already have an account?{' '}
                                            <TextLink
                                                href={login()}
                                                className="font-semibold text-[#225147] underline-offset-4 hover:text-[#81ac91] hover:underline"
                                            >
                                                Sign in
                                            </TextLink>
                                        </div>
                                    </>
                                )}
                            </Form>
                        </div>
                    </div>

                    <p className="mt-6 text-center text-xs text-slate-400">
                        Secure Registration · All rights reserved
                    </p>
                </div>
            </div>
        </>
    );
}

Register.layout = {
    title: 'Create an account',
    description: 'Enter your details below to create your account.',
};