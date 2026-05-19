export type Property = {
  slug: string;
  name: string;
  image: string;
  floor: string;
  bedrooms: string;
  summary: string;
  description: string;
  features: string[];
};

export const properties: Property[] = [
  {
    slug: "suite-101",
    name: "Suite 101",
    image: "/images/apartments/suite-1.svg",
    floor: "Ground floor",
    bedrooms: "1 bedroom",
    summary: "A simple, comfortable suite close to the pool and common areas.",
    description: "Suite 101 is designed for guests who want an easy, practical home base in Bucerias. It is small, straightforward, and comfortable for longer stays, with quick access to the shared pool and the building entrance.",
    features: ["Air conditioning", "Kitchen basics", "Wi-Fi", "Shared pool", "Walkable location"]
  },
  {
    slug: "suite-102",
    name: "Suite 102",
    image: "/images/apartments/suite-2.svg",
    floor: "Ground floor",
    bedrooms: "1 bedroom",
    summary: "A practical apartment for seasonal stays in the Golden Zone.",
    description: "Suite 102 offers a relaxed setting for guests spending several weeks or months in Bucerias. It keeps things simple, clean, and convenient, with restaurants, cafes, and the beach within walking distance.",
    features: ["Air conditioning", "Kitchen basics", "Wi-Fi", "Shared pool", "Three blocks from the beach"]
  },
  {
    slug: "suite-201",
    name: "Suite 201",
    image: "/images/apartments/suite-3.svg",
    floor: "Second floor",
    bedrooms: "1 bedroom",
    summary: "A bright, easygoing apartment for longer Bucerias visits.",
    description: "Suite 201 is a good fit for Canadian guests looking for a dependable place to settle in for the season. The apartment is modest and comfortable, with access to the shared pool and a location that makes daily life easy.",
    features: ["Air conditioning", "Kitchen basics", "Wi-Fi", "Shared pool", "Close to restaurants"]
  },
  {
    slug: "suite-202",
    name: "Suite 202",
    image: "/images/apartments/suite-4.svg",
    floor: "Second floor",
    bedrooms: "1 bedroom",
    summary: "A simple suite near Bucerias restaurants, cafes, and the beach.",
    description: "Suite 202 gives guests a comfortable place to enjoy Bucerias without needing a car for everyday plans. It is especially convenient for snowbirds who value location, simplicity, and a friendly environment.",
    features: ["Air conditioning", "Kitchen basics", "Wi-Fi", "Shared pool", "Golden Zone location"]
  },
  {
    slug: "suite-301",
    name: "Suite 301",
    image: "/images/apartments/suite-5.svg",
    floor: "Third floor",
    bedrooms: "1 bedroom",
    summary: "A comfortable seasonal rental in one of Bucerias’ most attractive areas.",
    description: "Suite 301 is ideal for guests who want a quiet, practical apartment for an extended stay. The building is small, the pool is shared, and the neighborhood is one of the most appealing areas for Canadian visitors.",
    features: ["Air conditioning", "Kitchen basics", "Wi-Fi", "Shared pool", "Walk to the beach"]
  },
  {
    slug: "suite-302",
    name: "Suite 302",
    image: "/images/apartments/suite-6.svg",
    floor: "Third floor",
    bedrooms: "1 bedroom",
    summary: "A modest apartment made for relaxed, longer Bucerias stays.",
    description: "Suite 302 focuses on what matters most for a long visit: a comfortable place to rest, easy access to the Golden Zone, and a simple building environment with shared amenities.",
    features: ["Air conditioning", "Kitchen basics", "Wi-Fi", "Shared pool", "Central Bucerias area"]
  },
  {
    slug: "suite-401",
    name: "Suite 401",
    image: "/images/apartments/suite-7.svg",
    floor: "Fourth floor",
    bedrooms: "1 bedroom",
    summary: "A straightforward apartment for guests who want to feel settled in Bucerias.",
    description: "Suite 401 is suited for snowbirds, retirees, and long-stay visitors who want a simple apartment in a convenient part of town. It is not flashy, but it is comfortable and well located.",
    features: ["Air conditioning", "Kitchen basics", "Wi-Fi", "Shared pool", "Near cafes and dining"]
  },
  {
    slug: "suite-402",
    name: "Suite 402",
    image: "/images/apartments/suite-8.svg",
    floor: "Fourth floor",
    bedrooms: "1 bedroom",
    summary: "A convenient home base for enjoying Bucerias for weeks or months at a time.",
    description: "Suite 402 gives guests a simple, manageable place to stay while enjoying Bucerias. It works well for people who prefer a friendly neighborhood, beach access, restaurants nearby, and a practical monthly rental setup.",
    features: ["Air conditioning", "Kitchen basics", "Wi-Fi", "Shared pool", "Golden Zone location"]
  }
];

export function getProperty(slug: string) {
  return properties.find((property) => property.slug === slug);
}
