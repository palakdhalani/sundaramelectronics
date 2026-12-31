import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../../homepage/navbar";
import Footer from "../../../homepage/footer";
import WhatsAppButton from "../../../homepage/whatsapp";
import { getSiteContent } from "../../../../lib/content";
import { lines, whatsappHref } from "../../../../lib/text";
import { ProductTabs, ShareButton } from "./parts";

// Saving in the admin panel refreshes the page at once; this is the fallback.
export const revalidate = 300;

// Pages are built on the first visit, so new products need no new deploy.
export const generateStaticParams = () => [];

async function load(params) {
    const { category: categorySlug, product: productSlug } = await params;
    const { catalogue, lists, settings } = await getSiteContent();
    const category = catalogue.find(({ slug }) => slug === categorySlug);
    const product = category?.items.find(({ slug }) => slug === productSlug);
    if (!product) notFound();
    return { category, product, lists, settings };
}

export async function generateMetadata({ params }) {
    const { product } = await load(params);
    return { title: `${product.title} | Sundaram Electricals` };
}

const PROMISES = [
    ["promiseGst", "M9 9h.01M15 15h.01M16 8l-8 8M12 2.5l2.4 1.8 3-.2.9 2.8 2.5 1.7-1 2.9 1 2.9-2.5 1.7-.9 2.8-3-.2L12 20.500l-2.400-1.800-3 .2-.9-2.800-2.500-1.700 1-2.900-1-2.900 2.500-1.700.9-2.800 3 .2z"],
    ["promiseReplacement", "M12 3 4 7v10l8 4 8-4V7zM4 7l8 4 8-4M12 11v10M8 5l8 4"],
    ["promiseOriginal", "M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12M8.500 14 7 21l5-2.500L17 21l-1.500-7M9.500 9l1.800 1.800L14.500 7.500"],
    ["promiseWarranty", "M12 3l8 3v5c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10V6zM8.500 12l2.500 2.500 4.500-5"],
];

// "Size: 1.5 sqmm" -> ["Size", "1.5 sqmm"]
const parseSpec = (line) => {
    const [label, ...rest] = line.split(":");
    return [label.trim(), rest.join(":").trim()];
};

const Icon = ({ path, className }) => (
    <svg
        viewBox="0 0 24 24"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
    >
        <path d={path} />
    </svg>
);

