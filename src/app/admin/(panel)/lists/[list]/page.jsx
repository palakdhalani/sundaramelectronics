import { notFound } from "next/navigation";
import ListEditor from "../../../_components/list-editor";
import { LISTS } from "../../../_lib/content";

export default async function EditListPage({ params }) {
    const { list } = await params;
    if (!Object.hasOwn(LISTS, list)) notFound();
    return <ListEditor key={list} listId={list} />;
}
