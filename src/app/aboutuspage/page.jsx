import Navbar from "../homepage/navbar";
import Footer from "../homepage/footer";
import AboutHero from "./abouthero";
import StorySection from "./story";
import FoundersSection from "./founders";
import JourneySection from "./journey";
import OurMissionSection from "./ourmission";
import HowWeWorkSection from "./howwork";
import FutureSection from "./future";

export default function AboutUsPage() {
    return (
        <>
            <Navbar alwaysVisible />
            <main>
                <AboutHero />
                <StorySection />
                <JourneySection />
                <OurMissionSection />
                <HowWeWorkSection />
                <FoundersSection />
                <FutureSection />
            </main>
            <Footer />
        </>
    );
}