export default async function ProductPage({ params }) {
    const { category, product, lists, settings } = await load(params);
    const specs = lines(product.specs).map(parseSpec);
    const promises = PROMISES.filter(([key]) => settings[key]);
    const name = [product.brand, product.title].filter(Boolean).join(" ");
    const reference = `${name}${product.sku ? ` (SKU: ${product.sku})` : ""}`;

    const group = product.group?.toLowerCase();
    const brands = category.items.filter(
        (item) =>
            item.brand && (item.id === product.id || (group && item.group?.toLowerCase() === group))
    );

    return (
        <>
            <Navbar alwaysVisible categories={lists.categories} />
            <main className="flex-1 bg-[#F9F9F9] px-4 pt-[108px] pb-16 text-[#1C1C1C] sm:px-8 lg:pb-24">
                <div className="mx-auto max-w-[1520px]">
                    <nav aria-label="Breadcrumb" className="text-sm text-[#4B5563]">
                        <Link href="/product-categories" className="hover:text-[#7B2D25] hover:underline">
                            Product Categories
                        </Link>
                        <span aria-hidden="true" className="mx-2">/</span>
                        <Link
                            href={`/product-categories/${category.slug}`}
                            className="hover:text-[#7B2D25] hover:underline"
                        >
                            {category.title}
                        </Link>
                        <span aria-hidden="true" className="mx-2">/</span>
                        <span aria-current="page">{product.title}</span>
                    </nav>

                    <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_3fr]">
                        <div className="rounded-xl bg-white p-5">
                            <div className="relative aspect-[5/4]">
                                {product.image && (
                                    <Image
                                        src={product.image}
                                        alt={product.title}
                                        fill
                                        preload
                                        sizes="(max-width: 1024px) 100vw, 600px"
                                        className="object-contain"
                                    />
                                )}
                            </div>
                        </div>

                        <div className="min-w-0 rounded-xl bg-white p-5 sm:p-7">
                            <div className="flex items-start justify-between gap-4">
                                <div className="min-w-0">
                                    {product.brand && (
                                        <p className="font-semibold text-[#7B2D25]">{product.brand}</p>
                                    )}
                                    <h1 className="mt-1 text-xl leading-snug font-semibold break-words sm:text-2xl">
                                        {product.title}
                                    </h1>
                                </div>
                                <ShareButton title={product.title} />
                            </div>

                            <div className="mt-5 space-y-1 text-[15px] break-words text-[#4B5563]">
                                <p>SKU: {product.sku || "—"}</p>
                                <p>Mfg SKU: {product.mfgSku || "—"}</p>
                            </div>

                            {brands.length > 0 && (
                                <>
                                    <h2 className="mt-4 text-[15px] font-semibold">Brand</h2>
                                    <ul className="mt-2 flex flex-wrap gap-3">
                                        {brands.map((item) => (
                                            <li key={item.id}>
                                                <Link
                                                    href={`/product-categories/${category.slug}/${item.slug}`}
                                                    aria-current={item.id === product.id ? "page" : undefined}
                                                    className="inline-flex min-h-10 items-center rounded-md border border-[#E5E7EB] px-4 text-[15px] text-[#7B2D25] transition-colors hover:border-[#7B2D25] aria-[current=page]:border-[#7B2D25] aria-[current=page]:bg-[#7B2D25]/8"
                                                >
                                                    {item.brand}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}

                            <div className="mt-6 flex flex-wrap gap-3">
                                <a
                                    href={whatsappHref(
                                        settings.whatsapp,
                                        `Hello, I would like details of: ${reference}`
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-11 items-center rounded-md bg-[#7B2D25] px-5 font-semibold text-white transition-colors hover:bg-[#63231d]"
                                >
                                    Enquire on WhatsApp
                                </a>
                                {product.datasheet && (
                                    <a
                                        href={product.datasheet}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-11 items-center gap-2.5 rounded-md border border-[#7B2D25] px-5 font-semibold text-[#7B2D25] transition-colors hover:bg-[#7B2D25] hover:text-white"
                                    >
                                        <Icon
                                            className="h-5 w-5"
                                            path="M14 3H6v18h12V7zM14 3v4h4M12 10v7M9 14l3 3 3-3"
                                        />
                                        Download Datasheet
                                    </a>
                                )}
                            </div>

                            {promises.length > 0 && (
                                <ul className="mt-7 flex flex-wrap gap-2.5">
                                    {promises.map(([key, path]) => (
                                        <li
                                            key={key}
                                            className="flex min-w-[140px] flex-1 flex-col items-center gap-2 rounded-xl bg-[#7B2D25]/6 px-3 py-3.5 text-center text-sm"
                                        >
                                            <Icon path={path} className="h-7 w-7 text-[#7B2D25]" />
                                            {settings[key]}
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {specs.length > 0 && (
                                <>
                                    <h2 className="mt-7 text-[15px] font-semibold">Key Attributes:</h2>
                                    <dl className="mt-3 space-y-3 text-[15px]">
                                        {specs.slice(0, 4).map(([label, value], index) => (
                                            <div key={index} className="grid grid-cols-2 gap-4">
                                                <dt className="text-[#4B5563]">{label}</dt>
                                                <dd className="font-semibold break-words">{value}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                </>
                            )}

                            <p className="mt-6 text-right">
                                <a
                                    href={whatsappHref(
                                        settings.whatsapp,
                                        `Hello, I found a mistake on the page of: ${reference}`
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm text-[#C0392B] hover:underline"
                                >
                                    <Icon
                                        className="h-5 w-5"
                                        path="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7.500v5.500M12 16.500h.01"
                                    />
                                    Report an issue
                                </a>
                            </p>
                        </div>
                    </div>

                    <ProductTabs specs={specs} details={product.body} />
                </div>
            </main>
            <Footer settings={settings} />
            <WhatsAppButton number={settings.whatsapp} />
        </>
    );
}
