export type RentalItem = {
  id: string;
  name: string;
  priceUsd: number;
  buyRangeUsd: [number, number];
  note: string;
};

// TODO(CONFIRM): these are indicative prices from typical Moshi rental rates. Replace with our actual rental partner's prices before launch.
// TODO(CONFIRM): verify typical retail price ranges before launch.
export const RENTAL_ITEMS: RentalItem[] = [
  { id: "sleepingbag", name: "Four-season sleeping bag", priceUsd: 35, buyRangeUsd: [150, 400], note: "Rent unless you already own one rated for around minus 10 C." },
  { id: "down", name: "Down or synthetic jacket", priceUsd: 20, buyRangeUsd: [150, 350], note: "Rent if you will not wear it again at home." },
  { id: "rainjacket", name: "Waterproof jacket", priceUsd: 10, buyRangeUsd: [100, 300], note: "Good rental item for a single trip." },
  { id: "raintrousers", name: "Waterproof trousers", priceUsd: 10, buyRangeUsd: [60, 150], note: "Good rental item for a single trip." },
  { id: "poles", name: "Trekking poles (pair)", priceUsd: 10, buyRangeUsd: [30, 120], note: "Rent if you have never used poles; practise with them before you fly." },
  { id: "gaiters", name: "Gaiters", priceUsd: 10, buyRangeUsd: [25, 60], note: "Optional but useful for scree." },
  { id: "mitts", name: "Insulated mittens or gloves", priceUsd: 8, buyRangeUsd: [40, 120], note: "Bring your own if you feel the cold easily." },
  { id: "liners", name: "Glove liners", priceUsd: 5, buyRangeUsd: [10, 30], note: "Cheap to buy; rent only if you forgot." },
  { id: "bagliner", name: "Sleeping bag liner", priceUsd: 10, buyRangeUsd: [20, 60], note: "Adds warmth and hygiene." },
  { id: "pillow", name: "Travel pillow", priceUsd: 10, buyRangeUsd: [15, 40], note: "Optional comfort." },
  { id: "boots", name: "Hiking boots", priceUsd: 20, buyRangeUsd: [120, 300], note: "We do not recommend renting boots. Fit and break-in matter more than any other item." },
];

export const RENTAL_DEFAULT_IDS = ["sleepingbag", "down", "rainjacket", "raintrousers", "poles", "mitts"];

export const RENTAL_DEFAULT_TOTAL = RENTAL_ITEMS
  .filter((item) => RENTAL_DEFAULT_IDS.includes(item.id))
  .reduce((total, item) => total + item.priceUsd, 0);

export const NEVER_RENT = [
  "Hiking boots (rent only as a last resort)",
  "Base layers, underwear and socks",
  "Prescription medication and glasses",
  "Headlamp and spare batteries",
  "Anything that must be broken in or fits very personally",
];
