import Navbar from "../homepage/navbar";
import Footer from "../homepage/footer";
import AboutHero from "./abouthero";
import AboutSectionOne from "./1st";
import AboutSectionTwo from "./second";
import FoundersSection from "./founders";
import JourneySection from "./journey";

export default function AboutUsPage() {
    return (
        <>
            <Navbar alwaysVisible />
            <main>
                <AboutHero />
                <div id="about-story">
                    <AboutSectionOne />
                </div>
                <AboutSectionTwo />
                <FoundersSection />
                <JourneySection />
            </main>
            <Footer />
        </>
    );
}
