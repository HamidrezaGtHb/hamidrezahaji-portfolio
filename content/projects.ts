import type { Lang } from './i18n';
export type SectionShot = { src: string; cap: string; ratio?: 'landscape' | 'wide' | 'square' | 'still' | 'portrait' };
export type ProjectSection = { n: string; h: string; p: string; img?: string; shots?: SectionShot[] };
export type ProjectLocale = { title: string; tag: string; metaLine: string; coverAlt: string; hero: string; meta: [string, string][]; sections: ProjectSection[] };
export type ProjectImages = { home?: string; homeMobile?: string; work?: string; s?: string[] };
/** `featured`: show on the homepage work scroller. Flip to true once a project has a real cover image. */
export type Project = { slug: string; featured: boolean; bg: string; fg: string; bgSoft: string; year: string; img: ProjectImages; en: ProjectLocale; de: ProjectLocale };
/** Optimized images live in /public/work/<slug>/{cover,sections}/. Originals in images/<slug>/. */
export const IMG = '/work/';
export const PROJECTS: Project[] = [
 {
  slug: "palphone",
  featured: true,
  bg: "#B8233F",
  fg: "#FBE9ED",
  bgSoft: "#F6E4E8",
  year: "2022",
  img: {
   home: "palphone/cover/home-desktop.jpg",
   homeMobile: "palphone/cover/home-mobile.jpg",
   work: "palphone/cover/work-desktop.jpg",
  },
  en: {
   title: "Palphone",
   tag: "Led the UX/UI team: rebuilt navigation around active conversations and set up a shared component library.",
   metaLine: "Voice app · iOS, Android · 2022",
   coverAlt: "Palphone character-selection screen on a phone, between two people on a call",
   hero: "Palphone screens",
   meta: [
    [
     "Role",
     "UX/UI Designer · Lead"
    ],
    [
     "Timeline",
     "May – Oct 2022"
    ],
    [
     "Platform",
     "iOS · Android"
    ],
    [
     "Tools",
     "Figma · Sketch · Photoshop · Illustrator"
    ]
   ],
   sections: [
    {
     n: "01 · Context",
     h: "A platform that lets people talk anonymously with real humans — safely and privately.",
     p: "Palphone connects strangers for voice conversations without accounts or personal data. I joined as design lead, owning the UX/UI team, planning, and the brand identity.",
     img: "Onboarding & final UI",
     shots: [{ src: "palphone/sections/01-context.jpg", cap: "Onboarding & final UI" }]
    },
    {
     n: "02 · Challenge",
     h: "No sign-up, no personal data, voice before chat — and still feel effortless.",
     p: "The brief: a minimal, friendly app with no registration and no data capture, focused on speech rather than text. A research team already existed, so the design had to be built directly on their findings — plus a brand identity from scratch.",
     img: "Early sketches",
     shots: [{ src: "palphone/sections/02-sketches.jpg", cap: "Early sketches" }, { src: "palphone/sections/02-wireframes.jpg", cap: "Wireframes" }]
    },
    {
     n: "03 · Approach",
     h: "Find the shortest path from opening the app to being in a conversation.",
     p: "I produced several directions and ran brainstorming sessions with a small technical team. We chose the flow that asks the least of the user before connecting them; chat stayed, video and image sharing were deliberately excluded; a feedback loop flags and removes fake users. The work was planned in three sprints covering the first release, logo and character design.",
     img: "User flow",
     shots: [{ src: "palphone/sections/03-user-flow.jpg", cap: "User flow" }, { src: "palphone/sections/03-sprint-plan.jpg", cap: "Three-sprint plan" }]
    },
    {
     n: "04 · Outcome",
     h: "Positive feedback on intuitive usability — and a team that shipped faster.",
     p: "Leading brainstorming, working closely with a UX designer on the next version and with the front-end team on hand-off made the product calmer and the release smoother.",
     img: "Shipped UI · dark",
     shots: [{ src: "palphone/sections/04-outcome.jpg", cap: "Shipped UI · dark" }]
    },
    {
     n: "05 · Learnings",
     h: "My first design-lead role — where alignment mattered more than tooling.",
     p: "This was where I moved from executing screens to leading a team. Facilitating brainstorming, pairing with a UX designer on the next version and staying close to front-end during hand-off shaped the result more than any single design decision. Fluency in Figma kept my pace up — but the real growth was guiding a group toward the simplest flow and getting it shipped."
    }
   ]
  },
  de: {
   title: "Palphone",
   tag: "UX/UI-Team geleitet: Navigation rund um aktive Gespräche neu aufgebaut und eine gemeinsame Komponentenbibliothek eingeführt.",
   metaLine: "Sprach-App · iOS, Android · 2022",
   coverAlt: "Palphone Charakterauswahl auf einem Smartphone, zwischen zwei telefonierenden Personen",
   hero: "Palphone-Screens",
   meta: [
    [
     "Rolle",
     "UX/UI Designer · Lead"
    ],
    [
     "Zeitraum",
     "Mai – Okt. 2022"
    ],
    [
     "Plattform",
     "iOS · Android"
    ],
    [
     "Tools",
     "Figma · Sketch · Photoshop · Illustrator"
    ]
   ],
   sections: [
    {
     n: "01 · Kontext",
     h: "Eine Plattform, die es ermöglicht, anonym mit echten Menschen zu sprechen – sicher und privat.",
     p: "Palphone verbindet Fremde zu Sprachgesprächen, ohne Konto und ohne persönliche Daten. Ich kam als Design Lead: Verantwortung für UX/UI-Team, Planung und Brand Identity.",
     img: "Onboarding & finale UI",
     shots: [{ src: "palphone/sections/01-context.jpg", cap: "Onboarding & finale UI" }]
    },
    {
     n: "02 · Herausforderung",
     h: "Ohne Anmeldung, ohne Datenerfassung, Sprache vor Chat – und trotzdem mühelos.",
     p: "Die Aufgabe: eine minimalistische, benutzerfreundliche App ohne Registrierung, fokussiert auf sprachbasierte Kommunikation statt Chat. Ein Research-Team war vorhanden, das Design baute direkt auf dessen Ergebnissen auf – plus Entwicklung des Brand Identity Designs.",
     img: "Frühe Skizzen",
     shots: [{ src: "palphone/sections/02-sketches.jpg", cap: "Frühe Skizzen" }, { src: "palphone/sections/02-wireframes.jpg", cap: "Wireframes" }]
    },
    {
     n: "03 · Ansatz",
     h: "Den kürzesten Weg vom App-Start bis ins Gespräch finden.",
     p: "Ich erstellte mehrere Designs und führte Brainstorming-Sitzungen mit einem technischen Team. Entscheidung: der Flow, der vom Nutzer am wenigsten verlangt; Chat bleibt, Videoanrufe und Bildübertragung bewusst ausgeschlossen; Nutzer-Feedback identifiziert und entfernt unechte Profile. Geplant in drei Sprints: erstes Release, Logo, Charakterdesign.",
     img: "User-Flow",
     shots: [{ src: "palphone/sections/03-user-flow.jpg", cap: "User-Flow" }, { src: "palphone/sections/03-sprint-plan.jpg", cap: "Drei-Sprint-Plan" }]
    },
    {
     n: "04 · Ergebnis",
     h: "Positives Feedback zu intuitiver Bedienung – und ein Team, das schneller liefert.",
     p: "Leitung der Brainstormings, enge Zusammenarbeit mit einem UX-Designer an der nächsten Version und mit dem Frontend-Team bei der Umsetzung machten das Produkt ruhiger und den Release reibungsloser.",
     img: "Finale UI · Dark",
     shots: [{ src: "palphone/sections/04-outcome.jpg", cap: "Finale UI · Dark" }]
    },
    {
     n: "05 · Learnings",
     h: "Meine erste Rolle als Design Lead – Abstimmung zählte mehr als Werkzeuge.",
     p: "Hier wechselte ich vom Umsetzen einzelner Screens zum Führen eines Teams. Brainstormings zu moderieren, mit einem UX-Designer an der nächsten Version zu arbeiten und beim Hand-off eng mit dem Frontend zu bleiben, prägte das Ergebnis mehr als jede einzelne Design-Entscheidung. Figma-Routine hielt mein Tempo hoch – der eigentliche Fortschritt lag darin, ein Team zum einfachsten Flow zu führen und ihn auszuliefern."
    }
   ]
  }
 },
 {
  slug: "marefat",
  featured: true,
  bg: "#4F6B3A",
  fg: "#EEF3E8",
  bgSoft: "#E9EEE3",
  year: "2025",
  img: {
   home: "marefat/cover/home-desktop.jpg",
   homeMobile: "marefat/cover/home-mobile.jpg",
  },
  en: {
   title: "Marefat Pilgrimage",
   tag: "Designed, built and run solo with AI: booking, payments and ongoing support.",
   metaLine: "Booking website · Web · 2025",
   coverAlt: "Marefat Pilgrimage booking website on a laptop",
   hero: "hero: homepage on laptop + phone",
   meta: [
    [
     "Role",
     "Designer & Builder"
    ],
    [
     "Year",
     "2025"
    ],
    [
     "Platform",
     "Web · marefatpilgrimage.com"
    ],
    [
     "Scope",
     "UX · UI · Build · Payments · Support"
    ]
   ],
   sections: [
    {
     n: "01 · Context",
     h: "A pilgrimage travel service needed a site that actually takes bookings — not a brochure.",
     p: "I designed the brand, the site and the flows, then built it with AI-assisted development and integrated payment and service providers.",
     img: "sitemap + booking flow"
    },
    {
     n: "02 · Build",
     h: "Design system first, then components, then integrations.",
     p: "Tokens and components kept the AI-generated code consistent. Payment, forms and notifications are wired to third-party services; I run and maintain it since launch.",
     img: "design system + component set"
    },
    {
     n: "03 · Outcome",
     h: "Live and in use, supported for four months and counting.",
     p: "Real bookings flow through the site. The project proves I can take a product from concept to running production — and keep it running.",
     img: "live pages: home, packages, checkout"
    }
   ]
  },
  de: {
   title: "Marefat Pilgrimage",
   tag: "Allein gestaltet, mit KI gebaut und betrieben: Buchung, Zahlungen und laufender Support.",
   metaLine: "Buchungswebsite · Web · 2025",
   coverAlt: "Buchungswebsite von Marefat Pilgrimage auf einem Laptop",
   hero: "Hero: Startseite auf Laptop + Phone",
   meta: [
    [
     "Rolle",
     "Designer & Builder"
    ],
    [
     "Jahr",
     "2025"
    ],
    [
     "Plattform",
     "Web · marefatpilgrimage.com"
    ],
    [
     "Umfang",
     "UX · UI · Build · Zahlungen · Support"
    ]
   ],
   sections: [
    {
     n: "01 · Kontext",
     h: "Ein Pilgerreise-Service brauchte eine Website, die wirklich Buchungen annimmt – keine Broschüre.",
     p: "Ich habe Marke, Website und Flows gestaltet und anschließend mit KI-gestützter Entwicklung gebaut, inklusive Zahlungs- und Service-Integrationen.",
     img: "Sitemap + Buchungsflow"
    },
    {
     n: "02 · Build",
     h: "Erst Designsystem, dann Komponenten, dann Integrationen.",
     p: "Tokens und Komponenten hielten den KI-generierten Code konsistent. Zahlung, Formulare und Benachrichtigungen laufen über Drittanbieter; ich betreibe und pflege die Seite seit dem Launch.",
     img: "Designsystem + Komponenten"
    },
    {
     n: "03 · Ergebnis",
     h: "Live und im Einsatz, seit vier Monaten betreut.",
     p: "Echte Buchungen laufen über die Seite. Das Projekt zeigt: Ich bringe ein Produkt vom Konzept in die Produktion – und halte es am Laufen.",
     img: "Live-Seiten: Home, Pakete, Checkout"
    }
   ]
  }
 },
 {
  slug: "leitner",
  featured: false,
  bg: "#8C877E",
  fg: "#FBEFE8",
  bgSoft: "#F3E6DE",
  year: "2025",
  img: {},
  en: {
   title: "Leitner",
   tag: "Persian–German flashcards with AI-generated content and RTL/LTR switching. In daily use.",
   metaLine: "Vocabulary app · Mobile web · 2025",
   coverAlt: "Leitner app showing a German vocabulary card with its generated back",
   hero: "hero: card front/back on two phones",
   meta: [
    [
     "Role",
     "Concept · Design · Build"
    ],
    [
     "Year",
     "2025"
    ],
    [
     "Platform",
     "Mobile web app"
    ],
    [
     "Scope",
     "Personal product"
    ]
   ],
   sections: [
    {
     n: "01 · Why",
     h: "My wife and I needed to learn German; every spaced-repetition app ignored Persian.",
     p: "So I built our own Leitner box. Type a German word, and AI writes the back of the card: translation, article, plural, example sentences — and suggests new words to learn.",
     img: "flow: add word → generated card"
    },
    {
     n: "02 · Design",
     h: "Zero-friction input, calm review sessions, bilingual typography that respects RTL.",
     p: "The current release focuses on the daily review loop and card generation. Mixed Persian/German type and right-to-left layout were the main UI challenges.",
     img: "UI: review session, RTL/LTR type"
    },
    {
     n: "03 · Next",
     h: "Phase 2: audio, shared decks, and a proper design system.",
     p: "Currently in personal use. The next phase adds pronunciation, deck sharing and refinement of the visual system.",
     img: "roadmap sketch"
    }
   ]
  },
  de: {
   title: "Leitner",
   tag: "Persisch-deutsche Karteikarten mit KI-generierten Inhalten und RTL/LTR-Umschaltung. Täglich im Einsatz.",
   metaLine: "Vokabel-App · Mobile Web · 2025",
   coverAlt: "Leitner-App mit einer deutschen Vokabelkarte und ihrer generierten Rückseite",
   hero: "Hero: Karte vorne/hinten auf zwei Phones",
   meta: [
    [
     "Rolle",
     "Konzept · Design · Build"
    ],
    [
     "Jahr",
     "2025"
    ],
    [
     "Plattform",
     "Mobile Web-App"
    ],
    [
     "Umfang",
     "Persönliches Produkt"
    ]
   ],
   sections: [
    {
     n: "01 · Warum",
     h: "Meine Frau und ich mussten Deutsch lernen; jede Spaced-Repetition-App ignorierte Persisch.",
     p: "Also baute ich unseren eigenen Leitner-Kasten. Ein deutsches Wort eingeben – die KI schreibt die Rückseite: Übersetzung, Artikel, Plural, Beispielsätze – und schlägt neue Wörter vor.",
     img: "Flow: Wort hinzufügen → generierte Karte"
    },
    {
     n: "02 · Design",
     h: "Reibungslose Eingabe, ruhige Lernsessions, zweisprachige Typografie mit RTL.",
     p: "Das aktuelle Release konzentriert sich auf die tägliche Wiederholungsschleife und Kartengenerierung. Gemischte persisch/deutsche Schrift und Rechts-nach-links-Layout waren die UI-Herausforderungen.",
     img: "UI: Lernsession, RTL/LTR Schrift"
    },
    {
     n: "03 · Nächste Schritte",
     h: "Phase 2: Audio, geteilte Decks und ein richtiges Designsystem.",
     p: "Aktuell im privaten Einsatz. Die nächste Phase bringt Aussprache, Deck-Sharing und die Verfeinerung des visuellen Systems.",
     img: "Roadmap-Skizze"
    }
   ]
  }
 },
 {
  slug: "tabassom",
  featured: true,
  bg: "#3B2E6B",
  fg: "#EEEAF6",
  bgSoft: "#ECE8F3",
  year: "2021",
  img: {},
  en: {
   title: "Tabassom",
   tag: "Video courses and certificates for the stock exchange’s PR and information company: course discovery, learning paths and certification.",
   metaLine: "Learning platform · Web · 2021",
   coverAlt: "Tabassom learning platform home page in light mode",
   hero: "Tabassom screens",
   meta: [
    [
     "Role",
     "UX/UI Designer (freelance)"
    ],
    [
     "Timeline",
     "Jun – Dec 2021"
    ],
    [
     "Platform",
     "Responsive web"
    ],
    [
     "Tools",
     "Sketch · Zeplin · Adobe CC"
    ]
   ],
   sections: [
    {
     n: "01 · Context",
     h: "A platform where people find trading videos, learn, and earn certificates.",
     p: "Commissioned by the public-relations and information company of the Iranian securities authority, the platform simplifies video-based fundamental analysis so users understand complex company data.",
     img: "Home · light mode"
    },
    {
     n: "02 · Challenge",
     h: "Guide beginners toward indirect investment — and make instructors look like one team.",
     p: "Priorities were user education, stock recommendations and steering people to indirect investment. Photos shot by many instructors had to be harmonised, the best lecturers convinced to join, and an external tech team needed fast, unambiguous answers.",
     img: "Home · dark mode"
    },
    {
     n: "03 · Approach",
     h: "Search, the indirect-investment path and the certificate — all on the home page.",
     p: "I designed a dominant hero and sent it with photo do’s and don’ts to partners, built a regularly updated experts section, and documented every screen, the design system and the flowchart in Zeplin with in-place comments and answers.",
     img: "Mobile · light"
    },
    {
     n: "04 · Learnings",
     h: "A crash course in exchanges, bureaucracy and remote collaboration.",
     p: "Working inside the exchange’s PR team taught me trading concepts and its approval processes; Zeplin skills deepened. Implementation was postponed a year for organisational reasons — the design was complete.",
     img: "Mobile · dark"
    }
   ]
  },
  de: {
   title: "Tabassom",
   tag: "Videokurse und Zertifikate für die PR- und Informationsgesellschaft der Börse: Kurssuche, Lernpfade und Zertifizierung.",
   metaLine: "Lernplattform · Web · 2021",
   coverAlt: "Startseite der Lernplattform Tabassom im Light-Mode",
   hero: "Tabassom-Screens",
   meta: [
    [
     "Rolle",
     "UX/UI Designer (freelance)"
    ],
    [
     "Zeitraum",
     "Juni – Dez. 2021"
    ],
    [
     "Plattform",
     "Responsives Web"
    ],
    [
     "Tools",
     "Sketch · Zeplin · Adobe CC"
    ]
   ],
   sections: [
    {
     n: "01 · Kontext",
     h: "Eine Plattform, auf der man Trading-Videos findet, lernt und Zertifikate erhält.",
     p: "Im Auftrag der Public-Relations- und Informationsgesellschaft der iranischen Wertpapieraufsicht vereinfacht die Plattform video-basierte Fundamentalanalyse, damit Nutzer komplexe Unternehmensinformationen verstehen.",
     img: "Home · Lightmode"
    },
    {
     n: "02 · Herausforderung",
     h: "Einsteiger zur indirekten Investition führen – und Dozenten wie ein Team wirken lassen.",
     p: "Prioritäten: Benutzerschulung, Aktienempfehlungen und Nutzerführung zur indirekten Investition. Fotos vieler Dozenten mussten harmonisiert, die besten Dozenten überzeugt und ein externes Tech-Team schnell und eindeutig beantwortet werden.",
     img: "Home · Darkmode"
    },
    {
     n: "03 · Ansatz",
     h: "Suche, Weg zur indirekten Investition und Zertifikat – alles auf der Startseite.",
     p: "Ich entwarf ein dominierendes Bild und schickte es mit Do’s and Don’ts an Partner, baute einen regelmäßig aktualisierten Expertenbereich und dokumentierte alle Entwürfe, das Designsystem und den Flowchart in Zeplin – mit Kommentaren direkt auf den Screens.",
     img: "Mobile · Light"
    },
    {
     n: "04 · Learnings",
     h: "Ein Crashkurs in Börse, Bürokratie und Remote-Zusammenarbeit.",
     p: "Die Arbeit im PR-Team der Börse vermittelte Handelskonzepte und Freigabeprozesse; die Zeplin-Kenntnisse wurden vertieft. Die Umsetzung wurde aus organisatorischen Gründen um ein Jahr verschoben – das Design war fertig.",
     img: "Mobile · Dark"
    }
   ]
  }
 },
 {
  slug: "identity",
  featured: true,
  bg: "#2A2826",
  fg: "#F7F5F1",
  bgSoft: "#E9E7E2",
  year: "2013–",
  img: {},
  en: {
   title: "Brand Identity",
   tag: "Logos and corporate identity for Golrang, digital companies and many start-ups — alongside product work since 2013.",
   metaLine: "Branding · Logos · {2013–}",
   coverAlt: "Selection of logo marks and corporate identity applications",
   hero: "Identity work",
   meta: [
    [
     "Role",
     "Brand & Logo Designer"
    ],
    [
     "Timeline",
     "2013 – today"
    ],
    [
     "Clients",
     "Golrang · TGA Tour & Travel · Aria Travel Point · start-ups"
    ],
    [
     "Tools",
     "Illustrator · Photoshop"
    ]
   ],
   sections: [
    {
     n: "01 · Practice",
     h: "Identity design ran in parallel with app and interface work from the start.",
     p: "From large groups like Golrang to digital companies and start-ups, I designed logos, corporate design systems and social-media languages — the same craft that later fed into product design systems.",
     img: "Logo systems"
    },
    {
     n: "02 · Selected",
     h: "TGA Tour & Travel corporate design, Aria Travel Point logo, Palphone and Payman marks.",
     p: "Each identity is built as a system: mark, mono-colour versions, alternative backgrounds and application rules, so teams can use it without a designer in the room.",
     img: "Applications"
    }
   ]
  },
  de: {
   title: "Identitätsdesign",
   tag: "Logos und Corporate Identity für Golrang, Digitalunternehmen und zahlreiche Start-ups – parallel zur Produktarbeit seit 2013.",
   metaLine: "Branding · Logos · {seit 2013}",
   coverAlt: "Auswahl an Logos und Corporate-Design-Anwendungen",
   hero: "Identitätsarbeiten",
   meta: [
    [
     "Rolle",
     "Brand & Logo Designer"
    ],
    [
     "Zeitraum",
     "2013 – heute"
    ],
    [
     "Kunden",
     "Golrang · TGA Tour & Travel · Aria Travel Point · Start-ups"
    ],
    [
     "Tools",
     "Illustrator · Photoshop"
    ]
   ],
   sections: [
    {
     n: "01 · Praxis",
     h: "Identitätsdesign lief von Anfang an parallel zu App- und Interface-Arbeit.",
     p: "Von großen Unternehmen wie Golrang bis zu Digitalfirmen und Start-ups: Logos, Corporate-Design-Systeme und Social-Media-Sprachen – dasselbe Handwerk, das später in Produkt-Designsysteme einfloss.",
     img: "Logosysteme"
    },
    {
     n: "02 · Auswahl",
     h: "Corporate Design TGA Tour & Travel, Logo Aria Travel Point, Marken für Palphone und Payman.",
     p: "Jede Identität ist als System gebaut: Zeichen, Mono-Versionen, alternative Hintergründe und Anwendungsregeln, damit Teams sie ohne Designer im Raum nutzen können.",
     img: "Anwendungen"
    }
   ]
  }
 },
];
export const SKILL_ROWS = [
    { color: '#2A2826', items: ['User Research','User Flows','Wireframing','Prototyping','Usability Testing','Information Architecture'] },
    { color: '#8C877E', items: ['Design Systems','App Design','Responsive Web','Interaction','Motion','Accessibility'] },
    { color: '#2A2826', items: ['Branding','Corporate Design','Logo','Social Media','3D Visualisation','Marketing'] },
    { color: '#7A756D', items: ['Figma','Sketch','ProtoPie','Illustrator','Photoshop','Rhino 3D','V-Ray'] },
    { color: '#2A2826', items: ['HTML','CSS','JavaScript','React','Next.js','Supabase','AI Workflows'] }
];
export function localized(p: Project, lang: Lang) {
  const l = p[lang];
  return {
    ...p,
    ...l,
    homeSrc: p.img.home ? IMG + p.img.home : undefined,
    homeMobileSrc: p.img.homeMobile ? IMG + p.img.homeMobile : undefined,
    workSrc: p.img.work ? IMG + p.img.work : undefined,
    sections: l.sections.map((s, i) => ({
      ...s,
      src: p.img.s?.[i] ? IMG + p.img.s[i] : undefined,
      shots: s.shots?.map(sh => ({ ...sh, src: IMG + sh.src })),
    })),
    meta: l.meta.map(([k, v]) => ({ k, v })),
  };
}
export type LocalizedProject = ReturnType<typeof localized>;
/** When "true", the homepage lists every project instead of only `featured` ones. */
const SHOW_ALL = process.env.NEXT_PUBLIC_SHOW_ALL_PROJECTS === 'true';
/** Projects shown on the homepage scroller; its length also drives the section height and counters. */
export const HOME_PROJECTS = PROJECTS.filter(p => SHOW_ALL || p.featured);
export const HOME_COUNT = HOME_PROJECTS.length;
export function getProject(slug: string) { return PROJECTS.find(p => p.slug === slug); }
export function nextProject(slug: string) { const i = PROJECTS.findIndex(p => p.slug === slug); return PROJECTS[(i + 1) % PROJECTS.length]; }
