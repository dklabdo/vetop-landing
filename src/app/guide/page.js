"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import styles from "./guide.module.css";
import { useLanguage } from "../../i18n/LanguageContext";
import { QRCodeSVG } from "qrcode.react";

/* ──────────────────────────────────────────────
   Structural data (images only — text comes from i18n)
   ────────────────────────────────────────────── */

// Images keyed by category id, then slide index
const SLIDE_IMAGES = {
  overview: [
    [
      "/product/Group 1171275951.png",
      "/product/Group 1171275952.png",
      "/product/Group 1171275953.png",
    ],
    ["/product/iPhone 16 - 19.png"],
  ],
  onboarding: [["/product/Frame 1171275804.png"], [], [], [], []],
  "account-recovery": [[]],
  marketplace: [
    ["/product/Frame 1171275789.png"],
    ["/product/Frame 1171275790.png"],
  ],
  veterinarian: [[], [], ["/product/Frame 1171275792.png"], []],
  home: [["/product/Frame 1171275798.png"], ["/product/Frame 1171275799.png"]],
  community: [[], []],
  adoption: [
    ["/product/Frame 1410103540.png"],
    ["/product/Frame 1410103541.png"],
  ],
  "web-platform": [
    ["/product/appointement-management-1.svg"], // wide
    [],
    [],
    ["/product/customer-management-1.svg"], // wide
    ["/product/customer-management-2.svg"], // wide
    ["/product/customer-management-3.svg"], // wide
    ["/product/customer-management-4.svg"], // wide
    [],
    [],
    [],
    [],
    [],
    ["/product/customer-management-7.svg"], // wide
    [],
  ],
};

// Wide slides (desktop screenshots)
const WIDE_SLIDES = {
  "web-platform": new Set([0, 3, 4, 5, 6, 12]),
};

// Slide numbers
const SLIDE_NUMBERS = {
  overview: [null, null],
  onboarding: ["14", "15", "16", "17", "18"],
  "account-recovery": ["19"],
  marketplace: ["01", "02"],
  veterinarian: ["03", "04", "06", "07"],
  home: ["08", "09"],
  community: ["10", "11"],
  adoption: ["12", "13"],
  "web-platform": [
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "30",
    "31",
    "32",
  ],
};

