import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../homepage/navbar";
import Footer from "../../homepage/footer";
import WhatsAppButton from "../../homepage/whatsapp";
import { getSiteContent } from "../../../lib/content";

// Saving in the admin panel refreshes the page at once; this is the fallback.
export const revalidate = 300;

// Pages are built on the first visit, so new categories need no new deploy.
export const generateStaticParams = () => [];

async function load(params) {
    const { category: slug } = await params;
    const { catalogue, lists, settings } = await getSiteContent();
    const category = catalogue.find((item) => item.slug === slug);
    if (!category) notFound();
    return { category, lists, settings };
}

export async function generateMetadata({ params }) {
    const { category } = await load(params);
    return { title: `${category.title} | Sundaram Electricals` };
}

export default async function CategoryPage({ params }) {
    const { category, lists, settings } = await load(params);

    return (
        <>
            <Navbar alwaysVisible categories={lists.categories} />
            <main className="flex-1 bg-white px-5 pt-[116px] pb-16 text-[#1C1C1C] sm:px-10 lg:pb-24">
                <div className="mx-auto max-w-[1520px]">
                    <nav aria-label="Breadcrumb" className="text-sm text-[#4B5563]">
                        <Link href="/product-categories" className="hover:text-[#7B2D25] hover:underline">
                            Product Categories
                        </Link>
                        <span aria-hidden="true" className="mx-2">/</span>
                        <span aria-current="page">{category.title}</span>
                    </nav>
                    <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">{category.title}</h1>

                    {category.items.length > 0 ? (
                        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7 xl:grid-cols-4">
                            {category.items.map((item) => (
                                <ProductCard
                                    key={item.id}
                                    item={item}
                                    href={`/product-categories/${category.slug}/${item.slug}`}
                                />
                            ))}
                        </ul>
                    ) : (
                        <div className="mt-8 rounded-2xl border border-[#E5E7EB] px-6 py-14 text-center">
                            <p className="text-lg font-semibold">Products will be listed here soon.</p>
                            <p className="mt-2 text-[15px] text-[#4B5563]">
                                Tell us what you need and our team will help you.
                            </p>
                            <Link
                                href="/contactus"
                                className="mt-6 inline-flex rounded-lg bg-[#7B2D25] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#63231d]"
                            >
                                Contact us
                            </Link>
                        </div>
                    )}
                </div>
            </main>
            <Footer settings={settings} />
            <WhatsAppButton number={settings.whatsapp} />
        </>
    );
}

function ProductCard({ item, href }) {
    return (
        <li className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-4">
            <div className="relative aspect-[5/4] overflow-hidden rounded-md border border-[#E5E7EB]">
                {item.image && (
                    <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        className="object-contain p-5"
                    />
                )}
            </div>
            <div className="flex flex-1 flex-col px-0.5 pt-4 pb-5">
                {item.brand && <p className="text-[15px] text-[#7B2D25]">{item.brand}</p>}
                <h2 className="mt-1.5 line-clamp-2 text-lg leading-7 font-semibold">{item.title}</h2>
                <div className="mt-auto space-y-1.5 pt-5 text-[15px] break-words">
                    <p>SKU: {item.sku || "—"}</p>
                    <p>Mfg SKU: {item.mfgSku || "—"}</p>
                </div>
            </div>
            <Link
                href={href}
                aria-label={`View details of ${item.title}`}
                className="flex min-h-12 items-center justify-center rounded-lg border-[1.5px] border-[#7B2D25] font-semibold text-[#7B2D25] transition-colors hover:bg-[#7B2D25] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2D25]"
            >
                View Details
            </Link>
        </li>
    );
}
