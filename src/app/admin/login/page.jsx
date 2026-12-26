"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button, FOCUS } from "../_components/ui";

const INPUT = `mt-2 block w-full rounded-md border border-[#B9C1C6] bg-white px-3 py-2.5 ${FOCUS}`;

// Screen design only: it checks nothing. Real sign-in must be enforced on the
// server for every /admin route before the panel is connected to live data.
export default function LoginPage() {
    const router = useRouter();

    return (
        <main className="flex min-h-svh items-center justify-center bg-[#DFE4E7] px-5 py-10">
            <div className="w-full max-w-[400px] rounded-xl border border-[#B4BDC2] bg-white p-7 sm:p-9">
                <Image
                    src="/logo.png"
                    alt="Sundaram Electricals"
                    width={104}
                    height={104}
                    priority
                    className="-mt-3 -ml-4"
                />
                <h1 className="text-2xl font-semibold tracking-tight">Sign in to admin</h1>
                <p className="mt-2 text-sm text-[#4C575E]">
                    Design preview: sign-in is not connected, so any details will open the
                    panel. Do not enter a real password.
                </p>
                <form
                    className="mt-7 space-y-5"
                    onSubmit={(event) => {
                        event.preventDefault();
                        router.push("/admin");
                    }}
                >
                    <label className="block text-sm font-semibold">
                        Email
                        <input type="email" autoComplete="off" className={INPUT} />
                    </label>
                    <label className="block text-sm font-semibold">
                        Password
                        <input type="password" autoComplete="off" className={INPUT} />
                    </label>
                    <Button look="primary" type="submit" className="w-full">
                        Sign in
                    </Button>
                </form>
            </div>
        </main>
    );
}