const test = [
  {
    decisions: [
      "Soft teal accents, rounded forms, and pet-led imagery create warmth without losing professionalism.",
      "Each path is structured around obvious actions, fast scanning, and minimal friction.",
      "Services, transactions, and engagement all live inside one coherent product experience.",
    ],
    why: "Vetop brings together onboarding, community tools, veterinary discovery, pet adoption, and commerce inside one calm, modern interface system.",
    mockup:
      'Mobile app screens shown side by side — Home feed (with "Adopt a Pet" / "Lost & Found" quick actions and community posts), Lost & Found list, and a Veterinarian details/map view.',
    images: [
      "/product/Group 1171275951.png",
      "/product/Group 1171275952.png",
      "/product/Group 1171275953.png",
    ],
    pillars: [
      {
        icon: "💚",
        title: "Care & Trust",
        desc: "Soft teal accents, rounded forms, and pet-led imagery create warmth without losing professionalism.",
      },
      {
        icon: "✨",
        title: "Clear UX Flows",
        desc: "Each path is structured around obvious actions, fast scanning, and minimal friction.",
      },
      {
        icon: "🏢",
        title: "Business-Ready",
        desc: "Services, transactions, and engagement all live inside one coherent product experience.",
      },
    ],
  },
  {
    number: null,
    title: "Consistency across very different feature types",
    decisions: [
      "Four persistent tabs (Home, Veterinarian, Products, Pets) keep the ecosystem unified.",
      "Search bars, tags, and CTA buttons repeat predictably across features.",
      "Big imagery and white space balance dense information.",
      "Teal highlights provide immediate clarity during tasks.",
    ],
    why: "What makes Vetop feel premium is not one screen — it is the repeatable system of cards, search bars, buttons, chips, tabs, and large-image modules.",
    mockup:
      "Products catalog, Lost & Found list, Veterinarian profile with calendar/time picker, and an Account Setup form — shown together to illustrate shared components across features.",
    images: ["/product/iPhone 16 - 19.png"],
    table: [
      {
        element: "Navigation",
        description:
          "Four persistent tabs (Home, Veterinarian, Products, Pets) keep the ecosystem unified.",
      },
      {
        element: "Components",
        description: "Search bars, tags, and CTA buttons repeat predictably.",
      },
      {
        element: "Content Rhythm",
        description: "Big imagery and white space balance dense information.",
      },
      {
        element: "Selection States",
        description: "Teal highlights provide immediate clarity during tasks.",
      },
    ],
  },

  {
    id: "onboarding",
    label: "Onboarding",
    icon: "🚀",
    description:
      "A guided five-step onboarding that warms, personalizes, and builds trust from day one.",
    slides: [
      {
        number: "14",
        title: "Account Setup",
        decisions: [
          "Large pet imagery creates an emotional first impression.",
          "The progress indicator immediately explains that onboarding is guided and finite.",
          "Big input fields and balanced CTAs reduce first-use friction.",
        ],
        why: "Onboarding begins with warmth, trust, and a clear sense of progress.",
        mockup:
          'Header image of a dog and cat. Progress bar (step 1 of 5 filled). Heading "Account Setup!" with fields: Name, Email, Password (with show/hide icon), Phone number. Buttons: "Back to Sign In" (secondary) and "Next" (primary, teal).',
        images: ["/product/Frame 1171275804.png"],
      },
      {
        number: "15",
        title: "User Preferences",
        decisions: [
          "Intent capture personalizes the app from the beginning.",
          "Checkbox selection feels familiar and low-friction.",
          "The screen broadens the product story into care, community, and commerce.",
        ],
        why: "This step helps Vetop adapt the experience to different user motivations from day one.",
        mockup:
          'Progress bar (step 2 of 5). Heading "User Preferences!" — "Interested in animals" checklist (check all that apply): Adopting a pet, Reporting lost or found pets, Buy animal products, Learning about pet care, Find a veterinarian for my pet (checked). Buttons: "Back to Sign In" / "Next".',
        images: [],
      },
      {
        number: "16",
        title: "Pet Preferences",
        decisions: [
          "Species and age preferences support smarter future recommendations.",
          "Chunked sections reduce form fatigue and keep focus high.",
          "Visual continuity preserves momentum across the onboarding sequence.",
        ],
        why: "The app becomes more relevant by capturing the kind of pet the user cares about most.",
        mockup:
          'Progress bar (step 3 of 5). Heading "Pet Preferences!" — "Preferred Species" checklist: Dog, Cat, Other (e.g. rabbit, bird — checked). "Age Range" checklist: Puppy/Kitten, Young. Buttons: "Back to Sign In" / "Next".',
        images: [],
      },
      {
        number: "17",
        title: "Location & Accessibility",
        decisions: [
          "Search, chips, and slider translate location needs into an intuitive input flow.",
          "This step directly supports local veterinary search, adoption, and community features.",
          "Teal interaction highlights keep controls discoverable without visual overload.",
        ],
        why: "Local relevance is built into the product from the start, improving service usefulness.",
        mockup:
          'Progress bar (step 4 of 5). Heading "Location and Accessibility" — Location search field ("Search City/Pincode" + Add button) with a "Location 1" chip. Radius slider labeled "How far are you willing to travel to adopt a pet or volunteer?" set to 23 Km. Buttons: "Back to Sign In" / "Next".',
        images: [],
      },
      {
        number: "18",
        title: "Profile Setup Complete",
        decisions: [
          "A large celebratory panel creates a clear reward moment.",
          "The photo prompt supports trust-based and social features later in the app.",
          "The final Start action signals transition from setup to product use.",
        ],
        why: "The journey closes with delight and readiness rather than a sterile confirmation state.",
        mockup:
          'Large teal celebratory panel with smiley icon: "Profile Setup Almost Completed — please add your profile picture." Buttons: "Add an image" (secondary) and "Start" (primary, teal, full width).',
        images: [],
      },
    ],
  },
  {
    id: "account-recovery",
    label: "Account Recovery",
    icon: "🔑",
    description:
      "Branded support flows that keep even edge-case tasks polished and easy.",
    slides: [
      {
        number: "19",
        title: "Forgot Password",
        decisions: [
          "The same visual shell keeps support flows connected to the broader brand.",
          "Minimal layout focuses attention on one task only: creating a new password.",
          "A single strong save action closes the flow with confidence.",
        ],
        why: "Even edge-case account tasks feel branded, polished, and easy to complete.",
        mockup:
          'Back arrow + "Forgot password" header. Copy: "You will use the new password to access your Molly account." Fields: New Password, Repeat New Password (masked). Button: "Save" (green, full width).',
        images: [],
      },
    ],
  },
  {
    id: "marketplace",
    label: "Marketplace",
    icon: "🛒",
    description:
      "Modern, shoppable product discovery and a transparent checkout experience.",
    slides: [
      {
        number: "01",
        title: "Cart & Checkout",
        decisions: [
          "Clear quantity controls and item selection create confidence before purchase.",
          "The order summary makes price, fees, and discount visible at a glance.",
          "A large fixed checkout action keeps the final conversion step obvious.",
        ],
        why: "This screen transforms browsing into purchase with clarity, transparency, and a calm transactional experience.",
        mockup:
          '"Select all" checkbox + line items (e.g., "Hamster herb" $109.00 qty 1) with +/- quantity controls. Promo section "YellowChick — Promo code applied ✓". Order summary: Subtotal $173.99, Delivery Fee $4.90, Discount 20%. Total $142.32. Button: "Checkout".',
        images: ["/product/Frame 1171275789.png"],
      },
      {
        number: "02",
        title: "Products Catalog",
        decisions: [
          "Large visual cards help users compare items quickly and emotionally.",
          "Top search and filter access support fast product discovery.",
          "Persistent cart and checkout actions reduce friction in the commerce flow.",
        ],
        why: "The catalog feels modern and shoppable while staying aligned with the overall Vetop visual language.",
        mockup:
          'Search bar with filter icon. 2-column grid of product cards (image + name + price + cart icon): Dog meal (1200 DA), Dog canapet (1200 DA), Hamster herb (1200 DA), plus parrot and cat toy items. Buttons: "View cart (5)" / "Checkout". Bottom nav: Home, Veterinarian, Products (active), Pets.',
        images: ["/product/Frame 1171275790.png"],
      },
    ],
  },
  {
    id: "veterinarian",
    label: "Veterinarian & Services",
    icon: "🩺",
    description:
      "Location-aware service discovery, specialist profiles, and frictionless appointment booking.",
    slides: [
      {
        number: "03",
        title: "Service Discovery Map",
        decisions: [
          "The map backdrop instantly communicates local and real-world relevance.",
          "Service cards quickly route the user toward veterinarian or pet hotel journeys.",
          "Bottom navigation keeps the ecosystem connected while exploring services.",
        ],
        why: "This entry screen frames Vetop as a location-aware service platform rather than a simple directory.",
        mockup:
          'Full map background (streets, landmarks). Prompt: "What are you looking for?" with subtext. Two image cards: "Pet hotel" and "Veterinarian" (selected/highlighted). Bottom nav: Home, Veterinarian (active), Products, Pets.',
        images: [],
      },
      {
        number: "04",
        title: "Search State",
        decisions: [
          "The map remains visible so the user never loses geographic context.",
          "A centered illustrated feedback moment softens waiting time.",
          "The bottom sheet pattern prepares the next results layer smoothly.",
        ],
        why: "A thoughtful loading/search state makes the product feel guided, polished, and reassuring.",
        mockup:
          'Map background with back arrow. Bottom sheet in loading state: animal icon, "Recherche..." with subtext "Restez connecté, vous recevrez bientôt leurs propositions." Bottom nav: Home, Veterinarian (active), Products, Pets.',
        images: [],
      },
      {
        number: "06",
        title: "Veterinarian Details",
        decisions: [
          "Map and profile are connected in one composition, linking person to place.",
          "Biography and specialties add professional authority and context.",
          "A strong booking CTA turns trust into clear next-step action.",
        ],
        why: "This screen builds confidence before the booking decision and positions the specialist clearly.",
        mockup:
          'Map with pin ("Dr. Jenny W..."). Below: "veterinarian details" — Dr. Jenny Wilson, Dental Surgeon, 4.8★. Biography paragraph with "Read More" link. Specialities: Dental Surgeon, Aesthetic Surgeon, General Dentist (linked tags). Button: "Book" (teal, full width).',
        images: ["/product/Frame 1171275792.png"],
      },
      {
        number: "07",
        title: "Appointment Booking",
        decisions: [
          "Calendar chips simplify date selection to a few taps.",
          "Highlighted states make selected day and time immediately clear.",
          "Doctor context stays visible to reduce cognitive load during confirmation.",
        ],
        why: "Booking feels quick, understandable, and low-friction at the point of conversion.",
        mockup:
          'Map header + "Meet our top veterinarian" — Dr. Jenny Wilson profile (bio, specialities). Calendar row: 14 Sun, 15 Mon, 16 Tue (selected), 17 Wed, "July >". Time row: 09:00 AM (selected), 11:00 AM, 03:00 PM. Button: "Confirm".',
        images: [],
      },
    ],
  },
  {
    id: "home",
    label: "Home",
    icon: "📱",
    description:
      "A daily destination that balances utility, emotion, and engagement.",
    slides: [
      {
        number: "08",
        title: "Home Feed",
        decisions: [
          "A personalized greeting sets a friendly, owned-app relationship.",
          "Quick action cards surface adoption and lost-and-found services immediately.",
          "Community content introduces emotional engagement and repeat use.",
        ],
        why: "The home screen balances utility and emotion, turning Vetop into a daily destination.",
        mockup:
          'Greeting header "Hello, Savannah Nguyen" with notification bell. Two quick-action cards: "Adopt a Pet" and "Lost & Found". Community feed post: James Parlor (Pet Owner) with dog photo, like/comment/share icons. Bottom nav: Home (active), Veterinarian, Products, Pets.',
        images: ["/product/Frame 1171275798.png"],
      },
      {
        number: "09",
        title: "Home with Alerts",
        decisions: [
          "A scrolling alert strip adds freshness without interrupting the layout.",
          "Timely pet and product updates support retention and relevance.",
          "The original modular structure stays intact even with dynamic content.",
        ],
        why: "This variation shows the design system can scale to active live content while staying calm and organized.",
        mockup:
          'Same greeting header as Home Feed, plus a scrolling alert strip: "New pet found, check if it\'s yours" / "-50 on cat meals". Same quick-action cards and community feed below.',
        images: ["/product/Frame 1171275799.png"],
      },
    ],
  },
  {
    id: "community",
    label: "Community",
    icon: "🤝",
    description:
      "Turning community help into a clear, structured, and actionable mobile experience.",
    slides: [
      {
        number: "10",
        title: "Lost & Found Listing",
        decisions: [
          "Status tags instantly distinguish found and lost reports.",
          "Date and location chips package essential metadata cleanly.",
          "The report CTA encourages contribution as well as browsing.",
        ],
        why: "The screen turns community help into a clear, structured, and actionable mobile experience.",
        mockup:
          'Back arrow + "Lost & Found" header, search bar with filter icon. Cards: "Cat lola" — tag "found" — description + date/location chips (May 25, 2024). "Dog" — tag "lost" — description + date/location chips. Button: "Report Lost or Found".',
        images: [],
      },
      {
        number: "11",
        title: "Lost & Found Form",
        decisions: [
          "Visual toggles for Found and Lost remove ambiguity at the start.",
          "The form focuses on the critical information only: type, description, time, location, contact.",
          "A strong single CTA keeps urgent reporting efficient.",
        ],
        why: "This form is optimized for stressful real-life situations where speed and clarity matter most.",
        mockup:
          'Back arrow + "Lost & Found Form" header. Toggle image cards: "Found" (selected) / "Lost". "Type of Pet" checklist: Dog, Cat, Other (checked). "Description" textarea. "Date & Time" field. "Location*" search field. "Contact Info*" phone field. Button: "Report Lost or Found".',
        images: [],
      },
    ],
  },
  {
    id: "adoption",
    label: "Adoption",
    icon: "🐾",
    description:
      "Emotionally engaging, highly scannable pet discovery that supports adoption at speed.",
    slides: [
      {
        number: "12",
        title: "Adopt a Pet",
        decisions: [
          "Filter chips make category browsing intuitive and lightweight.",
          "A two-column card grid maximizes visibility while preserving rhythm.",
          "The bottom CTA supports contribution from users who want to list animals.",
        ],
        why: "This gallery is emotionally engaging and highly scannable, supporting discovery at speed.",
        mockup:
          'Back arrow + "Adopt a pet" header. Filter chips: All (selected), Dog, Cat, Others, plus a filter icon. 2-column grid of pet cards with distance labels ("Distance 700m"): Husky, Max & Luna, Charlie, Daisy, Rocky, Milo. Button: "I have an animal".',
        images: ["/product/Frame 1410103540.png"],
      },
      {
        number: "13",
        title: "Pet Details",
        decisions: [
          "The hero image gives the pet immediate emotional presence.",
          "Summary tiles group vital attributes such as gender, age, and size.",
          "Owner contact is positioned clearly to support trust and next-step action.",
        ],
        why: "This detail page turns emotional interest into informed intent through structured storytelling.",
        mockup:
          'Back arrow + "Pet Details" header + share icon. Hero photo (dog, heart icon top-right, image carousel dots). Name "Husky" with attribute tiles: Gender Male, Age 2, Size Medium. Owner row: James Parlor (Pet Owner) with call icon. "About Pet" section with description text.',
        images: ["/product/Frame 1410103541.png"],
      },
    ],
  },
  {
    id: "web-platform",
    label: "Web Platform",
    icon: "🖥️",
    description:
      "Desktop clinic/admin dashboards for appointment, customer, and business management.",
    slides: [
      {
        number: "20",
        title: "Appointment Management",
        decisions: [
          "Clear agenda view with appointments organized by status and time slot.",
          "Dedicated side panel for upcoming appointments enables quick action.",
          "Clean visual reading maintained even with high information density.",
        ],
        why: "This interface helps the clinical team plan, track, and reschedule visits without friction.",
        mockup:
          'Desktop dashboard. Left icon sidebar (nav icons + add button). Main panel: "Appointment Management" header, date selector, Day/Week toggle, summary counts. Color-coded hourly grid (08:00–15:00+) with named appointment blocks. Right sidebar: "Upcoming appointment" cards.',
        images: ["/product/appointement-management-1.svg"],
        wide: true,
      },
      {
        number: "21",
        title: "Authentication / Sign In",
        decisions: [
          "The sign-in screen keeps PawCare branding at the center of the experience.",
          "The form stays deliberately minimal for immediate onboarding.",
          "Fields and actions follow a soft, clear, reassuring logic.",
        ],
        why: "Simple, legible access builds team confidence before entering the tool.",
        mockup:
          'Centered card on light background. "PawCare" logo. Heading "Sign in your account" with subtext. Fields: Clinic ID*, Account*, Password* (with show/hide icon). "Remember me" checkbox + "Forgot password?" link. Button: "SIGN IN" (teal, full width).',
        images: [],
      },
      {
        number: "22",
        title: "Community Management",
        decisions: [
          "The member table makes searching and scanning roles easy at a glance.",
          "The community post adds a social, engaging dimension to the platform.",
          "The CTA block highlights user-contributed content.",
        ],
        why: "This module combines operational management and community engagement in a single interface.",
        mockup:
          'Left icon sidebar. Main panel: "Community" header, search bar plus Info/Work toggle. Member table columns: ID, Full name, Phone#, Username, Role — multiple rows. Right sidebar: community post card and a teal CTA card "Contribuer à la communauté".',
        images: [],
      },
      {
        number: "23",
        title: "Customers Management — List View",
        decisions: [
          "The list centralizes client profiles with search, filters, sort, and export.",
          "Columns highlight the essential information for fast processing.",
          "Edit and delete actions remain visible without cluttering the screen.",
        ],
        why: "This view structures the client back-office and makes daily administration smoother.",
        mockup:
          'Left icon sidebar. Main panel: "Customers management" header, search bar, action buttons (Show 9/12, Filter, Sort, Export). Table columns: Profile ID, Date, Owner, Pet, PhoneNumber, Address, Service, Note, Operation (edit/delete icons) — ~10 sample rows.',
        images: ["/product/customer-management-1.svg"],
        wide: true,
      },
      {
        number: "24",
        title: "Customers Management — Highlighted Row",
        decisions: [
          "The selected row is highlighted with a light, soothing tint.",
          'The "Add new" button provides a clear primary action at the top of the page.',
          "The structure stays stable to support repetitive, fast usage.",
        ],
        why: "This variation shows how the system handles selection states while remaining consistent.",
        mockup:
          'Same table layout as slide 23, with an added "+ Add new" button in the toolbar and one row visually highlighted (light teal background) to indicate selection.',
        images: ["/product/customer-management-2.svg"],
        wide: true,
      },
      {
        number: "25",
        title: "Customer Profile — Owner Information",
        decisions: [
          "The client record groups photo, contact details, address, and key notes.",
          "Tabs allow switching between profile, appointments, and billing.",
          "Pet medical records are visible in a dedicated area.",
        ],
        why: "This page becomes the complete entry point for understanding a client's context.",
        mockup:
          'Breadcrumb "Customers management / Spongy". Header with tabs: Owner information (active), Appointment, Bills. Left panel: owner photo, Record ID, Name, Phone, Email, Address, etc. Right panel: "Pet\'s medical record books" — pet cards with an "Add form" tile.',
        images: ["/product/customer-management-3.svg"],
        wide: true,
      },
      {
        number: "26",
        title: "Customer Profile — Appointments",
        decisions: [
          "The appointment history displays date, doctor, reason for visit, status, and comment.",
          "Color-coded status tags make statuses instantly recognizable.",
          "The side panel keeps access to pets' medical records.",
        ],
        why: "The clinic can track the care journey without leaving the client record.",
        mockup:
          'Same breadcrumb/header layout, "Appointment" tab active. Table columns: Date, Time, Doctor, Reason for visit, Status (colored dropdown tags), Comment, Action. Right panel: same pet medical record cards.',
        images: ["/product/customer-management-4.svg"],
        wide: true,
      },
      {
        number: "27",
        title: "Customer Profile — Bills",
        decisions: [
          "The billing table highlights dates, amounts, payments, and status.",
          "Print and view actions remain accessible row by row.",
          "The selected pet stays visible on the right to preserve context.",
        ],
        why: "This view brings financial operations and patient history together in one space.",
        mockup:
          'Same breadcrumb/header layout, "Bills" tab active. Table columns: Date, Transaction ID, Total, Paid, Payment status, Action (print/view icons). Right panel: pet cards.',
        images: [],
      },
      {
        number: "28",
        title: "Pet Profile — Empty Medical Record",
        decisions: [
          "The empty state clearly explains that no record has been entered yet.",
          "The pet's profile card on the right retains essential patient information.",
          'The "Add record" CTA guides toward the first useful action.',
        ],
        why: "A good empty state turns a blank page into a simple invitation to begin.",
        mockup:
          'Breadcrumb "Customers management / Spongy / Bamboo". Header "Bam boo" with tabs. Center: empty-state illustration with message "This pet has no medical record yet" + "Add record" button. Right panel: pet profile card.',
        images: [],
      },
      {
        number: "29",
        title: "Pet Profile — Examination & Treatment",
        decisions: [
          "Visit details, observed symptoms, and clinical team are grouped cleanly.",
          "The sectioned structure simplifies reading and editing the record.",
          "The side panel keeps the pet's identity visible at all times.",
        ],
        why: "This page makes medical follow-up more reliable and easier to complete.",
        mockup:
          'Same header/breadcrumb. "Medical records" section with "Creation date: 15/8/2024" and collapsible sections: "VISIT DETAILS" (Reason for visit, Symptoms Observed, Veterinarian, Assistant dropdowns, Edit link) and "EXAMINATION RECORD" (Add record tile). Right panel: same pet profile card.',
        images: [],
      },
      {
        number: "30",
        title: "Pet Profile — Medical History",
        decisions: [
          "Medical files are presented as easy-to-browse thumbnails.",
          "Adding a new document remains direct and visible.",
          "The separation between history and treatment clarifies usage.",
        ],
        why: "The module supports simple archiving of clinical documents and visual evidence.",
        mockup:
          'Same header/breadcrumb, "Medical history" tab active. Thumbnail grid: one document thumbnail ("Puppy Health Record") plus an "Add file" tile. Right panel: same pet profile card.',
        images: [],
      },
      {
        number: "31",
        title: "Create a New Pet Medical Record",
        decisions: [
          "The form highlights the pet's identity from the very first line.",
          "Fields are wide, legible, and grouped by input logic.",
          "Cancel and Done actions frame a simple, obvious validation.",
        ],
        why: "This modal window turns creating a medical record into a fast, reassuring task.",
        mockup:
          "Modal dialog \"Create a new pet's medical record\" with close (×) icon. Pet photo upload, File ID, Date created. Fields: Pet's name*, Pet species*, Breed*, Gender*, Age*, Weight*, Note. Buttons: Cancel / Done (teal).",
        images: ["/product/customer-management-7.svg"],
        wide: true,
      },
      {
        number: "32",
        title: "Dashboard Overview",
        decisions: [
          "The dashboard combines revenue, clients, and operational performance.",
          "Charts provide an immediate read of clinic activity.",
          "The period filter helps switch quickly between daily and monthly views.",
        ],
        why: "This page gives a clear managerial view to steer the business end-to-end.",
        mockup:
          'Left icon sidebar. Main panel: "Overview" header. Large stat: revenue and customers. Bar/line combo chart of hourly activity. Date-range picker. "Staffs report" and "Appointment report" donut charts. Right column of stat cards: Revenue, Expense, Profit, Customers, Average waiting time.',
        images: [],
      },
    ],
  },
];

