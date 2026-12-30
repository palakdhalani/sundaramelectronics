import Navbar from "../homepage/navbar";
import Footer from "../homepage/footer";
import ContactSection from "../contactus.jsx/contact";
import { getSiteContent } from "../../lib/content";

// Saving in the admin panel refreshes the page at once; this is the fallback.
export const revalidate = 300;

export default async function ContactUsPage() {
    const { pages, lists, settings } = await getSiteContent();
    const { form } = pages.contact;

    return (
        <>
            <Navbar alwaysVisible categories={lists.categories} />
            <main>
                {form ? <ContactSection content={form} /> : <div className="h-[84px]" />}
            </main>
            <Footer settings={settings} />
        </>
    );
}
