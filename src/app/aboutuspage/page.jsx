import Navbar from "../homepage/navbar";
import Footer from "../homepage/footer";
import AboutHero from "./abouthero";
import StorySection from "./story";
import FoundersSection from "./founders";
import JourneySection from "./journey";
import OurMissionSection from "./ourmission";
import HowWeWorkSection from "./howwork";
import FutureSection from "./future";
import { getSiteContent } from "../../lib/content";

// Saving in the admin panel refreshes the page at once; this is the fallback.
export const revalidate = 300;

export default async function AboutUsPage() {
    const { pages, lists, settings } = await getSiteContent();
    // A section that is switched off in the admin panel is missing here.
    const { hero, story, journey, mission, values, team, future } = pages.about;

    return (
        <>
            <Navbar alwaysVisible categories={lists.categories} />
            <main>
                {hero ? <AboutHero content={hero} /> : <div className="h-[84px]" />}
                {story && <StorySection content={story} />}
                {journey?.items.length > 0 && <JourneySection content={journey} />}
                {mission && <OurMissionSection content={mission} />}
                {values && <HowWeWorkSection content={values} />}
                {team && <FoundersSection content={team} team={lists.team} />}
                {future && <FutureSection content={future} />}
            </main>
            <Footer settings={settings} />
        </>
    );
}