const SUMMARY_INDEX = [
  {
    num: "—",
    category: "Project Overview",
    title: "One ecosystem, multiple pet-care journeys",
  },
  {
    num: "—",
    category: "UI System",
    title: "Consistency across very different feature types",
  },
  { num: "14", category: "Onboarding", title: "Account Setup" },
  { num: "15", category: "Onboarding", title: "User Preferences" },
  { num: "16", category: "Onboarding", title: "Pet Preferences" },
  { num: "17", category: "Onboarding", title: "Location & Accessibility" },
  { num: "18", category: "Onboarding", title: "Profile Setup Complete" },
  { num: "19", category: "Account Recovery", title: "Forgot Password" },
  { num: "01", category: "Marketplace", title: "Cart & Checkout" },
  { num: "02", category: "Marketplace", title: "Products Catalog" },
  {
    num: "03",
    category: "Veterinarian & Services",
    title: "Service Discovery Map",
  },
  { num: "04", category: "Veterinarian & Services", title: "Search State" },
  { num: "06", category: "Veterinarian", title: "Veterinarian Details" },
  { num: "07", category: "Veterinarian", title: "Appointment Booking" },
  { num: "08", category: "Home", title: "Home Feed" },
  { num: "09", category: "Home", title: "Home with Alerts" },
  { num: "10", category: "Community", title: "Lost & Found Listing" },
  { num: "11", category: "Community", title: "Lost & Found Form" },
  { num: "12", category: "Adoption", title: "Adopt a Pet" },
  { num: "13", category: "Adoption", title: "Pet Details" },
  { num: "20", category: "Web Platform", title: "Appointment Management" },
  { num: "21", category: "Web Platform", title: "Authentication / Sign In" },
  { num: "22", category: "Web Platform", title: "Community Management" },
  {
    num: "23",
    category: "Web Platform",
    title: "Customers Management / List View",
  },
  {
    num: "24",
    category: "Web Platform",
    title: "Customers Management / Highlighted Row",
  },
  {
    num: "25",
    category: "Web Platform",
    title: "Customer Profile / Owner Information",
  },
  {
    num: "26",
    category: "Web Platform",
    title: "Customer Profile / Appointments",
  },
  { num: "27", category: "Web Platform", title: "Customer Profile / Bills" },
  {
    num: "28",
    category: "Web Platform",
    title: "Pet Profile / Empty Medical Record",
  },
  {
    num: "29",
    category: "Web Platform",
    title: "Pet Profile / Examination & Treatment",
  },
  {
    num: "30",
    category: "Web Platform",
    title: "Pet Profile / Medical History",
  },
  {
    num: "31",
    category: "Web Platform",
    title: "Create a New Pet Medical Record",
  },
  { num: "32", category: "Web Platform", title: "Dashboard Overview" },
];

