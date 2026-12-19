import Navbar from "../homepage/navbar";
import Footer from "../homepage/footer";
import ContactSection from "../contactus.jsx/contact";

export default function ContactUsPage() {
    return (
        <>
            <Navbar alwaysVisible />
            <main>
                <ContactSection />
            </main>
            <Footer />
        </>
    );
}
