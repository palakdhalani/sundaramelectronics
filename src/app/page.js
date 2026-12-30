import Navbar from "./homepage/navbar";
import ScrollAnimator from "./homepage/ScrollAnimator";
import Hero from "./homepage/hero";
// import ProductSec from "./homepage/productsec";
import ThirdSection from "./homepage/3rd";
// import FourthSection from "./homepage/4th";
import Features from "./homepage/features";
import Clients from "./homepage/clients";
// import FAQ from "./homepage/F&Q";
// import Blog from "./homepage/blog";
import Footer from "./homepage/footer";
import Aboutuspage from "./homepage/aboutuspage";
import Box from "./homepage/box";
import Expertise from "./homepage/expertise";
import Getintouch from "./homepage/getintouch";
import WhatsAppButton from "./homepage/whatsapp";
import { getSiteContent } from "../lib/content";

// Saving in the admin panel refreshes the page at once; this is the fallback.
export const revalidate = 300;

export default async function Home() {
  const { pages, lists, settings } = await getSiteContent();
  // A section that is switched off in the admin panel is missing here.
  const { hero, intro, stats, products, segments, clients, expertise, enquiry } =
    pages.home;

  return (
    <main className="min-h-screen bg-white">
      <ScrollAnimator />
      <Navbar alwaysVisible categories={lists.categories} />
      {hero ? <Hero content={hero} /> : <div className="h-[84px]" />}
      {intro && <Aboutuspage content={intro} />}
      {stats && <Box content={stats} />}
      {/* <ProductSec /> */}
      {products && <ThirdSection content={products} products={lists.products} />}
      {/* <FourthSection /> */}
      {segments && <Features content={segments} />}
      {clients && <Clients content={clients} logos={lists.clients} />}
      {expertise && <Expertise content={expertise} logos={lists.expertise} />}
      {enquiry && <Getintouch content={enquiry} settings={settings} />}
      {/* <Blog /> */}
      {/* <FAQ /> */}
      <Footer settings={settings} />
      <WhatsAppButton number={settings.whatsapp} />
    </main>
  );
}
