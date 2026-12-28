import Image from "next/image";
import { redirect } from "next/navigation";
import { isAdmin } from "../../../lib/auth";
import LoginForm from "./login-form";

export default async function LoginPage() {
    if (await isAdmin()) redirect("/admin");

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
                <LoginForm />
            </div>
        </main>
    );
}
