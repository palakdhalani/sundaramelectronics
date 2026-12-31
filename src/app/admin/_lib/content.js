// Every page, section and field that can be edited, with its starting content.
// Saved edits live in MongoDB and are laid over this (see src/lib/content.js).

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

// What a web address may look like. Anything else is not saved.
const URL_FORMAT = {
    pattern: /^https?:\/\//i,
    message: "Not saved like this. Start the address with https://",
};
const LINK_FORMAT = {
    pattern: /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i,
    message: "Not saved like this. Start with / for a page on this site, or with https://",
};
const url = (key, label, extra) =>
    text(key, label, { inputType: "url", format: URL_FORMAT, ...extra });

export const isValid = ({ format }, value) =>
    !format || !value?.trim() || format.pattern.test(value.trim());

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
            ],
            {
                heading: "Procurement & Sourcing",
                words: "Simplified., Optimized., Streamlined.",
                tagline: "Keeping India's businesses running since 1978",
                note: "Industrial · Commercial Infrastructure · Residential Infrastructure",
            }
        ),
        section(
            "intro",
            "About intro",
            [
                EYEBROW,
                HEADING,
                BODY,
                area("highlights", "Highlights", { hint: "One per line.", rows: 6 }),
                text("button", "Button text"),
                text("years", "Years of experience", { hint: "Number on the maroon badge." }),
            ],
            {
                eyebrow: "About Friends Group",
                heading: "Building Industries. Enabling Economies.",
                body: "Founded in 1980 at Kandla Port, Friends Group began its journey with a clear commitment to reliability, ethics, and operational excellence. What started as a port-centric services enterprise has evolved into a diversified business group with a strong industrial foundation.",
                highlights:
                    "Diversified Operations\nRegional Expertise\nAsset-Backed Infrastructure\nGlobal Market Reach\nStrategic Port Presence\nConsistent Performance",
                button: "Discover More About Friends Group",
                years: "40",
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
                        image: "/INDUSTRIAL SUPPLIER SUNDARAM ELECTRICALS.png",
                    },
                    {
                        title: "Commercial Infrastructure",
                        body: "Enabling infrastructure, electrical and energy projects through integrated procurement solutions for every stage of project execution.",
                        image: "/COMMERCIAL.png",
                    },
                    {
                        title: "Residential Infrastructure",
                        body: "Supporting India’s residential solar ecosystem through simplified procurement, reliable availability and fulfilment built for speed and scalability.",
                        image: "/RESIDENCE.png",
                    },
                ]),
            }
        ),
        section(
            "clients",
            "Our Manufacturing",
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
            "Our Expertise",
            [EYEBROW, HEADING, BODY],
            {
                eyebrow: "Authorised Dealer",
                heading: "Our Expertise Includes",
                body: "Ensuring reliability and durability by integrating world-class components from these industry-leading brands.",
            },
            { managedIn: "expertise" }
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
            [
                area("heading", "Heading", {
                    hint: "Each line here is one line on the page. The last one is maroon.",
                    rows: 5,
                }),
                BODY,
                text("watermark", "Large background text"),
            ],
            {
                heading: "Keeping\nIndustries\nPowered and\nBusinesses\nMoving.",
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
                    text("year", "Year (optional)"),
                    ...TITLE_BODY,
                ]),
            ],
            {
                heading: "About Sundaram",
                items: withIds("chapter", [
                    {
                        label: "Foundation",
                        year: "2001",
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

// Home page sections with a screen of their own, under Home in the admin menu
export const HOME_SCREENS = [
    { id: "clients", name: "Our Manufacturing", path: "/#clients" },
    { id: "expertise", name: "Our Expertise", path: "/#expertise" },
    { id: "footer", name: "Footer", path: "/#contact" },
];

// Where a list is edited: on the screen of its section, or on its own screen
export const listHref = (id) =>
    HOME_SCREENS.some((screen) => screen.id === id)
        ? `/admin/pages/home/${id}`
        : `/admin/lists/${id}`;

const LOGO_FIELDS = [
    text("title", "Company name", { required: true }),
    image("image", "Logo"),
    {
        key: "size",
        label: "Size on the website",
        type: "select",
        options: [
            { value: "normal", label: "Normal" },
            { value: "small", label: "Small" },
            { value: "large", label: "Large" },
            { value: "xl", label: "Extra large" },
        ],
    },
];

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
    categories: {
        name: "Product categories",
        singular: "category",
        titleKey: "title",
        imageKey: "image",
        usedOn: "Shown on the Product Categories page, in this order. Edit a category to add the products inside it.",
        fields: [
            text("title", "Category name", { required: true }),
            image("image", "Image"),
            list("items", "Products in this category", "product", [
                text("title", "Product name", {
                    hint: "A product without a name is not shown on the website.",
                }),
                text("brand", "Brand"),
                image("image", "Product image"),
                text("sku", "SKU"),
                text("mfgSku", "Mfg SKU"),
                area("specs", "Specifications", {
                    hint: "One per line, such as Size: 1.5 sqmm. The first four are also shown at the top as Key Attributes.",
                    rows: 8,
                }),
                area("body", "Product details", {
                    hint: "Text for the Product Details tab. Leave empty to hide the tab.",
                }),
                text("datasheet", "Datasheet link", {
                    format: LINK_FORMAT,
                    hint: "Address of the PDF, such as a Google Drive link. Leave empty to hide the button.",
                }),
                text("group", "Same product in other brands", {
                    hint: "Give the same name here to products that differ only by brand, such as 1.5 sqmm wire. Each page then links to the other brands.",
                }),
            ]),
        ],
    },
    clients: {
        name: "Partner logos",
        singular: "logo",
        titleKey: "title",
        imageKey: "image",
        usedOn: "Shown in the moving strip of Our Manufacturing, in this order.",
        fields: LOGO_FIELDS,
    },
    expertise: {
        name: "Expertise logos",
        singular: "logo",
        titleKey: "title",
        imageKey: "image",
        usedOn: "Shown in the moving strip of Our Expertise, in this order.",
        fields: LOGO_FIELDS,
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

const LOGOS = [
    ["AM/NS India", "/amnsindia.png"],
    ["Ashapura Group", "/ashapura.png", "large"],
    ["AWL", "/awl.png"],
    ["BFCL", "/bfcl.png", "large"],
    ["Bhuj Polymers", "/bhujpolymers.png", "large"],
    ["BN Group", "/bngroup.png"],
    ["DEE", "/dee.png"],
    ["Friends Group", "/friendsgroup.png"],
    ["Gallantt", "/gallantt.jpeg", "small"],
    ["Gokul Agro", "/gokul.png"],
    ["Jaquar", "/jaquar.png"],
    ["Jindal Saw", "/jindalsaw.png", "large"],
    ["Oswal", "/oswal.png"],
    ["Patanjali", "/pantanjali.png"],
    ["Podar", "/podar.png"],
    ["Ratnamani", "/ratnamani.png", "large"],
    ["Ratnamani Finow", "/ratnamani finow.png", "xl"],
    ["Shree Renuka Sugars", "/shreerenuka.png"],
    ["Shreeyam", "/shreeyam.png"],
    ["Shridutt", "/shridutt.png"],
    ["UltraTech", "/ultratech.png"],
    ["Venus", "/venus.png"],
    ["Welspun Group", "/welspun.png", "large"],
];

const logos = (prefix) =>
    withIds(
        prefix,
        LOGOS.map(([title, img, size = "normal"]) => ({ title, image: img, size }))
    );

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

const footerLinks = (key, label) =>
    list(key, label, "link", [
        text("label", "Link text"),
        text("href", "Opens", {
            format: LINK_FORMAT,
            hint: "A page on this site, such as /contactus, or a full https:// address.",
        }),
    ]);

// Groups marked "footer" are edited on the Footer screen only. That screen also
// shows the shared groups, without the fields the footer does not use.
const CATEGORIES = [
    ["Cables & Wires", "cable-wire"],
    ["Professional Lighting", "professional-lighting"],
    ["FLP Products", "flp-products"],
    ["LT Switchgear", "lt-switchgear"],
    ["Industrial Fans", "industrial-fans"],
    ["LED Drivers", "led-drivers"],
    ["Switches & Accessories", "switches-accessories"],
    ["LT Panels", "lt-panels"],
    ["Earthing", "earthing"],
    ["Domestic Fans", "domestic-fans"],
    ["Lugs & Glands", "lugs-glands"],
    ["Cable Ties", "cable-ties"],
    ["Cable Trays", "cable-trays"],
    ["Motors", "motors"],
    ["Conduit Pipes & Metal RCOM GI", "conduit-pipes"],
    ["Testing Instruments", "testing-instruments"],
    ["Architectural Lighting", "architectural-lighting"],
    ["General Maintenance Electrical Products", "general-maintenance"],
    ["Safety Projector Lights", "safety-projector-lights"],
    ["ELV", "elv"],
    ["Solar", "solar"],
    ["Industrial Smart Glasses", "smart-glasses"],
    ["Complete IT Products & Technology Solutions", "it-products"],
];

// Starting products, by the category's image name
const CATEGORY_ITEMS = {
    "domestic-fans": [
        ["Standard Ceiling Fan", "/standard celing fans.jpeg", "Number of Blades: 3\nColor: Brown"],
        ["Decorative Ceiling Fan", "/celing decorative fans.jpeg", "Number of Blades: 3\nColor: Blue"],
        [
            "Premium Ceiling Fan",
            "/premuim celing fans.png",
            "Number of Blades: 4\nColor: Copper Brown\nLight: With lights",
        ],
    ].map(([title, img, specs]) => ({
        title,
        brand: "Sundaram",
        image: img,
        specs: `Product Type: Ceiling Fan\n${specs}`,
    })),
};

export const SETTINGS_GROUPS = [
    {
        title: "Contact details",
        fields: [
            text("email", "Email", { inputType: "email" }),
            text("whatsapp", "WhatsApp number", { inputType: "tel", notInFooter: true }),
            text("phone1", "First phone number", { inputType: "tel" }),
            text("phone1Name", "Name for first number"),
            text("phone2", "Second phone number", { inputType: "tel" }),
            text("phone2Name", "Name for second number"),
            area("address", "Office address", { wide: true, notInFooter: true }),
        ],
    },
    {
        title: "Social links",
        fields: [
            url("linkedin", "LinkedIn", { wide: true }),
            url("instagram", "Instagram", { wide: true }),
            url("maps", "Google Maps", { wide: true }),
        ],
    },
    {
        title: "Product page boxes",
        fields: [
            ["promiseGst", "GST box"],
            ["promiseReplacement", "Replacement box"],
            ["promiseOriginal", "Original products box"],
            ["promiseWarranty", "Warranty box"],
        ].map(([key, label]) =>
            text(key, label, { notInFooter: true, hint: "Leave empty to hide this box." })
        ),
    },
    {
        title: "Footer text",
        footer: true,
        fields: [
            area("tagline", "Tagline", { wide: true }),
            text("copyright", "Copyright line", { wide: true }),
            text("msme", "MSME number"),
            text("gst", "GST number"),
        ],
    },
    {
        title: "Footer links",
        footer: true,
        fields: [
            text("links1Title", "First column heading"),
            footerLinks("links1", "First column links"),
            text("links2Title", "Second column heading"),
            footerLinks("links2", "Second column links"),
        ].map((field) => ({ ...field, wide: true })),
    },
];

export const INITIAL_CONTENT = {
    pages: { home: HOME, about: ABOUT, contact: CONTACT },
    lists: {
        products: withIds(
            "product",
            PRODUCTS.map(([title, img, logo]) => ({ title, image: img, logo }))
        ),
        categories: withIds(
            "category",
            CATEGORIES.map(([title, file]) => ({
                title,
                image: `/categories/${file}.png`,
                items: withIds(file, CATEGORY_ITEMS[file] ?? []),
            }))
        ),
        clients: logos("client"),
        expertise: logos("expertise"),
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
        maps: "https://maps.app.goo.gl/sPzs3ob6yCWRWisM9?g_st=ic",
        promiseGst: "GST Invoice",
        promiseReplacement: "",
        promiseOriginal: "100% Original Products",
        promiseWarranty: "Warranty as per brand",
        tagline:
            "Local expertise, lasting partnerships. Delivering assurance you can rely on.",
        copyright: "© 2026 Sundaram Electronics. All rights reserved.",
        msme: "UDYAM-GJ-13-0003458",
        gst: "24CFSPS0285L1ZR",
        links1Title: "About Us",
        links1: withIds("link1", [
            { label: "Our Story", href: "/aboutuspage" },
            { label: "Our Team", href: "/aboutuspage#founders-title" },
            { label: "Core Values", href: "/aboutuspage#values-title" },
            { label: "Contact Us", href: "/contactus" },
        ]),
        links2Title: "Information",
        links2: withIds("link2", [
            { label: "Home", href: "/" },
            { label: "Products", href: "/#products" },
            { label: "Business Segments", href: "/#business-segments" },
            { label: "Our Clients", href: "/#clients" },
        ]),
    },
};

export const ENQUIRY_STATUSES = ["New", "In progress", "Closed"];
