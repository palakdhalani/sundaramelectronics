// Starting content for the admin panel, copied from the live website.
// The panel has no database yet: edits live in memory until the page reloads.

const text = (key, label, extra) => ({ key, label, type: "text", ...extra });
const area = (key, label, extra) => ({ key, label, type: "textarea", ...extra });
const image = (key, label, extra) => ({ key, label, type: "image", ...extra });
const list = (key, label, singular, fields) => ({
    key,
    label,
    singular,
    type: "list",
    fields,
});

const section = (id, name, fields, values, extra) => ({
    id,
    name,
    fields,
    values,
    visible: true,
    ...extra,
});

const EYEBROW = text("eyebrow", "Small heading");
const HEADING = text("heading", "Heading");
const BODY = area("body", "Text");

const withIds = (prefix, items) =>
    items.map((item, index) => ({ id: `${prefix}-${index + 1}`, ...item }));

const HOME = {
    id: "home",
    name: "Home",
    path: "/",
    sections: [
        section(
            "hero",
            "Hero",
            [
                HEADING,
                text("words", "Changing words", {
                    hint: "Shown one after another. Separate them with commas.",
                }),
                text("tagline", "Tagline"),
                text("note", "Small line"),
                image("image", "Background image"),
            ],
            {
                heading: "Procurement & Sourcing",
                words: "Simplified., Optimized., Streamlined.",
                tagline: "Keeping India's businesses running since 1978",
                note: "Industrial · Commercial Infrastructure · Residential Infrastructure",
                image: "/bgimage.jpeg",
            }
        ),
        section(
            "intro",
            "About intro",
            [EYEBROW, HEADING, BODY, text("button", "Button text")],
            {
                eyebrow: "About Friends Group",
                heading: "Building Industries. Enabling Economies.",
                body: "Founded in 1980 at Kandla Port, Friends Group began its journey with a clear commitment to reliability, ethics, and operational excellence. What started as a port-centric services enterprise has evolved into a diversified business group with a strong industrial foundation.",
                button: "Discover More About Friends Group",
            }
        ),
        section(
            "stats",
            "Numbers",
            [
                list("items", "Numbers", "number", [
                    text("value", "Number"),
                    text("label", "Label"),
                ]),
            ],
            {
                items: withIds("stat", [
                    { value: "26+", label: "Years of trust, since 2001" },
                    { value: "300+", label: "Pincodes served" },
                    { value: "6K+", label: "Customers served*" },
                    { value: "50K+", label: "SKU's" },
                    { value: "10+", label: "Authorised Brands" },
                ]),
            }
        ),
        section(
            "products",
            "Products",
            [EYEBROW],
            { eyebrow: "Our Products" },
            { managedIn: "products" }
        ),
        section(
            "segments",
            "Segments",
            [
                EYEBROW,
                HEADING,
                list("items", "Segments", "segment", [
                    text("title", "Name"),
                    area("body", "Text"),
                    image("image", "Image"),
                ]),
            ],
            {
                eyebrow: "Business Segments",
                heading: "Three segments. One integrated supply engine.",
                items: withIds("segment", [
                    {
                        title: "Industrial",
                        body: "Supporting the businesses that power India’s manufacturing economy through dependable procurement, technical expertise and supply chain capabilities.",
                        image: "/hero-electronics.jpg",
                    },
                    {
                        title: "Commercial Infrastructure",
                        body: "Enabling infrastructure, electrical and energy projects through integrated procurement solutions for every stage of project execution.",
                        image: "/hero.jpeg",
                    },
                    {
                        title: "Residential Infrastructure",
                        body: "Supporting India’s residential solar ecosystem through simplified procurement, reliable availability and fulfilment built for speed and scalability.",
                        image: "",
                    },
                ]),
            }
        ),
        section(
            "clients",
            "Clients",
            [EYEBROW, HEADING, BODY],
            {
                eyebrow: "Industrial Trust",
                heading: "Our Manufacturing Partners",
                body: "Working alongside India's most trusted brands to power the next generation of industrial manufacturing and infrastructure.",
            },
            { managedIn: "clients" }
        ),
        section(
            "expertise",
            "Expertise",
            [EYEBROW, HEADING, BODY],
            {
                eyebrow: "Authorised Dealer",
                heading: "Our Expertise Includes",
                body: "Ensuring reliability and durability by integrating world-class components from these industry-leading brands.",
            },
            { managedIn: "clients" }
        ),
        section("enquiry", "Enquiry form", [EYEBROW, HEADING, BODY], {
            eyebrow: "Get in Touch",
            heading: "Let's Power Your Next Project",
            body: "Our engineers are ready to provide a technical assessment of your requirements. Connect with us to elevate your infrastructure.",
        }),
    ],
};

const TITLE_BODY = [text("title", "Title"), area("body", "Text")];

