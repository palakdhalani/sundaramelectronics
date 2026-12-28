import { redirect } from "next/navigation";
import { isAdmin } from "../../../lib/auth";
import { getAdminContent } from "../../../lib/content";
import { listEnquiries } from "../../../lib/enquiries";
import Shell from "../_components/shell";
import { ContentProvider } from "../_components/store";

export default async function PanelLayout({ children }) {
    if (!(await isAdmin())) redirect("/admin/login");

    const data = await Promise.all([getAdminContent(), listEnquiries()]).catch((error) => {
        console.error("Admin panel could not load:", error);
        return null;
    });

    if (!data) {
        return (
            <main className="mx-auto max-w-lg px-5 py-24">
                <h1 className="text-2xl font-semibold">The database cannot be reached</h1>
                <p className="mt-3 leading-relaxed text-[#4C575E]">
                    The website is still running. In MongoDB Atlas, open Network Access and
                    check that this computer or server is allowed, then reload this page.
                </p>
            </main>
        );
    }

    const [content, enquiries] = data;
    return (
        <ContentProvider content={content} savedEnquiries={enquiries}>
            <Shell>{children}</Shell>
        </ContentProvider>
    );
}
