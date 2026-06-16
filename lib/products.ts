// Single source of truth for brand + catalogue copy. Edit here to rename anything.
// All technical figures are placeholder values for a fictional brand — see <!-- mock --> notes.

export const brand = {
  name: "SÉVRIN",
  home: "Genève",
  tagline: "Mechanical watches, made to outlast.",
  contact: "atelier@sevrin.watch",
} as const;

export type Watch = {
  id: string;
  name: string;
  ref: string;
  line: string;
  price: string;
  note: string;
};

// Four references. Prices are deliberately uneven (no round AI numbers). mock data.
export const watches: Watch[] = [
  {
    id: "nocturne",
    name: "Nocturne 01",
    ref: "SV-N01",
    line: "Automatic, black sunburst dial",
    price: "$4,850",
    note: "The everyday reference. A dial that reads as ink until light finds it.",
  },
  {
    id: "meridien",
    name: "Méridien GMT",
    ref: "SV-G24",
    line: "Dual-time, 24-hour bezel",
    price: "$6,400",
    note: "Two zones, one glance. Built for people who keep more than one clock.",
  },
  {
    id: "atlas",
    name: "Atlas Chronograph",
    ref: "SV-A18",
    line: "Column-wheel chronograph",
    price: "$8,200",
    note: "A mechanical stopwatch with the feel of a well-made switch.",
  },
  {
    id: "solaire",
    name: "Solaire Skeleton",
    ref: "SV-S07",
    line: "Openworked automatic",
    price: "$14,900",
    note: "The movement, undressed. Every bridge finished by hand.",
  },
];

export type Spec = {
  label: string;
  value: string;
  unit?: string;
  body: string;
};

// Headline specifications shown as display numbers, not a hairline table. mock data.
export const specs: Spec[] = [
  {
    label: "Movement",
    value: "cal. 240",
    body: "In-house automatic, 39 mm brushed-steel case, 27 jewels. Wound by a tungsten rotor you can hear settle.",
  },
  {
    label: "Power reserve",
    value: "72",
    unit: "hrs",
    body: "Off the wrist Friday, still running Monday.",
  },
  {
    label: "Water resistance",
    value: "100",
    unit: "m",
    body: "Screw-down crown. Rated for the pool, not the dive boat.",
  },
  {
    label: "Frequency",
    value: "28,800",
    unit: "vph",
    body: "Four hertz. A sweep close enough to smooth.",
  },
];