const ABOUT = {
    id: "about",
    name: "About us",
    path: "/aboutuspage",
    sections: [
        section(
            "hero",
            "Hero",
            [HEADING, BODY, text("watermark", "Large background text")],
            {
                heading: "Keeping Industries Powered and Businesses Moving.",
                body: "For nearly two decades, we have combined industry expertise, long-term partnerships, and reliable after sales to support businesses at every stage of their procurement journey.",
                watermark: "Since 2001",
            }
        ),
        section(
            "story",
            "Our story",
            [
                HEADING,
                list("items", "Chapters", "chapter", [
                    text("label", "Menu name"),
                    ...TITLE_BODY,
                ]),
            ],
            {
                heading: "About Sundaram",
                items: withIds("chapter", [
                    {
                        label: "Foundation",
                        title: "Built on trust. Driven by relationships.",
                        body: "Founded in 2001 by brothers Dhirendra Sanklecha and Kamalkishor Sanklecha, Sundaram Electricals began as an electrical products distributor with a simple belief: businesses deserve a sourcing partner they can rely on. That belief laid the foundation for a company built on integrity, long-term relationships, and consistent service.",
                    },
                    {
                        label: "Evolution",
                        title: "Growing with our customers. Evolving with their needs.",
                        body: "As industries evolved, so did Sundaram Electricals. What began as an electrical products business has steadily expanded into an integrated sourcing and procurement company, strengthening capabilities, broadening product categories, and building a presence across India to support changing customer requirements.",
                    },
                    {
                        label: "Today",
                        title: "One connected ecosystem. Multiple ways to procure.",
                        body: "Today, Sundaram Electricals brings together products, technical expertise, digital capabilities, and a nationwide fulfilment network to support procurement across electrical, industrial, commercial infrastructure, residential infrastructure, solar, and project requirements. Through digital solutions and an omnichannel approach, customers can choose the procurement experience that best suits their business.",
                    },
                    {
                        label: "Looking Ahead",
                        title: "Building for tomorrow. Guided by our values.",
                        body: "While technology, industries, and customer expectations continue to evolve, our commitment remains unchanged. Guided by experienced leadership and strengthened by the next generation of professionals, Sundaram Electricals continues to invest in people, technology, and capabilities that support long-term, sustainable growth while remaining true to the values established over two decades ago.",
                    },
                ]),
            }
        ),
        section(
            "team",
            "Our team",
            [EYEBROW, HEADING, BODY],
            {
                eyebrow: "Our Team",
                heading: "Leading with insight, integrity, and foresight",
                body: "Shared vision, engineering discipline, and decades of commitment to building reliable electrical solutions.",
            },
            { managedIn: "team" }
        ),
        section(
            "journey",
            "Journey",
            [
                EYEBROW,
                HEADING,
                list("items", "Truck stops", "stop", [
                    text("label", "Stop name"),
                    ...TITLE_BODY,
                ]),
            ],
            {
                eyebrow: "The future of Sundaram Electricals",
                heading: "Building Today. Ready for Tomorrow.",
                items: withIds("stop", [
                    {
                        label: "Vision",
                        title: "Smarter & Faster Procurement",
                        body: "As industries grow and technology advances, the need for smarter, faster, and more reliable procurement solutions continues to evolve. At Sundaram Electricals, we are committed to staying ahead of these changes and creating greater value for our customers.",
                    },
                    {
                        label: "Infrastructure",
                        title: "Ready Stock & Digital Capabilities",
                        body: "Our vision for the future is driven by continuous investment in ready stock availability of quality products, advanced digital capabilities, stronger supply and delivery infrastructure, enhanced technical expertise, and an expanding market presence.",
                    },
                    {
                        label: "Efficiency",
                        title: "Right Place, Right Time",
                        body: "We aim to make procurement simpler, faster, and more cost-effective by ensuring the right products are available at the best rates, at the right place, and at the right time.",
                    },
                    {
                        label: "Excellence",
                        title: "Innovation & Lasting Partnerships",
                        body: "As we look ahead, our focus remains on embracing innovation, building lasting partnerships, expanding our reach, and setting higher standards in customer service and supply excellence.",
                    },
                ]),
            }
        ),
        section(
            "mission",
            "Mission",
            [
                text("commitment", "Commitment, first line"),
                text("commitment2", "Commitment, second line"),
                area("mission", "Mission text", {
                    hint: "Put [square brackets] around the words that should light up.",
                }),
            ],
            {
                commitment: "Local Expertise, Lasting Partnerships",
                commitment2: "Delivering Assurance You Can Rely On",
                mission:
                    "To provide high-quality electrical products and [one-stop solutions] that ensure customer satisfaction by continuously improving our product range, [enhancing after sales], and [simplifying the procurement] process, while ensuring [competitive pricing], [timely delivery], and reliable support.",
            }
        ),
        section(
            "values",
            "Core values",
            [EYEBROW, HEADING, list("items", "Values", "value", TITLE_BODY)],
            {
                eyebrow: "Our Core Values",
                heading: "The values that guide the way we work.",
                items: withIds("value", [
                    {
                        title: "Quality, Ready Stock & Timely Delivery",
                        body: "We maintain ready stock of a wide range of high-quality electrical products to meet urgent requirements, ensure timely delivery, and minimise delays, helping our customers keep their projects and operations running smoothly.",
                    },
                    {
                        title: "Integrity & Transparency",
                        body: "We believe in honest communication, fair pricing, and ethical business practices that build trust and lasting relationships.",
                    },
                    {
                        title: "Innovation & Continuous Improvement",
                        body: "We continuously expand our product range, improve our after sales, and adopt smarter ways to make electrical procurement simpler and more efficient.",
                    },
                    {
                        title: "Customer First",
                        body: "We understand our customers’ specific requirements and provide reliable, cost-effective electrical solutions that meet their business needs.",
                    },
                    {
                        title: "Responsibility & Commitment",
                        body: "We take ownership of every order, from enquiry to delivery, ensuring clear communication, dependable service, and responsive support.",
                    },
                    {
                        title: "Long-Term Partnerships",
                        body: "We build lasting relationships with our customers through mutual trust, consistent quality, and shared growth.",
                    },
                ]),
            }
        ),
        section("future", "The future", [EYEBROW, HEADING, area("body", "Text", { rows: 10 })], {
            eyebrow: "The Future",
            heading: "Building for Tomorrow",
            body: "As technology advances and customer needs evolve, Sundaram Electricals continues to invest in ready stock of high-quality electrical products, stronger supply networks, and technical expertise to make procurement simpler, faster, and more reliable.\n\nWe are expanding into new product categories and strengthening our sourcing capabilities to supply electrical products from international brands that meet our customers’ specific requirements.\n\nWith a continued focus on innovation, trusted partnerships, and continuous improvement, we are committed to powering businesses today and supporting their growth tomorrow.",
        }),
    ],
};

