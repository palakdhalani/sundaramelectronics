import Image from "next/image";
import Navbar from "../homepage/navbar";
import Footer from "../homepage/footer";
import WhatsAppButton from "../homepage/whatsapp";
import { getSiteContent } from "../../lib/content";

export const metadata = {
    title: "Product Categories | Sundaram Electricals",
};

// Saving in the admin panel refreshes the page at once; this is the fallback.
export const revalidate = 300;

export default async function ProductCategoriesPage() {
    const { lists, settings } = await getSiteContent();

    return (
        <>
            <Navbar alwaysVisible categories={lists.categories} />
            <main className="flex-1 bg-[#F9F9F9] px-5 pt-[116px] pb-16 text-[#1C1C1C] sm:px-10 lg:pb-24">
                <div className="mx-auto max-w-[1520px]">
                    <h1 className="text-center text-2xl font-semibold tracking-tight">Product Categories</h1>
                    <p className="mt-1.5 text-center text-[15px] text-[#4B5563]">
                        Powering industries with trusted &amp; quality electrical solutions
                    </p>
                    <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-x-3 sm:gap-y-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
                        {lists.categories.map(({ id, title, image }) => (
                            <li
                                key={id}
                                id={id}
                                className="flex scroll-mt-28 target:ring-2 target:ring-[#7B2D25] flex-col items-center rounded-lg bg-white px-3 pt-3 pb-4 text-center"
                            >
                                <div className="flex h-[120px] items-center justify-center">
                                    {image && (
                                        <Image
                                            src={image}
                                            alt=""
                                            width={140}
                                            height={140}
                                            className="h-full w-auto object-contain"
                                        />
                                    )}
                                </div>
                                <p className="mt-2 flex min-h-10 items-center text-[15px] leading-5 font-semibold">
                                    {title}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>
            </main>
            <Footer settings={settings} />
            <WhatsAppButton number={settings.whatsapp} />
        </>
    );
}