/* ──────────────────────────────────────────────
   Category icons (fixed, not translated)
   ────────────────────────────────────────────── */
const CATEGORY_ICONS = {
  overview: "🏠",
  onboarding: "🚀",
  "account-recovery": "🔑",
  marketplace: "🛒",
  veterinarian: "🩺",
  home: "📱",
  community: "🤝",
  adoption: "🐾",
  "web-platform": "🖥️",
};

/* ──────────────────────────────────────────────
   SlideCard component
   ────────────────────────────────────────────── */
function SlideCard({
  slide,
  whyLabel,
  decisionsLabel,
  sysElemLabel,
  sysDescLabel,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hasImages = slide.images && slide.images.length > 0;
  const isWide = slide.wide;
  const isSvg = (src) => src.endsWith(".svg");

  return (
    <div
      ref={ref}
      className={`${styles.slideCard} ${visible ? styles.slideCardVisible : ""}`}
    >
      {slide.number && <div className={styles.slideNumber}>{slide.number}</div>}
      <h3 className={styles.slideTitle}>{slide.title}</h3>

      {/* Pillars grid for overview */}
      {slide.pillars && (
        <div className={styles.pillarsGrid}>
          {slide.pillars.map((p, i) => (
            <div key={i} className={styles.pillarCard}>
              <div className={styles.pillarTitle}>{p.title}</div>
              <div className={styles.pillarDesc}>{p.desc}</div>
            </div>
          ))}
        </div>
      )}

      {/* System table for UI System slide */}
      {slide.table && (
        <table className={styles.systemTable}>
          <thead>
            <tr>
              <th>{sysElemLabel}</th>
              <th>{sysDescLabel}</th>
            </tr>
          </thead>
          <tbody>
            {slide.table.map((row, i) => (
              <tr key={i}>
                <td>
                  <strong>{row.element}</strong>
                </td>
                <td>{row.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div className={styles.slideBody}>
        <div className={styles.slideText}>
          {/* Key Decisions */}
          <div className={styles.decisionsTitle}>{decisionsLabel}</div>
          <ul className={styles.decisionsList}>
            {slide.decisions.map((d, i) => (
              <li key={i} className={styles.decisionItem}>
                <span className={styles.decisionIcon}>✓</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>

          {/* Why it matters */}
          <div className={styles.whyBox}>
            <div className={styles.whyLabel}>{whyLabel}</div>
            <div className={styles.whyText}>{slide.why}</div>
          </div>
        </div>

        {/* Side image (mobile screenshots) */}
        {hasImages && !isWide && (
          <div className={styles.slideImageWrap}>
            {slide.images.map((src, i) => (
              <div
                key={i}
                style={{ marginBottom: slide.images.length > 1 ? 16 : 0 }}
              >
                {isSvg(src) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt={slide.title}
                    className={styles.slideImage}
                  />
                ) : (
                  <Image
                    src={src}
                    alt={slide.title}
                    width={720}
                    height={900}
                    className={styles.slideImage}
                    style={{ width: "100%", height: "auto" }}
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Wide image (desktop screenshots) below content */}
      {hasImages && isWide && (
        <div className={styles.slideImageWide}>
          {slide.images.map((src, i) => (
            <div
              key={i}
              style={{ marginBottom: slide.images.length > 1 ? 16 : 0 }}
            >
              {isSvg(src) ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={src}
                  alt={slide.title}
                  className={styles.slideImage}
                />
              ) : (
                <Image
                  src={src}
                  alt={slide.title}
                  width={1200}
                  height={700}
                  className={styles.slideImage}
                  style={{ width: "100%", height: "auto" }}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────────
   Main Guide Page
   ────────────────────────────────────────────── */
export default function GuidePage() {
  const [activeSection, setActiveSection] = useState("overview");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const sectionRefs = useRef({});
  const { t } = useLanguage();

  // Get translated categories and merge with structural image/number data
  const translatedCategories = t("guide.categories_data") || [];
  const CATEGORIES = translatedCategories.map((cat) => ({
    ...cat,
    icon: CATEGORY_ICONS[cat.id] || "📄",
    slides: (cat.slides || []).map((slide, si) => ({
      ...slide,
      number: (SLIDE_NUMBERS[cat.id] || [])[si] || null,
      images: (SLIDE_IMAGES[cat.id] || [])[si] || [],
      wide: (WIDE_SLIDES[cat.id] || new Set()).has(si),
    })),
  }));

  const SUMMARY_INDEX = t("guide.summary_index") || [];

  // Scroll-spy: detect which section is in view
  useEffect(() => {
    const observers = [];
    CATEGORIES.forEach((cat) => {
      const el = document.getElementById(`section-${cat.id}`);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(cat.id);
        },
        { rootMargin: "-20% 0px -60% 0px" },
      );
      observer.observe(el);
      observers.push(observer);
    });

    // Also observe the summary section
    const summaryEl = document.getElementById("section-summary");
    if (summaryEl) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection("summary");
        },
        { rootMargin: "-20% 0px -60% 0px" },
      );
      observer.observe(summaryEl);
      observers.push(observer);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, []);
  const apkUrl = "https://drive.google.com/file/d/1lKmryW79NQZOZr2D5SChyyMMC4iwiQ0I/view?usp=sharing"
  // Back to top button visibility
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(`section-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Navbar />

      {/* ── Hero ────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.heroOverlay} />
        <div className={styles.heroBlob1} />
        <div className={styles.heroBlob2} />

        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            {t("guide.heroTitle1")}{" "}
            <span className={styles.heroTitleAccent}>
              {t("guide.heroTitle2")}
            </span>
          </h1>
          <p className={styles.heroSubtitle}>{t("guide.heroSubtitle")}</p>
          <div className="w-[200px] mx-auto bg-red-500 h-[200px]  ">
            <QRCodeSVG value={apkUrl} size={200}  level="H" includeMargin />
          </div>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <div className={styles.heroStatNumber}>32+</div>
              <div className={styles.heroStatLabel}>{t("guide.screens")}</div>
            </div>
            <div className={styles.heroStat}>
              <div className={styles.heroStatNumber}>9</div>
              <div className={styles.heroStatLabel}>
                {t("guide.categories")}
              </div>
            </div>
            <div className={styles.heroStat}>
              <div className={styles.heroStatNumber}>2</div>
              <div className={styles.heroStatLabel}>{t("guide.platforms")}</div>
            </div>
          </div>
        </div>

        <div className={styles.heroScrollHint}>
          <span>{t("guide.scrollHint")}</span>
          <div className={styles.scrollLine} />
        </div>
      </section>

      {/* ── Mobile TOC ──────────────────────────── */}
      <div className={styles.mobileToc}>
        <div className={styles.mobileTocInner}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.mobileTocChip} ${activeSection === cat.id ? styles.mobileTocChipActive : ""}`}
              onClick={() => scrollTo(cat.id)}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
          <button
            className={`${styles.mobileTocChip} ${activeSection === "summary" ? styles.mobileTocChipActive : ""}`}
            onClick={() => scrollTo("summary")}
          >
            <span>📋</span>
            <span>{t("guide.indexBtn")}</span>
          </button>
        </div>
      </div>

      {/* ── Layout ──────────────────────────────── */}
      <div className={styles.guideLayout}>
        {/* Sidebar TOC */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarTitle}>{t("guide.sidebarTitle")}</div>
          <ul className={styles.tocList}>
            {CATEGORIES.map((cat) => (
              <li key={cat.id} className={styles.tocItem}>
                <a
                  href={`#section-${cat.id}`}
                  className={`${styles.tocLink} ${activeSection === cat.id ? styles.tocLinkActive : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(cat.id);
                  }}
                >
                  <span>{cat.label}</span>
                  <span className={styles.tocCount}>{cat.slides.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className={styles.mainContent}>
          {CATEGORIES.map((cat) => (
            <section
              key={cat.id}
              id={`section-${cat.id}`}
              className={styles.categorySection}
              ref={(el) => (sectionRefs.current[cat.id] = el)}
            >
              <div className={styles.categoryHeader}>
                <div className={styles.categoryBadge}>
                  {cat.icon} {cat.label}
                </div>
                <h2 className={styles.categoryTitle}>
                  <span className={styles.categoryTitleAccent}>
                    {cat.label}
                  </span>
                </h2>
                <p className={styles.categoryDescription}>{cat.description}</p>
              </div>

              {cat.slides.map((slide, i) => (
                <SlideCard
                  key={i}
                  slide={slide}
                  whyLabel={t("guide.whyLabel")}
                  decisionsLabel={t("guide.decisionsLabel")}
                  sysElemLabel={t("guide.sysElemLabel") || "System Element"}
                  sysDescLabel={t("guide.sysDescLabel") || "Description"}
                />
              ))}

              {/* Image gallery for overview with multiple images */}
              {cat.id === "overview" && (
                <div className={styles.imageGallery}>
                  {[
                    "/product/Group 1171275951.png",
                    "/product/Group 1171275952.png",
                    "/product/Group 1171275953.png",
                  ].map((src, i) => (
                    <Image
                      key={i}
                      src={src}
                      alt={`Vetop overview ${i + 1}`}
                      width={600}
                      height={400}
                      className={styles.galleryImage}
                      style={{ width: "100%", height: "auto" }}
                    />
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* ── Summary Index ─────────────────────── */}
          <section id="section-summary" className={styles.summarySection}>
            <div className={styles.categoryHeader}>
              <div className={styles.categoryBadge}>
                {t("guide.summaryBadge")}
              </div>
              <h2 className={styles.categoryTitle}>
                <span className={styles.categoryTitleAccent}>
                  {t("guide.summaryTitle1")}
                </span>{" "}
                {t("guide.summaryTitle2")}
              </h2>
              <p className={styles.categoryDescription}>
                {t("guide.summaryDesc")}
              </p>
            </div>

            <table className={styles.summaryTable}>
              <thead>
                <tr>
                  <th>{t("guide.tableNum")}</th>
                  <th>{t("guide.tableCategory")}</th>
                  <th>{t("guide.tableTitle")}</th>
                </tr>
              </thead>
              <tbody>
                {SUMMARY_INDEX.map((item, i) => (
                  <tr key={i}>
                    <td>
                      <strong>{item.num}</strong>
                    </td>
                    <td>
                      <span className={styles.summaryCategoryBadge}>
                        {item.category}
                      </span>
                    </td>
                    <td>{item.title}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </main>
      </div>

      {/* ── Back to Top ─────────────────────────── */}
      <button
        className={`${styles.backToTop} ${showBackToTop ? styles.backToTopVisible : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        ↑
      </button>

      <Footer />
    </>
  );
}