const CONTACT = {
    id: "contact",
    name: "Contact us",
    path: "/contactus",
    sections: [
        section(
            "form",
            "Contact form",
            [HEADING, text("sentHeading", "Heading after sending"), area("sentBody", "Text after sending")],
            {
                heading: "Contact Us",
                sentHeading: "Message Sent!",
                sentBody:
                    "Thank you for contacting Sundaram Electronics. We will get back to you shortly.",
            }
        ),
    ],
};

export const LISTS = {
    products: {
        name: "Products",
        singular: "product",
        titleKey: "title",
        imageKey: "image",
        usedOn: "Shown in the Products section of the home page, in this order.",
        fields: [
            text("title", "Product name", { required: true }),
            image("image", "Product image"),
            image("logo", "Brand logo"),
        ],
    },
    clients: {
        name: "Client logos",
        singular: "logo",
        titleKey: "title",
        imageKey: "image",
        usedOn: "Shown in the moving logo strips on the home page, in this order.",
        fields: [
            text("title", "Company name", { required: true }),
            image("image", "Logo"),
        ],
    },
    team: {
        name: "Team",
        singular: "person",
        titleKey: "title",
        subtitleKey: "role",
        imageKey: "image",
        usedOn: "Shown in the Our team section of the About us page.",
        fields: [
            text("title", "Name", { required: true }),
            text("role", "Role"),
            image("image", "Photo"),
            area("body", "Short introduction"),
        ],
    },
};

const CLIENTS = [
    ["AM/NS India", "/amnsindia.png"],
    ["Ashapura Group", "/ashapura.png"],
    ["AWL", "/awl.png"],
    ["BFCL", "/bfcl.png"],
    ["Bhuj Polymers", "/bhujpolymers.png"],
    ["BN Group", "/bngroup.png"],
    ["DEE", "/dee.png"],
    ["Friends Group", "/friendsgroup.png"],
    ["Gallantt", "/gallantt.jpeg"],
    ["Gokul Agro", "/gokul.png"],
    ["Jaquar", "/jaquar.png"],
    ["Jindal Saw", "/jindalsaw.png"],
    ["Oswal", "/oswal.png"],
    ["Patanjali", "/pantanjali.png"],
    ["Podar", "/podar.png"],
    ["Ratnamani", "/ratnamani.png"],
    ["Ratnamani Finow", "/ratnamani finow.png"],
    ["Shree Renuka Sugars", "/shreerenuka.png"],
    ["Shreeyam", "/shreeyam.png"],
    ["Shridutt", "/shridutt.png"],
    ["UltraTech", "/ultratech.png"],
    ["Venus", "/venus.png"],
    ["Welspun Group", "/welspun.png"],
];

