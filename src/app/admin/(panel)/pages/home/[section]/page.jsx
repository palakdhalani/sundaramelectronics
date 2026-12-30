import { notFound } from "next/navigation";
import SectionScreen from "../../../../_components/section-screen";
import { HOME_SCREENS } from "../../../../_lib/content";

export default async function EditSectionPage({ params }) {
    const { section } = await params;
    if (!HOME_SCREENS.some(({ id }) => id === section)) notFound();
    return <SectionScreen key={section} screenId={section} />;
}
