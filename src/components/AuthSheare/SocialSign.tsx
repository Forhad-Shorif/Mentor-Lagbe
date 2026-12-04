'use client'

import { useState } from 'react'
import { authClient } from '@/lib/auth-client'
import { showToast } from '@/lib/utils/toast'
import { FaGoogle, FaGithub } from 'react-icons/fa6'

// What: Google & GitHub OAuth sign-in buttons with independent loading states.
// Why: Keep each provider's spinner/disable isolated so one click never locks or spins both buttons.
// How: Separate `isGoogleLoading` and `isGithubLoading` state + dedicated handlers per provider.
const SocialSign = () => {
    const [isGoogleLoading, setIsGoogleLoading] = useState(false)
    const [isGithubLoading, setIsGithubLoading] = useState(false)

    // What: Triggers Google OAuth sign-in flow and surfaces errors via toast.
    // Why: Isolates Google state from GitHub and prevents stuck loading on failure.
    // How: Toggles `isGoogleLoading` around `authClient.signIn.social` inside `try/finally`.
    const handleGoogleSignIn = async () => {
        if (isGoogleLoading || isGithubLoading) return
        setIsGoogleLoading(true)

        try {
            const { error } = await authClient.signIn.social({
                provider: 'google',
                callbackURL: '/profile',
            })

            if (error) {
                showToast.error(error.message || 'Google sign-in failed. Please try again.')
            }
        } finally {
            setIsGoogleLoading(false)
        }
    }

    // What: Triggers GitHub OAuth sign-in flow and surfaces errors via toast.
    // Why: Keeps GitHub loading/disable independent from Google sign-in.
    // How: Toggles `isGithubLoading` around `authClient.signIn.social` inside `try/finally`.
    const handleGithubSignIn = async () => {
        if (isGoogleLoading || isGithubLoading) return
        setIsGithubLoading(true)

        try {
            const { error } = await authClient.signIn.social({
                provider: 'github',
                callbackURL: '/profile',
            })

            if (error) {
                showToast.error(error.message || 'GitHub sign-in failed. Please try again.')
            }
        } finally {
            setIsGithubLoading(false)
        }
    }

    return (
        <div className="contents">
            <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isGoogleLoading || isGithubLoading}
                className="group flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-xs font-bold text-slate-800 shadow-2xs transition-all duration-200 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-slate-950 active:scale-[0.98] disabled:opacity-50 dark:border-slate-700/80 dark:bg-slate-950/65 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:bg-cyan-400/10 dark:hover:text-white sm:text-sm"
            >
                {isGoogleLoading ? (
                    <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                    <FaGoogle className="size-4 text-rose-500 transition-transform duration-200 group-hover:scale-110" />
                )}
                <span>Google</span>
            </button>

            <button
                type="button"
                onClick={handleGithubSignIn}
                disabled={isGoogleLoading || isGithubLoading}
                className="group flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-xs font-bold text-slate-800 shadow-2xs transition-all duration-200 hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-slate-950 active:scale-[0.98] disabled:opacity-50 dark:border-slate-700/80 dark:bg-slate-950/65 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:bg-cyan-400/10 dark:hover:text-white sm:text-sm"
            >
                {isGithubLoading ? (
                    <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                    <FaGithub className="size-4 text-slate-900 transition-transform duration-200 group-hover:scale-110 dark:text-white" />
                )}
                <span>GitHub</span>
            </button>
        </div>
    )
}

export default SocialSign