const PRODUCTS = [
    ["Control Panels", "/controlpanel-image.webp", "/controlpanel-logo.webp"],
    ["Digital Multimeters", "/digitalmultimeter-image.webp", "/digitalmultimeter-logo.webp"],
    ["Industrial Fans", "/industrialfan-image.webp", "/industrialfan-logo.webp"],
    ["Lighting", "/lighting-image.png", "/lighting-logo.webp"],
    ["MCB & Switchgear", "/mcb-image.webp", "/mcb-logo.webp"],
    ["Racold & Bajaj", "/racoldbajaj-image.webp", "/racoldbajaj-logo.webp"],
    ["Werma & Autonics", "/wermaAutonics-image.png", "/wermaAutonics-logo.png"],
    ["Wires & Cables", "/wirecables-image.webp", "/wirecables-logo.webp"],
];

export const SETTINGS_GROUPS = [
    {
        title: "Contact details",
        fields: [
            text("email", "Email", { inputType: "email" }),
            text("whatsapp", "WhatsApp number", { inputType: "tel" }),
            text("phone1", "First phone number", { inputType: "tel" }),
            text("phone1Name", "Name for first number"),
            text("phone2", "Second phone number", { inputType: "tel" }),
            text("phone2Name", "Name for second number"),
            area("address", "Office address", { wide: true }),
        ],
    },
    {
        title: "Social links",
        fields: [
            text("linkedin", "LinkedIn", { inputType: "url", wide: true }),
            text("instagram", "Instagram", { inputType: "url", wide: true }),
        ],
    },
    {
        title: "Footer",
        fields: [
            area("tagline", "Tagline", { wide: true }),
            text("copyright", "Copyright line", { wide: true }),
            text("msme", "MSME number"),
            text("gst", "GST number"),
        ],
    },
    {
        title: "Logo",
        fields: [image("logo", "Website logo", { wide: true })],
    },
];

export const INITIAL_CONTENT = {
    pages: { home: HOME, about: ABOUT, contact: CONTACT },
    lists: {
        products: withIds(
            "product",
            PRODUCTS.map(([title, img, logo]) => ({ title, image: img, logo }))
        ),
        clients: withIds(
            "client",
            CLIENTS.map(([title, img]) => ({ title, image: img }))
        ),
        team: withIds("person", [
            {
                title: "Dhirendra G. Sanklecha",
                role: "Founder",
                image: "/founder-1.jpg",
                body: "Leading Sundaram Electronics with a focus on precision manufacturing, long-term industrial partnerships, and dependable engineering quality.",
            },
            {
                title: "Kamalkishor G Sanklecha",
                role: "Founder",
                image: "/founder-2.jpg",
                body: "Driving operational excellence, modern production systems, and continuous innovation across BLDC fans, switchgear, and control panels.",
            },
        ]),
    },
    settings: {
        email: "sales@sundaramelectricals.com",
        whatsapp: "+91 90810 12200",
        phone1: "+91 98252 29303",
        phone1Name: "Mr Dhirendra G Sanklecha",
        phone2: "+91 99794 47944",
        phone2Name: "Mr Hardik K Sanklecha",
        address:
            "Plot No: 255, opp. PGVCL office, Sector 1A, Gandhidham, Gujarat 370201",
        linkedin: "https://www.linkedin.com/company/sundaram-electricals/",
        instagram: "https://www.instagram.com/sundaramelectrical/",
        tagline:
            "Local expertise, lasting partnerships. Delivering assurance you can rely on.",
        copyright: "© 2026 Sundaram Electronics. All rights reserved.",
        msme: "UDYAM-GJ-13-0003458",
        gst: "24CFSPS0285L1ZR",
        logo: "/logo.png",
    },
};

export const ENQUIRY_STATUSES = ["New", "In progress", "Closed"];

// Invented examples so the enquiries screen can be reviewed. Replace with real
// form submissions once the forms are connected.
export const SAMPLE_ENQUIRIES = [
    {
        id: "sample-1",
        name: "Sample customer 1",
        company: "Sample company",
        email: "customer1@example.com",
        phone: "00000 00001",
        type: "Industrial Procurement",
        source: "Home page form",
        message:
            "This is where the customer's message will appear. For example, a request for a quote on MCBs and control panels.",
        status: "New",
    },
    {
        id: "sample-2",
        name: "Sample customer 2",
        company: "",
        email: "customer2@example.com",
        phone: "",
        type: "",
        source: "Contact page form",
        message:
            "The contact page form only asks for a name, email and message, so the other details stay empty.",
        status: "In progress",
    },
    {
        id: "sample-3",
        name: "Sample customer 3",
        company: "Sample company",
        email: "customer3@example.com",
        phone: "00000 00003",
        type: "Residential Infrastructure",
        source: "Home page form",
        message: "An enquiry that has been answered and closed.",
        status: "Closed",
    },
];
