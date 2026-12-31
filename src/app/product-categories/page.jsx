import Image from "next/image";
import Link from "next/link";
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
                    <div className="mx-auto max-w-4xl text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7B2D25]">
                            Authorised brands
                        </p>
                        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">Product Categories</h1>
                        <p className="mt-4 text-lg font-semibold sm:text-2xl">
                            The brands your business already buys. Under one roof.
                        </p>
                        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                            Sundaram Electricals holds authorisations across 10+ world-class brands, enabling
                            customers to consolidate categories and reduce supplier and PO complexity.
                        </p>
                    </div>
                    <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-x-3 sm:gap-y-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7">
                        {lists.categories.map(({ id, slug, title, image }) => (
                            <li key={id} id={id} className="scroll-mt-28">
                                <Link
                                    href={`/product-categories/${slug}`}
                                    className="flex h-full flex-col items-center rounded-lg bg-white px-3 pt-3 pb-4 text-center transition-shadow hover:text-[#7B2D25] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2D25]"
                                >
                                    <span className="flex h-[120px] items-center justify-center">
                                        {image && (
                                            <Image
                                                src={image}
                                                alt=""
                                                width={140}
                                                height={140}
                                                className="h-full w-auto object-contain"
                                            />
                                        )}
                                    </span>
                                    <span className="mt-2 flex min-h-10 items-center text-[15px] leading-5 font-semibold">
                                        {title}
                                    </span>
                                </Link>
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
