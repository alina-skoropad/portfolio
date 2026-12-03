export type GalleryImage = {
  src: string;
  alt: string;
  className?: string;
  figcaption?: string;
};

export type GalleryContentBlock =
  | ({type: "image"} & GalleryImage)
  | {type: "text"; heading: string; text: string}
  | {type: "note"; text: string}
  | {type: "carousel"; images?: GalleryImage[]};

export type ProjectData = {
  id: string;
  imageUrl: string;
  tags: string[];
  title: string;
  description: string;
  process: string;
  role: string;
  contribution: {items: string[]};
  timeline: string;
  galleryImages?: GalleryImage[];
  galleryContent?: GalleryContentBlock[];
  additionalImages?: GalleryImage[];
  additionalPosition?: number;
  link?: string;
  colorClass?: string;
  button?: string;
};

export const ProjectsList: ProjectData[] = [
  {
    id: "gvn-app",
    imageUrl: "/images/projects/gvn-app/project-hero",
    tags: ["Design", "App"],
    title: "GVN Supplement Tracker Mobile App",
    description: "A mobile app concept that turns a daily supplement routine into a simple, trackable habit.",
    process: "GVN is a supplement brand with an online store. This was a concept for a companion app, proposed to the client. Customers build a personal supplement list by scanning bottles, follow a daily schedule with reminders, log how they feel, and explore programs built around health goals. The project started with a user flow and screen requirements. I turned them into a mobile UI in Figma, deciding layout, hierarchy and interactions for every screen. Only the key screens are shown here.",
    role: "UI and screen level UX design.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Starting from the flow",
        text: "I went through the flow to find the moments that matter most: adding a product, taking it, and checking progress. Those screens got the most attention.",
      },
      {
        type: "image",
        src: "/images/projects/gvn-app/project-mockup1",
        alt: "Supplement tracking flow and app screens",
      },
      {
        type: "text",
        heading: "A UI kit to learn with",
        text: "I built a small UI kit in Figma, with icons and color rules, to learn the tool and keep every screen consistent. Color carries meaning only where it helps: yellow for morning, blue for evening, red for symptoms.",
      },
      {
        type: "image",
        src: "/images/projects/gvn-app/project-mockup5",
        alt: "GVN app icon and color system",
      },
      {
        type: "text",
        heading: "Making daily actions fast",
        text: "The things people do every day need to be quick. Large tap targets, one tap check offs, and a bottom sheet for settings instead of a new screen.",
      },
      {
        type: "image",
        src: "/images/projects/gvn-app/project-mockup3",
        alt: "GVN app programs",
      },
      {
        type: "image",
        src: "/images/projects/gvn-app/project-mockup4",
        alt: "GVN app screen details",
      },
      {
        type: "text",
        heading: "Keeping it calm",
        text: "White cards on a soft green background, clear hierarchy, and plenty of space. The app is about wellness, so the interface should not feel busy.",
      },
      {
        type: "image",
        src: "/images/projects/gvn-app/project-mockup2",
        alt: "Four GVN supplement app screens",
      },
      {type: "carousel"},
      {
        type: "image",
        src: "/images/projects/gvn-app/project-mockup6",
        alt: "GVN login, profile and symptoms screens",
      },
    ],
    additionalImages: [
      {src: "/images/projects/gvn-app/img-1", alt: "GVN schedule"},
      {src: "/images/projects/gvn-app/img-2", alt: "GVN supplement app screen"},
      {src: "/images/projects/gvn-app/img-3", alt: "GVN Brain Fog program screen"},
    ],
    timeline: "2025",
  },
  {
    id: "gvn",
    imageUrl: "/images/projects/gvn/project-hero",
    tags: ["Design", "Code", "Web", "B2C", "E-commerce", "Marketing"],
    title: "Green Valley Naturals",
    description: "A supplement brand’s online store that grew stage by stage — from blog redesign to full e-commerce.",
    process: "GVN is a supplement brand with an online store. Over two years it was my main project. I started with the blog, then redesigned the main website, created landing pages for the new packaging, and built marketing materials around the same visual system. I both designed and coded most of it.",
    role: "Web design, HTML/CSS development, marketing assets and ongoing support.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Redesigning the store",
        text: "The main site needed a clearer structure. On product pages I put the choice between one-time purchase and multi-month bundles first, then broke the dense information (ingredients, FAQ, reviews) into clear sections.",
      },
      {type: "image", src: "/images/projects/gvn/project-mockup4", alt: "GVN product page with purchase options"},
      {type: "image", src: "/images/projects/gvn/project-mockup5", alt: "GVN blog article and product page"},
      {
        type: "text",
        heading: "Mobile-first UX patterns",
        text: "Every layout started on a small screen and then scaled up. On mobile, search stays in the header, category tags scroll horizontally, and long content collapses into expandable blocks so the page never feels endless.",
      },
      {type: "image", src: "/images/projects/gvn/project-mockup2", alt: "GVN mobile storefront screens"},
      {type: "image", src: "/images/projects/gvn/project-mockup3", alt: "GVN mobile product and category screens"},
      {type: "image", src: "/images/projects/gvn/project-mockup1", alt: "GVN mobile home page"},
      {
        type: "text",
        heading: "Landing pages for the new packaging",
        text: "When the bottles changed, the landings had to stand apart from the main store. I used a darker palette and put the new packaging front and centre so the update felt intentional.",
      },
      {
        type: "image",
        src: "/images/projects/gvn/project-mockup6",
        alt: "Product landing page",
      },
      {
        type: "image",
        src: "/images/projects/gvn/project-mockup7",
        alt: "Product landing pages",
      },
      {
        type: "text",
        heading: "Keeping the brand consistent outside the site",
        text: "Instead of treating marketing materials as separate pieces, I built them on the same visual system as the store — same greens, same product shots, same tone. This way the brand doesn’t fracture when it leaves the website.",
      },
      {type: "image", src: "/images/projects/gvn/project-mockup8", alt: "GVN promotional banners", figcaption: "Promotional banners"},
      {type: "image", src: "/images/projects/gvn/project-mockup10", alt: "GVN email templates", figcaption: "Email templates"},
      {type: "image", src: "/images/projects/gvn/project-mockup9", alt: "GVN bottle survey", figcaption: "Bottle survey"},
      {
        type: "carousel",
        images: [
          {src: "/images/projects/gvn/img-2", alt: "GVN mobile storefront screens"},
          {src: "/images/projects/gvn/img-3", alt: "GVN mobile article page"},
          {src: "/images/projects/gvn/img-1", alt: "GVN Medical Advisory Board page"},
        ],
      },
    ],
    timeline: "2024 – 2025",
    link: "https://greenvalleynaturals.com/",
    colorClass: "project__link--gvn-green",
    button: "Visit Website",
  },
  {
    id: "bam",
    imageUrl: "/images/projects/bam/img-2",
    tags: ["Design", "Code", "Web", "B2B"],
    title: "BAM Broadband",
    description: "A broadband provider website redesigned after two brands merged into one.",
    process: "Two separate brands were running almost identical websites. When they merged into BAM, I received a new brandbook and redesigned the site around it. The client defined the required pages and key content. I handled the structure, visual system, UI patterns, graphics and coding, then supported the site for about a year.",
    role: "Web design, HTML/CSS development and ongoing support.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Translating the brandbook into a digital system",
        text: "The brandbook gave colours and tone. I turned it into a practical system for the site: a set of illustrations, icons and UI components that could be reused across pages without looking generic or repetitive.",
      },
      {
        type: "image",
        src: "/images/projects/bam/project-mockup1",
        alt: "BAM brand graphics, illustrations and icon set",
      },
      {
        type: "text",
        heading: "Restructuring the information",
        text: "The client listed the pages and content. I decided how to group the services and present the plans so the differences were obvious at a glance, and made the “check availability” path the clearest action on the site.",
      },
      {
        type: "image",
        src: "/images/projects/bam/project-mockup2",
        alt: "BAM address check and speed plans in the website hero",
      },
      {
        type: "image",
        src: "/images/projects/bam/project-mockup6",
        alt: "BAM desktop website with internet speed plan comparison cards",
      },
      {
        type: "text",
        heading: "Designing for real usage",
        text: "Most people look for internet on their phone. I designed the key flows (coverage check, plan comparison, contact) for small screens first, then adapted them to desktop.",
      },
      {
        type: "image",
        src: "/images/projects/bam/project-mockup3",
        alt: "BAM mobile website screens",
      },
      {
        type: "image",
        src: "/images/projects/bam/project-mockup4",
        alt: "BAM mobile website screens",
      },
      {
        type: "carousel",
        images: [
          {src: "/images/projects/bam/img-2", alt: "BAM broadband mobile website"},
          {src: "/images/projects/bam/img-1", alt: "BAM broadband mobile website"},
          {src: "/images/projects/bam/img-3", alt: "BAM broadband mobile website"},
        ],
      },
      {
        type: "image",
        src: "/images/projects/bam/project-mockup5",
        alt: "BAM referral, support and careers pages",
      },
      
    ],
    timeline: "2024",
    link: "https://www.bambroadband.com",
    colorClass: "project__link--bam-orange",
    button: "Visit Website",
  },
 {
    id: "mba",
    imageUrl: "/images/projects/mba/project-hero",
    tags: ["Design", "Code", "Web", "B2C", "Marketing"],
    title: "Military Benefit Association",
    description: "A redesigned website for a nonprofit that provides benefits to service members, veterans and their families.",
    process: "I started by coding the site from a provided layout. Later, I led its full redesign and rebuild, while also creating emails, booklets, and blog content over several years of ongoing support.",
    role: "Web design, HTML/CSS development, email, print design and long-term support.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Rebuilding for clarity",
        text: "The earlier version had grown dense over time. In the redesign, I simplified the navigation, opened up the page spacing and made primary actions like checking eligibility and applying much easier to spot.",
      },
      {type: "image", src: "/images/projects/mba/project-mockup1", alt: "Military Benefit Association website redesign"},
      {type: "image", src: "/images/projects/mba/project-mockup7", alt: "Military Benefit Association email campaign"},
      {
        type: "text",
        heading: "Structuring insurance and benefit plans",
        text: "Members choose from different life insurance plans and support programs. I broke complex policy details into scannable cards, clear comparison blocks and step-by-step pages so visitors can find the right coverage without digging through dense text.",
      },
      {type: "image", src: "/images/projects/mba/project-mockup2", alt: "Military Benefit Association website screens"},
      {type: "image", src: "/images/projects/mba/project-mockup3", alt: "Military Benefit Association benefits pages"},
      {type: "image", src: "/images/projects/mba/project-mockup5", alt: "Military Benefit Association website screens"},
      {
        type: "carousel",
        images: [
          {src: "/images/projects/mba/img-2", alt: "Military Benefit Association mobile website"},
          {src: "/images/projects/mba/img-3", alt: "Military Benefit Association mobile website"},
          {src: "/images/projects/mba/img-1", alt: "Military Benefit Association website"},
          {src: "/images/projects/mba/project-mockup6", alt: "Military Benefit Association website screen"},
        ],
      },
      {
        type: "text",
        heading: "Emails, booklets and blog",
        text: "Alongside the site, I designed and coded responsive HTML emails, laid out print booklets for members and formatted blog articles, keeping the same typography and navy palette everywhere.",
      },
      {type: "image", src: "/images/projects/mba/project-mockup8", alt: "Military Benefit Association booklet and marketing materials"},
      {type: "image", src: "/images/projects/mba/project-mockup4", alt: "Military Benefit Association website pages"},
      {type: "image", src: "/images/projects/mba/project-mockup9", alt: "Military Benefit Association campaign materials"},
    ],
    timeline: "2020-2025",
    link: "https://militarybenefit.org",
    colorClass: "project__link--mba-dark-blue",
    button: "Visit Website",
  },
  {
    id: "kens",
    imageUrl: "/images/projects/kens/project-hero",
    tags: ["Design", "Code", "Web", "B2B"],
    title: "Ken's Foodservice Toolbox",
    description: "An internal B2B portal for product catalogs, spec sheets, marketing assets and recipes.",
    process: "Starting from a home screen design, I created the layouts for product catalogs, spec sheets, marketing assets, recipes and Excel builders. Reusing similar page structures kept a large set of screens consistent, and I handled the mobile views and HTML/CSS implementation myself.",
    role: "Web design and HTML/CSS development.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Growing from one screen into a full system",
        text: "Starting from the initial home screen style, I designed the remaining sections around repeatable patterns: side navigation, search, filters and product or asset grids.",
      },
      {type: "image", src: "/images/projects/kens/project-mockup1", alt: "Ken's Foodservice Toolbox desktop and mobile views"},
      {type: "image", src: "/images/projects/kens/project-mockup2", alt: "Ken's Foodservice Toolbox mobile dashboard and products"},
      {
        type: "text",
        heading: "Catalogs, spec sheets and Excel builders",
        text: "Many screens share familiar flows for browsing items, picking fields in modals, and generating Excel files or marketing assets. Keeping those patterns consistent made a large set of similar pages easier to use.",
      },
      {type: "image", src: "/images/projects/kens/project-mockup4", alt: "Ken's Foodservice Toolbox branded product and packaging POS"},
      {type: "image", src: "/images/projects/kens/project-mockup5", alt: "Ken's Foodservice Toolbox product Excel builder"},
      {type: "image", src: "/images/projects/kens/project-mockup6", alt: "Ken's Foodservice Toolbox recent launches and selection modals"},
      {
        type: "text",
        heading: "Mobile layouts and HTML/CSS",
        text: "I designed the mobile views from scratch so lists, filters and export modals work well on phones, and built the front end in HTML and CSS.",
      },
      {type: "image", src: "/images/projects/kens/project-mockup3", alt: "Ken's Foodservice Toolbox mobile Excel builder flow"},
      {
        type: "carousel",
        images: [
          {src: "/images/projects/kens/img-1", alt: "Ken's Foodservice Toolbox tablet and phone screens"},
          {src: "/images/projects/kens/img-2", alt: "Ken's Foodservice Toolbox sales solutions screen"},
          {src: "/images/projects/kens/img-3", alt: "Ken's Foodservice Toolbox mobile recipes screen"},
        ],
      },
    ],
    timeline: "2020-2021",
    link: "",
    colorClass: "",
    button: "",
  },
  {
    id: "jtv",
    imageUrl: "/images/projects/jtv/project-hero",
    tags: ["Design", "Code", "Web", "App", "B2B", "B2C", "Admin", "Branding"],
    title: "JaybirdTV",
    description: "A white-label live and on-demand streaming platform designed for TV, tablet, mobile and web.",
    process: "JaybirdTV needed a brand look rooted in our company Jaybird yet flexible enough to adapt to other station brands, along with a unified interface across living room TVs, touch devices and desktop views, plus an admin panel for managing content. I designed the logo, color system, cross-platform UI/UX and admin screens, then built the front-end layouts in HTML and CSS.",
    role: "Branding, UI/UX design across TV, tablet, mobile and web, HTML/CSS development.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "A flexible brand system across screens",
        text: "I designed the logo and visual system to fit our company Jaybird while keeping the surfaces light and neutral with a green accent, so the layout could easily adapt to different client brands without losing structure.",
      },
      {
        type: "image",
        src: "/images/projects/jtv/project-mockup5",
        alt: "JaybirdTV home screen with live channels and top news",
      },
      {
        type: "carousel",
        images: [
          {src: "/images/projects/jtv/img-2", alt: "JaybirdTV on tablet and mobile"},
          {src: "/images/projects/jtv/img-3", alt: "JaybirdTV tablet app screen"},
          {src: "/images/projects/jtv/img-1", alt: "JaybirdTV on a living room TV"},
        ],
      },
      {
        type: "text",
        heading: "Remote-friendly TV search and settings",
        text: "On TV, typing with a remote takes longer, so search pairs an on-screen grid of letters and numbers with instant results and match counts. Settings keep options like closed captioning and account controls easy to switch between.",
      },
      {
        type: "image",
        src: "/images/projects/jtv/project-mockup7",
        alt: "JaybirdTV TV search screen with on-screen keypad and results",
      },
      {
        type: "image",
        src: "/images/projects/jtv/project-mockup6",
        alt: "JaybirdTV settings screen with closed captioning toggle",
      },
      {
        type: "text",
        heading: "Adapting to mobile and tablet",
        text: "On smaller touch screens, the same live streams, news and search stay close to hand, with a bottom tab bar on mobile for quick switching between Home, Search and Settings.",
      },
      {
        type: "image",
        src: "/images/projects/jtv/project-mockup1",
        alt: "JaybirdTV mobile app screen showing news and live sports",
      },
      {
        type: "image",
        src: "/images/projects/jtv/project-mockup2",
        alt: "JaybirdTV mobile screens for home, search and settings",
      },
      {
        type: "image",
        src: "/images/projects/jtv/project-mockup3",
        alt: "JaybirdTV tablet and account screens",
      },
      {
        type: "text",
        heading: "Admin panel and white-label reskinning",
        text: "Station operators use the admin panel to manage users, tags, categories and media assets through clean tables and slide-over panels. The same platform and admin system can switch to dark navy and red accents for another brand.",
      },
      {
        type: "image",
        src: "/images/projects/jtv/project-mockup8",
        alt: "JaybirdTV admin panel showing user list and details drawer",
      },
      {
        type: "image",
        src: "/images/projects/jtv/project-mockup9",
        alt: "JaybirdTV admin screens for tags, categories and media",
      },
      {
        type: "image",
        src: "/images/projects/jtv/project-mockup10",
        alt: "White-label admin panel in dark navy and blue theme",
      },
      {
        type: "image",
        src: "/images/projects/jtv/project-mockup11",
        alt: "White-label TV and mobile apps in dark navy and red theme",
      },
    ],
    timeline: "2021",
    link: "https://www.jaybirdtv.com/",
    colorClass: "project__link--jtv-light-green",
    button: "Visit Website",
  },
  {
    id: "dohn",
    imageUrl: "/images/projects/dohn/project-hero",
    tags: ["Design", "Code", "Web", "B2B"],
    title: "Dohn Construction",
    description: "A redesigned website for a construction company, built to show its services and finished projects.",
    process: "Dohn Construction needed a refreshed website to modernize its online presence. Working from the existing site structure and an updated brand direction, I redesigned the full site and built it in HTML and CSS.",
    role: "Web design and HTML/CSS development.",
    contribution: {
      items: [],
    },
    galleryContent: [
       {
        type: "text",
        heading: "Leaving the white background",
        text: "The client wanted no white background, and a site that is simple and interesting at the same time. I used a light concrete texture, dark green headings and orange buttons, giving the pages an industrial feel while keeping them clean but stay clean.",
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup1",
        alt: "Dohn Construction responsive website",
      },
      {
        type: "text",
        heading: "Showing the work",
        text: "Finished projects are the best proof for a construction company, so the portfolio is a filterable grid of large photos, and every project has its own page with key facts and a gallery.",
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup5",
        alt: "Dohn Construction home, portfolio and project pages",
      },
      {
        type: "text",
        heading: "The same site on a phone",
        text: "On mobile, services open as a simple list, portfolio filters collapse into one button, and contact details stay near the top.",
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup2",
        alt: "Dohn Construction mobile screens",
      },
      {
        type: "carousel",
        images: [
          {src: "/images/projects/dohn/img-2", alt: "Dohn Construction on tablet and phone"},
          {src: "/images/projects/dohn/img-1", alt: "Dohn Construction mobile website"},
          {src: "/images/projects/dohn/img-3", alt: "Dohn Construction portfolio on a laptop"},
        ],
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup3",
        alt: "Dohn Construction mobile services and portfolio",
      },
      {
        type: "text",
        heading: "The people behind the company",
        text: "The team photos are black and white with orange line graphics added, so every portrait fits the brand colors.",
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup4",
        alt: "Dohn Construction team page",
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup6",
        alt: "Dohn Construction team portraits with graphics",
      },
    ],
    timeline: "2025",
    link: "https://www.dohnconstruction.com/",
    colorClass: "project__link--dohn-dark-green",
    button: "Visit Website",
  },
  {
    id: "locast",
    imageUrl: "/images/projects/locast/project-hero",
    tags: ["Design", "Smart TV", "Web", "App", "B2C", "Branding", "Marketing"],
    title: "Locast",
    description: "A streaming service for watching local TV channels across US markets.",
    process: "I started with a visual refresh, including a redrawn logo and color palette, and worked on screens across mobile, tablet, Smart TV and web as well as supporting pages, emails and cards. Here I focus on the parts I designed that stayed close to the original direction.",
    role: "Brand refresh, web and app UI/UX across mobile, tablet and Smart TV, emails and marketing assets.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Logo and color direction",
        text: "The refresh began with an updated logo mark and a straightforward palette of blue, dark surfaces and orange accents that carried across screens and materials.",
      },
      {type: "image", src: "/images/projects/locast/project-mockup1", alt: "Locast mobile app splash screen"},
      {type: "image", src: "/images/projects/locast/project-mockup2", alt: "Locast mobile channel list and show details"},
      {
        type: "text",
        heading: "TV guide, player and setup states",
        text: "I worked on views for the channel guide, show details and live player across phones, tablets, desktop and living room TVs, along with practical screens like city selection, device activation, location checks and error states.",
      },
      {type: "image", src: "/images/projects/locast/project-mockup3", alt: "Locast video player view"},
      {type: "image", src: "/images/projects/locast/project-mockup4", alt: "Locast tablet TV guide screen"},
      {type: "image", src: "/images/projects/locast/project-mockup5", alt: "Locast guide and player screens"},
      {type: "image", src: "/images/projects/locast/project-mockup6", alt: "Locast Smart TV guide screen"},
      {type: "image", src: "/images/projects/locast/project-mockup7", alt: "Locast activation, city selection and donation prompts"},
      {type: "image", src: "/images/projects/locast/project-mockup8", alt: "Locast location check and error state screens"},
      {type: "image", src: "/images/projects/locast/project-mockup9", alt: "Locast TV guide on a laptop screen"},
      {
        type: "carousel",
        images: [
          {src: "/images/projects/locast/img-1", alt: "Locast Smart TV screen in living room"},
          {src: "/images/projects/locast/img-2", alt: "Locast web guide on laptop"},
          {src: "/images/projects/locast/img-3", alt: "Locast tablet logo screen"},
        ],
      },
      {
        type: "text",
        heading: "Donations, emails and print cards",
        text: "Alongside the core guide and player screens, I designed donation and gift views, email templates and small promo cards in the same blue and orange visual system.",
      },
      {type: "image", src: "/images/projects/locast/project-mockup10", alt: "Locast gift and donation page"},
      {type: "image", src: "/images/projects/locast/project-mockup12", alt: "Locast email templates"},
      {type: "image", src: "/images/projects/locast/project-mockup13", alt: "Locast promo cards"},
    ],
    timeline: "2019-2021",
    link: "",
    colorClass: "",
    button: "",
  },
  {
    id: "locast-ops-dashboard",
    imageUrl: "/images/projects/locast-ops-dashboard/project-hero",
    tags: ["Design", "Code", "Web", "Dashboard", "Branding"],
    title: "Locast Ops Dashboard",
    description: "An internal real-time monitoring tool for the Locast ops team, providing live visibility into antenna status, broadcast health, and channel activity across all US markets.",
    process: "Designed from scratch as a standalone internal tool, built to give the ops team instant access to live status data across all monitored locations.",
    role: "UI/UX design and HTML/CSS implementation.",
    contribution: {
      items: ["Designed map-based dashboard showing antenna locations and signal status across 25+ US markets", "Built city-level detail panels with active channel counts, fatal error alerts, and station technical info", "Designed channel detail view with real-time status, technical specs, and user-reported problem graph", "Implemented HTML/CSS for the full dashboard"],
    },
    galleryImages: [
      {src: "/images/projects/locast-ops-dashboard/project-mockup1", alt: "Locast Ops Dashboard", figcaption: "Dashboard"},
      {src: "/images/projects/locast-ops-dashboard/project-mockup2", alt: "Locast Ops Dashboard Popups", figcaption: "Popups"},
      {src: "/images/projects/locast-ops-dashboard/project-mockup3", alt: "Locast Ops Channel Popup", figcaption: "Channel"},
    ],
    additionalImages: [
      {src: "/images/projects/locast-ops-dashboard/img-1", alt: "Locast Ops Dashboard"},
      {src: "/images/projects/locast-ops-dashboard/img-2", alt: "Locast Ops Dashboard"},
      {src: "/images/projects/locast-ops-dashboard/img-3", alt: "Locast Ops Dashboard"},
    ],
    timeline: "2020",
    additionalPosition: 1,
  },
  {
    id: "t2w",
    imageUrl: "/images/projects/t2w/project-hero",
    tags: ["Design", "Code", "Web", "App", "B2B", "Branding"],
    title: "Trades2Work",
    description: "Trades2Work needed a solution that simplifies time tracking and field workflows for construction trades, providing a unified interface for workers and managers.",
    process: "The project covered both the mobile app and a presentation website — designed in parallel to ensure the product and its public face felt like one cohesive system.",
    role: "UI/UX design for mobile app and web, branding, and HTML/CSS implementation.",
    contribution: {
      items: ["Designed UI/UX for the mobile app to streamline time tracking and field workflows", "Created a responsive presentation website to showcase the app and its key features", "Developed cohesive branding and visual assets for a unified product experience", "Implemented HTML/CSS for web layouts and interfaces"],
    },
    galleryImages: [
      {src: "/images/projects/t2w/project-mockup1", alt: "T2W Website / Mobile App", figcaption: "Website / Mobile App"},
      {src: "/images/projects/t2w/project-mockup2", alt: "T2W Mobile App Screens", figcaption: "Mobile App Screens"},
      {src: "/images/projects/t2w/project-mockup3", alt: "T2W Mobile App Screens", figcaption: "Mobile App Screens"},
      {src: "/images/projects/t2w/project-mockup4", alt: "T2W Mobile App Screens", figcaption: "Mobile App Screens"},
      {src: "/images/projects/t2w/project-mockup5", alt: "T2W Graphic Design", figcaption: "Graphic Design"},
      {src: "/images/projects/t2w/project-mockup6", alt: "T2W Desktop Screen", figcaption: "Desktop Screen"},
    ],
    additionalImages: [
      {src: "/images/projects/t2w/img-1", alt: "T2W Mobile App Screen"},
      {src: "/images/projects/t2w/img-2", alt: "T2W Mobile App Screen"},
      {src: "/images/projects/t2w/img-3", alt: "T2W Mobile App Screen"},
    ],
    timeline: "2021-2022",
    link: "https://www.youtube.com/watch?v=Dmw9NHjDQXs",
    colorClass: "project__link--t2w-dark-blue",
    additionalPosition: 1,
    button: "View Promo",
  },
];
