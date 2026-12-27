export const COMPANY = {
  name: "Apex Construction Group",
  shortName: "APEX",
  tagline: "Building Better. Building Stronger.",
  phoneDisplay: "(407) 555-0148",
  phoneHref: "tel:+14075550148",
  email: "build@apexconstruction.example",
  addressLines: ["1420 Commerce Boulevard, Suite 210", "Orlando, FL 32801"],
  hours: [
    { days: "Monday – Friday", time: "7:00 AM – 6:00 PM" },
    { days: "Saturday", time: "8:00 AM – 2:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
};

export type ServiceCategory = {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  projectType: string;
  items: string[];
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "residential",
    label: "Residential Construction",
    title: "Custom Homes & Residential Building",
    description:
      "From ground-up custom homes to additions and guest houses, we build Florida residences engineered for heat, humidity and storm season.",
    image: "/images/florida-home-3.jpg",
    imageAlt: "Completed modern Florida custom home with palm trees and stone driveway at dusk",
    projectType: "New Home Construction",
    items: [
      "Custom Home Construction",
      "New Home Building",
      "Home Additions",
      "Garage Construction",
      "ADU & Guest Houses",
      "Structural Modifications",
    ],
  },
  {
    id: "commercial",
    label: "Commercial Construction",
    title: "Commercial Buildings & Build-Outs",
    description:
      "Offices, retail, restaurants and warehouses built on schedule with clear budgets, permit coordination and accountable site management.",
    image: "/images/commercial-crane.jpg",
    imageAlt: "Commercial building under construction with tower cranes against a blue sky",
    projectType: "Commercial Construction",
    items: [
      "Commercial Buildings",
      "Office Construction",
      "Retail & Restaurant Build-Outs",
      "Warehouse Construction",
      "Tenant Improvements",
      "Property Improvements",
    ],
  },
  {
    id: "remodeling",
    label: "Remodeling & Renovation",
    title: "Home Remodeling & Renovation",
    description:
      "Kitchens, bathrooms and whole-home renovations that respect your existing structure while transforming how you live every day.",
    image: "/images/kitchen-dark.jpg",
    imageAlt: "Renovated luxury kitchen with dark cabinetry, island and pendant lighting",
    projectType: "Home Remodeling",
    items: [
      "Full Home Renovation",
      "Kitchen Remodeling",
      "Bathroom Remodeling",
      "Open-Concept Remodeling",
      "Room Additions",
      "Interior Reconstruction",
    ],
  },
  {
    id: "roofing",
    label: "Roofing & Exterior",
    title: "Roofing & Exterior Services",
    description:
      "Roof installation, replacement and repair in shingle, metal and flat systems — plus siding, exterior painting, fascia, soffit and gutters.",
    image: "/images/roofing-worker.jpg",
    imageAlt: "Roofing contractor in safety vest installing shingles on a residential roof",
    projectType: "Roofing",
    items: [
      "Roof Installation & Replacement",
      "Roof Repairs",
      "Shingle, Metal & Flat Roofing",
      "Siding Installation",
      "Exterior Painting",
      "Fascia, Soffit & Gutters",
    ],
  },
  {
    id: "concrete",
    label: "Concrete & Foundation",
    title: "Concrete & Foundation Work",
    description:
      "Foundations, slabs, driveways and patios poured and finished by crews who understand Florida soils, drainage and curing conditions.",
    image: "/images/concrete-pour.jpg",
    imageAlt: "Construction crew pouring and finishing a concrete foundation slab",
    projectType: "Concrete Work",
    items: [
      "Concrete Foundations & Slabs",
      "Driveways & Walkways",
      "Patios & Sidewalks",
      "Retaining Walls",
      "Foundation Repairs",
    ],
  },
  {
    id: "flooring",
    label: "Flooring & Interiors",
    title: "Flooring & Interior Finishing",
    description:
      "Tile, hardwood, vinyl and laminate flooring with drywall, ceilings, painting and finish carpentry completed to a crisp, clean standard.",
    image: "/images/flooring-install.jpg",
    imageAlt: "Installer laying hardwood flooring planks inside a home under renovation",
    projectType: "Flooring",
    items: [
      "Tile & Hardwood Flooring",
      "Vinyl & Laminate Flooring",
      "Drywall & Ceilings",
      "Interior Painting",
      "Trim & Finish Carpentry",
    ],
  },
  {
    id: "outdoor",
    label: "Outdoor Living",
    title: "Outdoor & Property Improvements",
    description:
      "Decks, pergolas, outdoor kitchens, pool decks and fencing that turn Florida's climate into your favourite room of the house.",
    image: "/images/pergola-pool.jpg",
    imageAlt: "Timber pergola with outdoor kitchen beside a swimming pool in a Florida backyard",
    projectType: "Exterior Improvements",
    items: [
      "Patios & Decks",
      "Pergolas & Outdoor Kitchens",
      "Pool Decks",
      "Fencing",
      "Hardscape & Driveways",
    ],
  },
  {
    id: "storm",
    label: "Storm & Hurricane",
    title: "Storm & Hurricane Restoration",
    description:
      "Rapid response for wind and water damage — roof restoration, structural repairs, impact windows and shutters for Florida weather.",
    image: "/images/roofer-shingle.jpg",
    imageAlt: "Roofer repairing shingles on a storm-damaged residential roof",
    projectType: "Storm Damage Restoration",
    items: [
      "Hurricane Damage Restoration",
      "Wind & Water Damage Repair",
      "Roof Restoration",
      "Impact Window Installation",
      "Hurricane Shutters",
      "Structural Repairs",
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Renovations" | "Roofing" | "Concrete";
  location: string;
  scope: string;
  image: string;
  imageAlt: string;
  tall?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Modern Florida Family Home",
    category: "Residential",
    location: "Naples, FL",
    scope: "Custom single-family home · 3,400 sq ft",
    image: "/images/florida-home-2.jpg",
    imageAlt: "Modern Florida family home exterior with palm trees, pool and evening lighting",
    tall: true,
  },
  {
    id: "p2",
    title: "Luxury Kitchen Renovation",
    category: "Renovations",
    location: "Winter Park, FL",
    scope: "Full kitchen remodel · marble waterfall island",
    image: "/images/kitchen-marble.jpg",
    imageAlt: "Luxury renovated kitchen with marble surfaces and warm wood cabinetry",
  },
  {
    id: "p3",
    title: "Commercial Office Development",
    category: "Commercial",
    location: "Orlando, FL",
    scope: "Multi-storey steel frame commercial building",
    image: "/images/commercial-crane.jpg",
    imageAlt: "Commercial office building under construction with tower cranes",
    tall: true,
  },
  {
    id: "p4",
    title: "Residential Roofing Project",
    category: "Roofing",
    location: "Tampa, FL",
    scope: "Architectural shingle roof replacement",
    image: "/images/roofing-worker.jpg",
    imageAlt: "Roofing professional installing shingles on a residential roof",
  },
  {
    id: "p5",
    title: "Concrete Driveway & Slab",
    category: "Concrete",
    location: "Fort Myers, FL",
    scope: "Poured foundation slab and reinforced driveway",
    image: "/images/concrete-pour.jpg",
    imageAlt: "Crew pouring and finishing a concrete slab with steel reinforcement",
  },
  {
    id: "p6",
    title: "Outdoor Patio & Pergola",
    category: "Residential",
    location: "Sarasota, FL",
    scope: "Timber pergola, pool deck and outdoor kitchen",
    image: "/images/pergola-pool.jpg",
    imageAlt: "Completed timber pergola and patio beside a residential pool",
  },
  {
    id: "p7",
    title: "Spa Bathroom Remodel",
    category: "Renovations",
    location: "Miami, FL",
    scope: "Bathroom renovation · freestanding tub & marble tile",
    image: "/images/bathroom-marble.jpg",
    imageAlt: "Renovated spa bathroom with freestanding tub, glass shower and marble walls",
    tall: true,
  },
  {
    id: "p8",
    title: "Timber Frame Structure",
    category: "Residential",
    location: "Jacksonville, FL",
    scope: "Structural timber framing for a new residence",
    image: "/images/timber-frame.jpg",
    imageAlt: "Carpenters assembling a large timber roof frame structure on site",
  },
  {
    id: "p9",
    title: "House Framing & Roof Structure",
    category: "Roofing",
    location: "West Palm Beach, FL",
    scope: "Roof truss installation and structural framing",
    image: "/images/framing-roof.jpg",
    imageAlt: "Worker installing timber roof trusses on a house under construction",
  },
];

export const PROJECT_FILTERS = [
  "All Projects",
  "Residential",
  "Commercial",
  "Renovations",
  "Roofing",
  "Concrete",
] as const;

export type Review = {
  name: string;
  location: string;
  project: string;
  rating: number;
  text: string;
};

export const REVIEWS: Review[] = [
  {
    name: "Michael Anderson",
    location: "Naples, FL",
    project: "Custom Home Construction",
    rating: 5,
    text: "Apex built our custom home from the slab up and the communication never dipped. Weekly photo updates, a locked-in budget we could actually track, and a site that was cleaner than most finished houses. The framing quality genuinely impressed our inspector.",
  },
  {
    name: "Jennifer Thompson",
    location: "Orlando, FL",
    project: "Kitchen Remodeling",
    rating: 5,
    text: "Our kitchen went from a cramped 1990s layout to an open island space in six weeks. The crew protected our floors, explained every change order before doing the work, and the tile work around the range is flawless. I have already recommended them to two neighbours.",
  },
  {
    name: "Daniel Roberts",
    location: "Tampa, FL",
    project: "Roof Replacement",
    rating: 5,
    text: "After the storm season we needed a full architectural shingle replacement. Apex documented everything with photos for insurance, finished in two days, and hauled every last nail out of the yard. The new roof looks sharp and our attic runs noticeably cooler.",
  },
  {
    name: "Sarah Mitchell",
    location: "Fort Lauderdale, FL",
    project: "Bathroom Renovation",
    rating: 5,
    text: "Remodelling a primary bathroom while living in the house felt impossible, but their phasing plan made it painless. Waterproofing was done properly before a single tile went up, and the double vanity and walk-in shower are exactly what we sketched on paper.",
  },
  {
    name: "Christopher Miller",
    location: "Jacksonville, FL",
    project: "Commercial Build-Out",
    rating: 5,
    text: "As a restaurant owner I cared about one thing: opening on time. Apex coordinated our hood, grease trap and build-out with the city inspectors and we opened eleven days ahead of the original schedule. Transparent invoicing the whole way through.",
  },
  {
    name: "Amanda Wilson",
    location: "Sarasota, FL",
    project: "Concrete Driveway",
    rating: 5,
    text: "They re-poured our driveway and walkway with proper reinforcement and a broom finish that handles our rainy season beautifully. No upsell pressure, a fair written quote, and they were back the next week to seal it. That is how contractors should operate.",
  },
  {
    name: "David Kowalski",
    location: "West Palm Beach, FL",
    project: "Home Addition",
    rating: 5,
    text: "Adding a guest suite meant tying new concrete, framing and roofing into a twenty-year-old home. Apex matched the stucco and roofline so well that guests assume it was always there. Daily updates by text meant I never had to chase anyone for information.",
  },
  {
    name: "Emily Nguyen",
    location: "Miami, FL",
    project: "Flooring Installation",
    rating: 5,
    text: "We replaced carpet with wide-plank hardwood throughout the main level. The installers levelled two sunken spots the previous contractor ignored, and the transitions into our bathrooms are seamless. Worth every penny for the craftsmanship alone.",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Initial Consultation",
    description:
      "We listen first — your goals, must-haves, timeline and realistic budget — and walk the property together.",
    image: "/images/engineers.jpg",
    imageAlt: "Construction professionals reviewing project plans on site",
  },
  {
    number: "02",
    title: "Planning & Estimation",
    description:
      "A clear scope, itemised estimate, material options and a realistic schedule. No vague allowances, no surprises.",
    image: "/images/blueprint.jpg",
    imageAlt: "Hands reviewing architectural blueprint drawings and floor plans",
  },
  {
    number: "03",
    title: "Design & Preparation",
    description:
      "Plans are finalised, permits coordinated and materials ordered so the site is ready the day crews arrive.",
    image: "/images/framing-blueprint.jpg",
    imageAlt: "Project manager holding blueprints inside a timber-framed building",
  },
  {
    number: "04",
    title: "Construction Begins",
    description:
      "Professional crews execute the approved plan with daily supervision, site protection and tidy housekeeping.",
    image: "/images/framing-roof.jpg",
    imageAlt: "Worker installing roof trusses during active construction",
  },
  {
    number: "05",
    title: "Quality Inspection",
    description:
      "We review workmanship against the specification together — finishes, alignment, waterproofing and details.",
    image: "/images/flooring-adhesive.jpg",
    imageAlt: "Installer carefully applying adhesive for precision flooring installation",
  },
  {
    number: "06",
    title: "Final Handover",
    description:
      "Walkthrough, documentation and care guidance. We hand over keys only when we would sign our own name to it.",
    image: "/images/florida-home-1.jpg",
    imageAlt: "Completed modern Florida home with landscaped lawn at dusk",
  },
];

export const SERVICE_AREAS = [
  { city: "Miami", detail: "Residential & renovations" },
  { city: "Fort Lauderdale", detail: "Coastal builds & roofing" },
  { city: "Orlando", detail: "HQ · Custom homes" },
  { city: "Tampa", detail: "Commercial & residential" },
  { city: "Jacksonville", detail: "New construction" },
  { city: "West Palm Beach", detail: "Remodeling & exteriors" },
  { city: "Naples", detail: "Luxury custom homes" },
  { city: "Sarasota", detail: "Additions & outdoor living" },
  { city: "Fort Myers", detail: "Concrete & roofing" },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Our Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const PROJECT_TYPE_OPTIONS = [
  "New Home Construction",
  "Commercial Construction",
  "Home Remodeling",
  "Roofing",
  "Concrete Work",
  "Flooring",
  "Exterior Improvements",
  "Storm Damage Restoration",
  "Other",
] as const;

export const BUDGET_OPTIONS = [
  "Under $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000 – $250,000",
  "$250,000+",
  "Not sure yet — advise me",
];
