"use client";

import { useActionState } from "react";
import { Button, FOCUS } from "../_components/ui";
import { signIn } from "../actions";

const INPUT = `mt-2 block w-full rounded-md border border-[#B9C1C6] bg-white px-3 py-2.5 ${FOCUS}`;

export default function LoginForm() {
    const [state, action, pending] = useActionState(signIn, {});

    return (
        <form action={action} className="mt-7 space-y-5">
            <label className="block text-sm font-semibold">
                Email
                <input
                    name="email"
                    type="email"
                    required
                    autoComplete="username"
                    className={INPUT}
                />
            </label>
            <label className="block text-sm font-semibold">
                Password
                <input
                    name="password"
                    type="password"
                    required
                    autoComplete="current-password"
                    className={INPUT}
                />
            </label>
            {state.error && (
                <p role="alert" className="text-sm font-semibold text-[#A3271B]">
                    {state.error}
                </p>
            )}
            <Button look="primary" type="submit" disabled={pending} className="w-full">
                {pending ? "Signing in…" : "Sign in"}
            </Button>
        </form>
    );
}
