import { notFound } from "next/navigation";
import PageEditor from "../../../_components/page-editor";
import { INITIAL_CONTENT } from "../../../_lib/content";

export default async function EditPage({ params }) {
    const { page } = await params;
    if (!Object.hasOwn(INITIAL_CONTENT.pages, page)) notFound();
    return <PageEditor key={page} pageId={page} />;
}
