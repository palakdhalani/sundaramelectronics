import Navbar from "./homepage/navbar";
import ScrollAnimator from "./homepage/ScrollAnimator";
import Hero from "./homepage/hero";
// import ProductSec from "./homepage/productsec";
import ThirdSection from "./homepage/3rd";
// import FourthSection from "./homepage/4th";mene
import Features from "./homepage/features";
import Clients from "./homepage/clients";
import FAQ from "./homepage/F&Q";
import Blog from "./homepage/blog";
import Footer from "./homepage/footer";
import Aboutuspage from "./homepage/aboutuspage";
import WhatsAppButton from "./homepage/whatsapp";



export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <ScrollAnimator />
      <Navbar />
      <Hero />
      <Aboutuspage />
      {/* <ProductSec /> */}
      <ThirdSection />
      {/* <FourthSection /> */}
      <Features />
<Clients />
      <Blog />
      <FAQ />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
