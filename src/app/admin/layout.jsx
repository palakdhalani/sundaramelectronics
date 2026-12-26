export const metadata = {
    title: "Admin | Sundaram Electricals",
    robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
    return (
        <div className="min-h-svh bg-[#F3F5F6] font-sans text-[#1E2428]">{children}</div>
    );
}
