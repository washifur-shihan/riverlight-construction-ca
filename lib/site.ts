export const CONTACT = {
  phone: "(306) 555-0123",
  email: "info@riverlightdevelopment.ca",
  location: "Saskatoon, Saskatchewan",
};

export const SLOTS = [
  { value: "9:00 AM – 12:00 PM", label: "9 AM – 12 PM", tag: "Morning" },
  { value: "1:00 PM – 4:00 PM", label: "1 PM – 4 PM", tag: "Afternoon" },
  { value: "5:00 PM – 8:00 PM", label: "5 PM – 8 PM", tag: "Evening" },
] as const;

export const SERVICE_OPTIONS = [
  "Luxury / Custom Home",
  "Renovation & Remodeling",
  "Rental Suite / Income Property",
  "Multi-Family / Commercial",
  "Other",
] as const;

export type Category = "custom" | "reno" | "multi";

export const CATEGORY_LABEL: Record<Category, string> = {
  custom: "Custom Home",
  reno: "Renovation",
  multi: "Multi-Family",
};

export const PROJECTS: { img: string; title: string; cat: Category }[] = [
  { img: "project-1", title: "The Willow Residence", cat: "custom" },
  { img: "project-2", title: "Parkview Condominiums", cat: "multi" },
  { img: "project-3", title: "Heritage Kitchen Remodel", cat: "reno" },
  { img: "reno-bath", title: "Spa Bathroom Renovation", cat: "reno" },
  { img: "reno-deck", title: "Outdoor Living Deck", cat: "reno" },
  { img: "project-4", title: "Eastgate Townhomes", cat: "multi" },
];
