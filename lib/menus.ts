export type MenuLink = { t: string; d: string; href: string };
export type MenuCol = { title: string; links: MenuLink[] };
export type MenuPromo = { kicker: string; title: string; body: string; cta: string; href: string };

export type Menu = { cols: MenuCol[]; promo: MenuPromo };

const L = (t: string, d: string, href: string): MenuLink => ({ t, d, href });

export const menus: Record<string, Menu> = {
  Owners: {
    cols: [
      {
        title: "Why RentSimple",
        links: [
          L("Who we are", "Local, independent, since 2009", "/#what-is-rentsimple"),
          L("Our guarantees", "Rent, eviction, pet and happiness", "/#guarantees"),
          L("Recently rented", "Homes we just leased", "/#reviews"),
          L("Meet the team", "Your dedicated managers", "/#team"),
        ],
      },
      {
        title: "How it works",
        links: [
          L("Our process", "From analysis to rent day", "/#estimate"),
          L("Rent-ready standards", "How we prep your home", "/#estimate"),
          L("Owner handbook", "Everything in one guide", "/#blog"),
          L("Owner FAQs", "Straight answers", "/#faq"),
        ],
      },
      {
        title: "Programs",
        links: [
          L("Military & Foreign Service", "First 2 months’ fees waived", "/#military"),
          L("Client referral program", "Get rewarded for referrals", "/#estimate"),
          L("RentSimple Gives Back", "Our community work", "/#team"),
          L("Owner portal", "Statements and reports", "/#estimate"),
        ],
      },
    ],
    promo: {
      kicker: "Free for owners",
      title: "What could your home rent for?",
      body: "Get an instant rent estimate, then a free local rental analysis.",
      cta: "Get my free analysis",
      href: "/#estimate",
    },
  },
  Services: {
    cols: [
      {
        title: "Leasing",
        links: [
          L("Property leasing", "Listed on 50+ sites", "/#services"),
          L("Tenant screening", "Credit, criminal and pet", "/#services"),
          L("Professional listing photos", "HD photography", "/#services"),
        ],
      },
      {
        title: "Management",
        links: [
          L("Maintenance & inspections", "24/7 line, vetted vendors", "/#services"),
          L("Rent collection", "Online pay, ACH to you", "/#services"),
          L("Accounting & statements", "Monthly and year-end", "/#services"),
        ],
      },
      {
        title: "Marketing",
        links: [
          L("Zillow 3D home tours", "Walk-throughs online", "/#services"),
          L("HD video tours", "On the Lease Fast plan", "/pricing"),
          L("Zillow Premier placement", "Top of the results", "/#services"),
        ],
      },
    ],
    promo: {
      kicker: "Simple pricing",
      title: "From 6.5% of monthly rent.",
      body: "Every plan includes every service and all four guarantees.",
      cta: "Compare plans",
      href: "/pricing",
    },
  },
  Pricing: {
    cols: [
      {
        title: "Plans",
        links: [
          L("Lease Fast — 6.5%", "17-day quick lease guarantee", "/pricing"),
          L("Full Showcase — 8%", "Zillow 3D tour included", "/pricing"),
        ],
      },
      {
        title: "Fees",
        links: [
          L("One-time fees", "Setup, leasing, renewal", "/pricing#fees"),
          L("Military discount", "2 months free", "/pricing#fees"),
        ],
      },
      {
        title: "Tools",
        links: [
          L("Fee calculator", "See your monthly cost", "/pricing#calculator"),
          L("Instant rent estimate", "In under a minute", "/#estimate"),
        ],
      },
    ],
    promo: {
      kicker: "Compare",
      title: "Less than the 8–10% industry average.",
      body: "With more guarantees included.",
      cta: "See pricing",
      href: "/pricing",
    },
  },
  "Service areas": {
    cols: [
      {
        title: "Loudoun",
        links: [
          L("Ashburn", "", "/#areas"),
          L("Aldie", "", "/#areas"),
          L("Stone Ridge", "", "/#areas"),
          L("One Loudoun", "", "/#areas"),
        ],
      },
      {
        title: "Fairfax",
        links: [
          L("Fairfax", "", "/#areas"),
          L("Reston & Herndon", "", "/#areas"),
          L("McLean", "", "/#areas"),
          L("Burke & Springfield", "", "/#areas"),
        ],
      },
      {
        title: "Prince William & inner NoVA",
        links: [
          L("Gainesville & Haymarket", "", "/#areas"),
          L("Bristow", "", "/#areas"),
          L("Arlington", "", "/#areas"),
          L("Alexandria", "", "/#areas"),
        ],
      },
    ],
    promo: {
      kicker: "3 local offices",
      title: "Herndon, Gainesville and Arlington.",
      body: "One team that knows your street’s rents.",
      cta: "See all areas",
      href: "/#areas",
    },
  },
  Residents: {
    cols: [
      {
        title: "Find a home",
        links: [
          L("Available rentals", "Browse current listings", "/#estimate"),
          L("Apply online", "Fast, secure application", "/#estimate"),
        ],
      },
      {
        title: "Living here",
        links: [
          L("Maintenance request", "Submit 24/7", "tel:7035746119"),
          L("Pay rent", "Resident portal", "/#estimate"),
          L("Resident info", "Policies and move-out", "/#faq"),
        ],
      },
      {
        title: "Help",
        links: [
          L("Resident FAQs", "Common questions", "/#faq"),
          L("Contact us", "(703) 574-6119", "tel:7035746119"),
        ],
      },
    ],
    promo: {
      kicker: "For residents",
      title: "Looking for your next home?",
      body: "See every RentSimple rental available right now.",
      cta: "View available rentals",
      href: "/#estimate",
    },
  },
  Resources: {
    cols: [
      {
        title: "Learn",
        links: [
          L("Blog", "Guides for NoVA landlords", "/#blog"),
          L("Owner handbook", "The full playbook", "/#blog"),
        ],
      },
      {
        title: "Tools",
        links: [
          L("Free rental analysis", "Local pricing", "/#estimate"),
          L("Instant rent estimate", "Under a minute", "/#estimate"),
        ],
      },
      {
        title: "Support",
        links: [
          L("Owner FAQs", "Straight answers", "/#faq"),
          L("Owner portal", "Log in", "/#estimate"),
        ],
      },
    ],
    promo: {
      kicker: "New on the blog",
      title: "Keep your home as a rental after you move?",
      body: "What to weigh before you sell.",
      cta: "Read the guide",
      href: "https://rentsimplepm.com/blog/should-you-keep-your-home-as-a-rental-after-moving/",
    },
  },
};

export const menuTabs = Object.keys(menus);
