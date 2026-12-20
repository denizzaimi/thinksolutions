import type { Language } from "./translations";
import { createOtherWorkTranslations } from "./workTranslationsOther";

export type WorkProjectCopy = {
  name: string;
  category?: string;
  description: string;
  tagline: string;
};

export type CaseStudyCopy = {
  backToWork: string;
  navAria: string;
  visitWebsite: string;
  projects: Record<string, WorkProjectCopy>;
  drite: {
    description: string[];
    overview: string[];
    discoverKicker: string;
    discoverTitle: string;
    discover: string[];
    navigateKicker: string;
    navigateTitle: string;
    navigate: string[];
    returnKicker: string;
    returnTitle: string;
    returnCopy: string[];
    imageAlts: string[];
  };
  ski: {
    intro: string;
    websiteKicker: string;
    websiteTitle: string;
    website: string[];
    rentalAlt: string;
    builtKicker: string;
    builtTitle: string;
    built: string[];
    heroAlt: string;
  };
  superstore: {
    intro: string;
    overviewKicker: string;
    overviewTitle: string;
    metricsAria: string;
    metricLabels: string[];
    overview: string;
    galleryAria: string;
    gallery: { alt: string; caption: string }[];
    filtersKicker: string;
    filtersTitle: string;
    filters: string;
    customerKicker: string;
    customerTitle: string;
    customer: string;
    sourceKicker: string;
    sourceTitle: string;
    source: string;
  };
  social: {
    descriptions: string[];
    intro: string[];
    heading: string;
    headingIntro: string;
    accounts: { focus: string; description: string }[];
    closingTitle: string;
    closing: string;
    galleryAria: string;
    profileAlt: string;
  };
};

