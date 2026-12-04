export type GalleryImage = {
  src: string;
  alt: string;
  className?: string;
  figcaption?: string;
};

export type GalleryContentBlock = ({type: "image"} & GalleryImage) | {type: "text"; heading: string; text: string} | {type: "note"; text: string} | {type: "carousel"; images?: GalleryImage[]};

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
    process: "GVN is a supplement brand with an online store. This was a concept for a companion app proposed to the client, where customers build a personal supplement list by scanning bottles, follow a daily schedule with reminders, log how they feel and explore goal-based programs. Starting from the user flow and screen requirements, I designed the mobile UI in Figma and shaped layout, hierarchy and interactions across the key screens.",
    role: "UI and screen level UX design.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Starting from the flow",
        text: "I mapped the flow around the moments that matter most: adding a product, taking it and checking progress, putting the main design effort into those screens.",
      },
      {
        type: "image",
        src: "/images/projects/gvn-app/project-mockup1",
        alt: "Supplement tracking flow and app screens",
      },
      {
        type: "text",
        heading: "A UI kit to learn with",
        text: "I built a small UI kit in Figma with icons and color rules to learn the tool and keep screens consistent. Color carries meaning only where it helps: yellow for morning, blue for evening, red for symptoms.",
      },
      {
        type: "image",
        src: "/images/projects/gvn-app/project-mockup5",
        alt: "GVN app icon and color system",
      },
      {
        type: "text",
        heading: "Making daily actions fast",
        text: "For everyday routines, I used large tap targets, one-tap check-offs and a bottom sheet for settings instead of pushing users into a separate screen.",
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
        text: "White cards sit on a soft green background with clear hierarchy and generous spacing so the interface stays quiet and easy to scan.",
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
    description: "A supplement brand's online store that grew stage by stage, from blog redesign to full e-commerce.",
    process: "GVN is a supplement brand with an online store and my main project over two years. I started with the blog, redesigned the main site, built landing pages for updated packaging and kept marketing materials aligned with the same visual system, designing and coding most of it myself.",
    role: "Web design, HTML/CSS development, marketing assets and ongoing support.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Redesigning the store",
        text: "On product pages I put the choice between one-time purchase and multi-month bundles upfront, then split dense details like ingredients, FAQ and reviews into structured sections.",
      },
      {type: "image", src: "/images/projects/gvn/project-mockup4", alt: "GVN product page with purchase options"},
      {type: "image", src: "/images/projects/gvn/project-mockup5", alt: "GVN blog article and product page"},
      {
        type: "text",
        heading: "Mobile-first UX patterns",
        text: "I started each layout on a small screen and scaled up: search stays in the header, category tags scroll horizontally and long sections collapse into expandable blocks.",
      },
      {type: "image", src: "/images/projects/gvn/project-mockup2", alt: "GVN mobile storefront screens"},
      {type: "image", src: "/images/projects/gvn/project-mockup3", alt: "GVN mobile product and category screens"},
      {type: "image", src: "/images/projects/gvn/project-mockup1", alt: "GVN mobile home page"},
      {
        type: "text",
        heading: "Landing pages for the new packaging",
        text: "For the packaging update, I gave the landing pages a darker palette and placed the new bottles front and center so the shift felt deliberate rather than incidental.",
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
        text: "I built banners, emails and promo assets using the same greens, product photography and visual rules as the storefront so the brand stayed recognizable off-site too.",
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
    timeline: "2024-2025",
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
    process: "Two separate brands had been running nearly identical websites before merging into BAM. Working from a new brandbook plus required pages and core content from the client, I shaped the structure, visual system, UI components, graphics and HTML/CSS code, then supported the site for about a year.",
    role: "Web design, HTML/CSS development and ongoing support.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Translating the brandbook into a digital system",
        text: "From the brandbook colors and tone, I built a reusable set of illustrations, icons and UI components that kept pages cohesive without looking generic or repetitive.",
      },
      {
        type: "image",
        src: "/images/projects/bam/project-mockup1",
        alt: "BAM brand graphics, illustrations and icon set",
      },
      {
        type: "text",
        heading: "Restructuring the information",
        text: "I organized services and speed plans so differences stood out right away, and made the availability check the clearest entry point on the page.",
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
        text: "Because people often check internet options on a phone, I designed the key flows like coverage lookup, plan comparison and contact on mobile first, then adapted them to desktop.",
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
    process: "I started by coding the site from an existing layout, later led a full redesign and rebuild, and over several years of ongoing support created emails, member booklets and blog content.",
    role: "Web design, HTML/CSS development, email, print design and long-term support.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Rebuilding for clarity",
        text: "An earlier version had grown heavy over time, so in the redesign I simplified navigation, opened up spacing and made key actions like checking eligibility and applying easier to spot.",
      },
      {type: "image", src: "/images/projects/mba/project-mockup1", alt: "Military Benefit Association website redesign"},
      {type: "image", src: "/images/projects/mba/project-mockup7", alt: "Military Benefit Association email campaign"},
      {
        type: "text",
        heading: "Structuring insurance and benefit plans",
        text: "To keep insurance plans and support programs easy to compare, I broke policy details into scannable cards, comparison blocks and step-by-step pages instead of walls of text.",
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
        text: "Alongside the site, I designed and coded HTML emails, laid out print booklets for members and formatted blog posts while keeping the typography and navy palette consistent across formats.",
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
    process: "Starting from a home screen design, I built layouts across product catalogs, spec sheets, marketing assets, recipes and Excel builders, relying on repeatable UI structures and handling mobile views plus HTML/CSS implementation.",
    role: "Web design and HTML/CSS development.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Growing from one screen into a full system",
        text: "Using the initial home screen direction as a base, I organized the remaining sections around repeatable side navigation, search, filters and card or asset grids.",
      },
      {type: "image", src: "/images/projects/kens/project-mockup1", alt: "Ken's Foodservice Toolbox desktop and mobile views"},
      {type: "image", src: "/images/projects/kens/project-mockup2", alt: "Ken's Foodservice Toolbox mobile dashboard and products"},
      {
        type: "text",
        heading: "Catalogs, spec sheets and Excel builders",
        text: "Across browsing, selection modals, spec sheets and Excel or asset builders, I kept interactions consistent so users could move through dense tool workflows without relearning controls on every screen.",
      },
      {type: "image", src: "/images/projects/kens/project-mockup4", alt: "Ken's Foodservice Toolbox branded product and packaging POS"},
      {type: "image", src: "/images/projects/kens/project-mockup5", alt: "Ken's Foodservice Toolbox product Excel builder"},
      {type: "image", src: "/images/projects/kens/project-mockup6", alt: "Ken's Foodservice Toolbox recent launches and selection modals"},
      {
        type: "text",
        heading: "Mobile layouts and HTML/CSS",
        text: "I shaped the mobile views so lists, filters and export modals stayed usable on smaller screens, and coded the front end in HTML and CSS.",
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
        text: "I designed the logo and visual system to fit our company Jaybird while keeping surfaces light and neutral with a green accent, letting the layout adapt to client brands without breaking structure.",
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
        text: "Because remote typing is slow on TV, search pairs an on-screen character grid with instant results and match counts, while settings keep captioning and account options straightforward to toggle.",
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
        text: "On touch screens, live streams, news and search stay within easy reach, with a mobile bottom bar for switching between Home, Search and Settings.",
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
        text: "To keep content management clean, I structured the admin panel around tables and slide-over panels for users, tags, categories and media, and carried the same adaptability into dark navy and red white-label themes.",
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
    description: "A redesigned website for a construction company, built around its services, completed projects and team.",
    process: "Dohn Construction needed a refreshed website to modernize its online presence. Working from the existing site structure and an updated brand direction, I redesigned the site and coded it in HTML and CSS.",
    role: "Web design and HTML/CSS development.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Leaving the white background",
        text: "With no plain white background wanted and a clear preference for something simple yet distinct, I paired a light concrete texture with dark green headings and orange buttons for a subtle industrial feel and clean legibility.",
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup1",
        alt: "Dohn Construction desktop and mobile home view",
      },
      {
        type: "text",
        heading: "Showing the work",
        text: "Because completed builds carry the most weight for a construction firm, I centered the portfolio on a filterable grid of large photos where each item opens into project facts and a gallery.",
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup5",
        alt: "Dohn Construction home, filterable portfolio and project detail views",
      },
      {
        type: "text",
        heading: "The same site on a phone",
        text: "On mobile, services stack into clear blocks, portfolio filters stay accessible without crowding the grid and contact details stay easy to reach.",
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup2",
        alt: "Dohn Construction mobile screens for home, portfolio, project details and contact",
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup3",
        alt: "Dohn Construction mobile views for services, testimonials, footer and filters",
      },
      {
        type: "carousel",
        images: [
          {src: "/images/projects/dohn/img-2", alt: "Dohn Construction services view on tablet and phone"},
          {src: "/images/projects/dohn/img-1", alt: "Dohn Construction mobile website on a phone"},
          {src: "/images/projects/dohn/img-3", alt: "Dohn Construction portfolio on a laptop"},
        ],
      },
      {
        type: "text",
        heading: "The people behind the company",
        text: "I treated team portraits in black and white with custom orange line graphics around each person to connect portraits directly to the brand colors.",
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup4",
        alt: "Dohn Construction team cards on a laptop screen",
      },
      {
        type: "image",
        src: "/images/projects/dohn/project-mockup6",
        alt: "Dohn Construction team portraits with orange line graphics",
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
    process: "I started with a visual refresh, including a redrawn logo and color palette, and worked on screens across mobile, tablet, Smart TV and web as well as supporting pages, emails and cards, focusing on parts I designed that stayed close to that direction.",
    role: "Brand refresh, web and app UI/UX across mobile, tablet and Smart TV, emails and marketing assets.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Logo and color direction",
        text: "I began with an updated logo mark and a direct palette of blue, dark surfaces and orange accents that carried across screens and supporting materials.",
      },
      {type: "image", src: "/images/projects/locast/project-mockup1", alt: "Locast mobile app splash screen"},
      {type: "image", src: "/images/projects/locast/project-mockup2", alt: "Locast mobile channel list and show details"},
      {
        type: "text",
        heading: "TV guide, player and setup states",
        text: "Across mobile, tablet, desktop and living room TVs, I shaped channel guide, show details and live player views alongside practical states for city selection, device activation, location checks and errors.",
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
        text: "Alongside the core guide and player screens, I designed donation and gift views, email templates and promo cards within the same blue and orange system.",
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
    description: "An internal monitoring tool built to spot signal and stream issues fast across US markets.",
    process: "Designed from scratch as a standalone internal tool for live broadcast monitoring. I organized the interface around status hierarchy, progressive detail and quick recovery actions so issues across cities stood out immediately without routine data getting in the way.",
    role: "UI/UX design and HTML/CSS development.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Spotting trouble first on a dark map",
        text: "I used a low-contrast dark map so healthy stations stay quiet in white while orange and red glow highlights draw attention straight to backoffs and fatal errors, paired with status filters and a map or grid toggle.",
      },
      {
        type: "image",
        src: "/images/projects/locast-ops-dashboard/project-mockup1",
        alt: "Locast Ops Dashboard US map view on a laptop",
      },
      {
        type: "carousel",
        images: [
          {src: "/images/projects/locast-ops-dashboard/img-1", alt: "Locast Ops Dashboard map with status filters and alert toast"},
          {src: "/images/projects/locast-ops-dashboard/img-2", alt: "Locast Ops Dashboard Phoenix city popover on the map"},
          {src: "/images/projects/locast-ops-dashboard/img-3", alt: "Locast Ops Dashboard grid view showing market status cards"},
        ],
      },
      {
        type: "text",
        heading: "Progressive detail from city to stream",
        text: "Rather than filling the main screen with dense tables, city cards surface active counts, failed streams and a restart action first, keeping coordinates, antenna specs and NOC contacts in the same view for deeper checks.",
      },
      {
        type: "image",
        src: "/images/projects/locast-ops-dashboard/project-mockup2",
        alt: "Locast Ops Dashboard city alert and station technical info cards",
      },
      {
        type: "text",
        heading: "Pairing live fixes with user reports",
        text: "Inside the channel modal, I placed stream controls and server details next to a compact playback-issue graph so technical status and viewer error reports could be checked in one place.",
      },
      {
        type: "image",
        src: "/images/projects/locast-ops-dashboard/project-mockup3",
        alt: "Locast Ops Dashboard channel detail modal with technical specs and problem graph",
      },
    ],
    timeline: "2020",
  },
  {
    id: "t2w",
    imageUrl: "/images/projects/t2w/project-hero",
    tags: ["Design", "Code", "Web", "App", "B2B", "Branding"],
    title: "Trades2Work",
    description: "A time-tracking and field workflow app for construction trades, built to adapt to client branding alongside a presentation site.",
    process: "We built an internal app designed so its branding could adapt to different clients, while the web side existed purely to present the app. I created the logo and base brand system, shaped the app UI/UX and presentation site, and coded the web layouts in HTML and CSS.",
    role: "Branding, UI/UX design for mobile app and web, and HTML/CSS development.",
    contribution: {
      items: [],
    },
    galleryContent: [
      {
        type: "text",
        heading: "Fast field check-ins and time tracking",
        text: "On a job site, workers need minimal steps to clock in, take a break, verify arrival with a photo and pick the job or task. I kept these actions direct and split clearly across time, reports and profile.",
      },
      {
        type: "image",
        src: "/images/projects/t2w/project-mockup2",
        alt: "T2W Mobile App Screens",
      },
      {
        type: "carousel",
        images: [
          {src: "/images/projects/t2w/img-2", alt: "T2W Mobile App Screen"},
          {src: "/images/projects/t2w/img-3", alt: "T2W Mobile App Screen"},
          {src: "/images/projects/t2w/img-1", alt: "T2W Mobile App Screen"},
        ],
      },
      {
        type: "text",
        heading: "Field reports, checklists and safety docs",
        text: "For daily logs, site photos, inspections and reference manuals like OSHA guides, I structured forms and lists into clear steps and cards so field crews can log updates and find documents quickly.",
      },
      {
        type: "image",
        src: "/images/projects/t2w/project-mockup3",
        alt: "T2W Mobile App Screens",
      },
      {
        type: "image",
        src: "/images/projects/t2w/project-mockup4",
        alt: "T2W Mobile App Screens",
      },
      {
        type: "text",
        heading: "Logo, icons and adaptable branding",
        text: "I designed the Trades2Work logo and base visual system, including custom icons and graphic elements, keeping the structure flexible so the app could be adapted to different client brands.",
      },
      {
        type: "image",
        src: "/images/projects/t2w/project-mockup5",
        alt: "T2W Graphic Design",
      },
      {
        type: "image",
        src: "/images/projects/t2w/project-mockup1",
        alt: "T2W Website / Mobile App",
      },
      {
        type: "image",
        src: "/images/projects/t2w/project-mockup6",
        alt: "T2W Desktop Screen",
      },
      {
        type: "text",
        heading: "A web site built to present the app",
        text: "The web pages existed purely to introduce and showcase the app across desktop, tablet and mobile, built in HTML and CSS around the same visual system.",
      },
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
