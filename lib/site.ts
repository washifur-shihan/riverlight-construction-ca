export const CONTACT = {
  nas: { name: "Nas", role: "Managing Partner", phone: "306-881-8217", tel: "3068818217" },
  abrar: { name: "Abrar", role: "Operations & Projects", phone: "306-881-1693", tel: "3068811693" },
  email: "info@riverlightbuild.ca",
  address: "1633 Idylwyld Dr N",
  city: "Saskatoon, Saskatchewan",
  fullAddress: "1633 Idylwyld Dr N, Saskatoon, Saskatchewan",
};

export const NAV_LINKS = [
  { href: "/custom-homes", label: "Custom Homes" },
  { href: "/renovations", label: "Renovations" },
  { href: "/investment", label: "Investment" },
  { href: "/restoration", label: "Restoration" },
  { href: "/projects", label: "Our Work" },
  { href: "/about", label: "About" },
] as const;

export const SLOTS = [
  { value: "9:00 AM – 12:00 PM", label: "9 AM – 12 PM", tag: "Morning" },
  { value: "1:00 PM – 4:00 PM", label: "1 PM – 4 PM", tag: "Afternoon" },
  { value: "5:00 PM – 8:00 PM", label: "5 PM – 8 PM", tag: "Evening" },
] as const;

export const ESTIMATE_SERVICES = [
  "Custom home",
  "Riverside or lake home",
  "Renovation",
  "Legal or Airbnb suite",
  "Investment property",
  "Restoration or repair",
  "Project management",
] as const;

export const ROI_PROPERTY_TYPES = [
  "Townhouse project",
  "Apartment building",
  "Hotel & hospitality",
  "Multiplex (Duplex / Fourplex)",
  "Legal suite conversion",
  "Value-add rental renovation",
] as const;

export const ROI_BUDGET_RANGES = [
  "Under $250,000",
  "$250,000 – $500,000",
  "$500,000 – $1,000,000",
  "$1,000,000 – $2,500,000",
  "$2,500,000+",
] as const;

export const ROI_GOALS = [
  "Monthly rental cash flow",
  "Long-term equity & appreciation",
  "Build-to-rent & refinance",
  "Land development / joint venture",
] as const;

export type ProjectCategory = "custom" | "reno" | "investment" | "restoration";

export const CATEGORY_LABEL: Record<ProjectCategory, string> = {
  custom: "Custom Homes",
  reno: "Renovations",
  investment: "Investment",
  restoration: "Restoration",
};

export const PROJECTS: {
  img: string;
  title: string;
  cat: ProjectCategory;
  location: string;
}[] = [
  { img: "project-1", title: "Modern Two-Storey Custom Build", cat: "custom", location: "Custom Homes · Saskatoon, SK" },
  { img: "waterfront-home", title: "Riverbank Glass Residence", cat: "custom", location: "Custom Homes · Riverside, SK" },
  { img: "reno-suite", title: "Legal Basement Suite Conversion", cat: "reno", location: "Renovations · Saskatoon, SK" },
  { img: "reno-bath-new", title: "Spa Ensuite & Kitchen Remodel", cat: "reno", location: "Renovations · Saskatoon, SK" },
  { img: "invest-townhouse", title: "Prairie Modern Townhouse Row", cat: "investment", location: "Investment · Saskatoon, SK" },
  { img: "project-2", title: "Five-Storey Multi-Family Build", cat: "investment", location: "Investment · Saskatoon, SK" },
  { img: "reno-outdoor", title: "Covered Cedar Deck & Living Space", cat: "reno", location: "Renovations · Saskatoon, SK" },
  { img: "restoration-work", title: "Structural Framing & Foundation Rebuild", cat: "restoration", location: "Restoration · Saskatoon, SK" },
  { img: "project-4", title: "Multi-Unit Project Takeover", cat: "restoration", location: "Restoration · Saskatoon, SK" },
];