const englishWorkTranslations: CaseStudyCopy = {
  backToWork: "Back to Our Work",
  navAria: "Case study navigation",
  visitWebsite: "Visit live website",
  projects: {
    "ski-rent-forest": {
      name: "Ski Rent Forest",
      category: "Web Development",
      description: "A multilingual website for ski rentals and private lessons in Popova Šapka.",
      tagline: "A clear digital storefront for equipment rentals and ski lessons.",
    },
    "drite-guide": {
      name: "Dritë Guide",
      description: "A mobile travel guide designed to help people explore Albania with less effort and more confidence.",
      tagline: "A digital travel guide built to make discovering Albania easier.",
    },
    "social-media-management": {
      name: "Social Media Management",
      description: "Growing distinct audiences through focused content for automotive, travel, and football communities.",
      tagline: "Four niche pages. One thoughtful content strategy.",
    },
    "superstore-sales-dashboard": {
      name: "Superstore Sales Dashboard",
      category: "Data Solutions",
      description: "An interactive Power BI dashboard for exploring Superstore sales, profit, discounts, and customer records.",
      tagline: "Turning Superstore order data into an interactive view of sales and profitability.",
    },
  },
  drite: {
    description: [
      "Dritë Guide is a modern travel app built to help people discover Albania beyond the obvious tourist spots.",
      "It brings beaches, restaurants, cafés, hotels, bars, cultural sites, hidden gems, and other local places into one experience for discovery, trip planning, and recommendations.",
    ],
    overview: [
      "Planning a trip to Albania can mean bouncing between Google Maps, Instagram, TikTok, travel blogs, and messages from friends. The useful information is there, but it is scattered across too many places to become a simple plan.",
      "Dritë Guide gathers that discovery into one focused experience. Choose a city or category, find places that interest you, save them, and return to those choices when it is time to shape the trip.",
      "The product is not simply a directory of locations. It is a digital companion for experiencing Albania, built around local context, practical planning, and the small discoveries that make a journey personal.",
    ],
    discoverKicker: "Discover",
    discoverTitle: "Start with the places that make a trip memorable.",
    discover: [
      "The Explore view gives people a direct way into Albania's cities, coastal towns, cafés, hotels, beaches, and lesser-known stops.",
      "Familiar categories keep the interface quick to scan, while destination cards make each choice feel visual and specific.",
    ],
    navigateKicker: "Navigate",
    navigateTitle: "See the wider journey without losing the detail.",
    navigate: [
      "The map gives travellers a clearer sense of how places relate to one another across the country. Markers turn browsing into spatial planning.",
      "When a place feels right, it can be saved for later. That turns inspiration into a personal shortlist.",
    ],
    returnKicker: "Return",
    returnTitle: "Keep useful places close, even after the first search.",
    returnCopy: [
      "Saving places lets a casual browse become a shortlist. Account tools help people carry that list across devices and discover recommendations.",
      "The rhythm is simple: discover, save, plan, explore, and share. Dritë Guide becomes a growing travel discovery loop built around Albania.",
    ],
    imageAlts: ["Drite Guide home screen", "Drite Guide explore screen", "Drite Guide interactive map", "Drite Guide saved places", "Drite Guide account screen"],
  },
  ski: {
    intro: "A responsive website for a ski-rental business on Popova Šapka, Tetovo. It brings equipment, daily rental prices, private instruction, and location details into one easy-to-use experience.",
    websiteKicker: "The website",
    websiteTitle: "From equipment browse to a visit at the shop.",
    website: [
      "Ski Rent Forest needed a practical web presence that visitors could understand quickly. The site presents equipment, a daily bundle, lesson options, opening hours, and contact details without unnecessary steps.",
      "The experience is designed for tourists and local skiers alike, with English, Macedonian, and Albanian options and a responsive layout.",
    ],
    rentalAlt: "Ski Rent Forest equipment rental prices and daily ski bundle",
    builtKicker: "What we built",
    builtTitle: "Simple information, available in every language.",
    built: [
      "The equipment catalogue uses the same product data for the shop and homepage, with daily prices for skis, boots, poles, goggles, gloves, helmets, pants, and jackets.",
      "The interface includes private-instructor information, a call-or-visit reservation flow, opening hours from 07:00 to 15:00, a phone link, and a map search.",
    ],
    heroAlt: "Ski Rent Forest website hero",
  },
  superstore: {
    intro: "This Power BI report turns the Superstore order dataset into an interactive overview of sales and profitability. Region, state, category, and customer filters make it possible to move from the full picture to individual records.",
    overviewKicker: "Dashboard overview",
    overviewTitle: "See performance by state, then explore the records behind it.",
    metricsAria: "Dashboard summary metrics",
    metricLabels: ["Total profit", "Total sales", "Discount"],
    overview: "In the unfiltered view, California and New York lead the profit chart at about $76.4K and $74.0K. The table lists customer details, while the map plots locations.",
    galleryAria: "Superstore dashboard screenshots",
    gallery: [
      { alt: "Power BI Superstore dashboard with summary metrics, state profit chart, customer table, and map", caption: "The overview combines headline KPIs, state-level profit, customer details, and geographic distribution." },
      { alt: "Power BI dashboard with the State filter expanded", caption: "The State slicer exposes sales by state and can be used alongside Region and Category filters." },
      { alt: "Power BI dashboard filtered to customer John Murray", caption: "Filtering to John Murray updates the cards, profit chart, customer records, and map together." },
    ],
    filtersKicker: "Interactive filters",
    filtersTitle: "Compare regions, states, categories, and customers.",
    filters: "The report includes Region, State, and Category slicers, plus a customer search. The open state filter shows sales totals beside state names.",
    customerKicker: "Customer-level view",
    customerTitle: "Follow one customer through the report.",
    customer: "With John Murray selected, the dashboard shows $7.63K in sales, $1.57K in profit, and 2.4 in discounts, alongside 13 matching records.",
    sourceKicker: "Source data",
    sourceTitle: "Bring us the data you have. We’ll help make sense of it.",
    source: "Even when data is messy or spread across different files, we can organize it and turn it into clear, useful insights. For this project, an existing Superstore dataset was shaped into an interactive Power BI report.",
  },
  social: {
    descriptions: [
      "We manage niche social communities with a tailored content direction for each audience, from performance cars and motorcycles to Albanian travel and football culture.",
      "The work focuses on a consistent point of view, relevant publishing, and content that gives every page its own voice.",
    ],
    intro: [
      "Good social management starts with knowing who a page is for. Each account has its own subject, visual language, and community.",
      "Across these pages, we balance recognisable content formats with enough variety to keep the feeds alive, useful, and true to their niche.",
    ],
    heading: "Four communities, each with its own voice.",
    headingIntro: "The accounts are managed as distinct editorial spaces, not as copies of the same content plan.",
    accounts: [
      { focus: "Supercar culture", description: "A high-performance car page built around rare vehicles, design, and automotive culture." },
      { focus: "Motorcycle culture", description: "A motorcycle-focused page for riders and enthusiasts who follow machines, builds, and road culture." },
      { focus: "Travel discovery", description: "The social presence for Dritë Guide, sharing Albania through practical travel ideas and local discoveries." },
      { focus: "Football community", description: "A football page built around current conversation, match culture, and the game people follow every day." },
    ],
    closingTitle: "Built for relevance, not just reach.",
    closing: "The strongest pages feel native to the communities they serve. That means understanding the subject, respecting the audience's taste, and publishing with a rhythm that gives people a reason to come back.",
    galleryAria: "Managed social media accounts",
    profileAlt: "Instagram profile",
  },
};

export const workTranslations: Record<Language, CaseStudyCopy> = {
  en: englishWorkTranslations,
  ...createOtherWorkTranslations(englishWorkTranslations),
};
