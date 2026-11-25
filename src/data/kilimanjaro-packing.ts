export type PackItem = {
  id: string;
  category: string;
  name: string;
  detail: string;
  qty: string;
  bag: "duffel" | "daypack" | "summit" | "wear" | "hotel";
  status: "own" | "rent" | "provided";
  essential: boolean;
  rentable: boolean;
};

export const PACK_ITEMS: PackItem[] = [
  { id: "tshirts", category: "Base layers", name: "Quick-dry T-shirts", detail: "Synthetic or merino. Never cotton, which stays wet and cold.", qty: "2 to 3", bag: "duffel", status: "own", essential: true, rentable: false },
  { id: "basetop", category: "Base layers", name: "Thermal tops, midweight and heavyweight", detail: "One of each. The heavyweight one is for summit night.", qty: "2", bag: "duffel", status: "own", essential: true, rentable: false },
  { id: "basebottom", category: "Base layers", name: "Thermal leggings, midweight and heavyweight", detail: "One of each, worn under trousers on the colder days and summit night.", qty: "2", bag: "duffel", status: "own", essential: true, rentable: false },
  { id: "underwear", category: "Base layers", name: "Quick-dry underwear", detail: "Enough for a change every second day.", qty: "4 to 5", bag: "duffel", status: "own", essential: true, rentable: false },
  { id: "sportsbra", category: "Base layers", name: "Supportive sports bras (if you wear them)", detail: "Choose seamless, quick-dry styles you have already hiked in.", qty: "2 to 3", bag: "duffel", status: "own", essential: false, rentable: false },
  { id: "fleece", category: "Mid layers", name: "Fleece or soft-shell jackets", detail: "Two thinner layers are warmer and more flexible than one thick one.", qty: "2", bag: "duffel", status: "own", essential: true, rentable: false },
  { id: "trousers", category: "Mid layers", name: "Lightweight hiking trousers", detail: "Quick-dry and comfortable. Convertible zip-offs are optional.", qty: "2", bag: "duffel", status: "own", essential: true, rentable: false },
  { id: "fleecepants", category: "Mid layers", name: "Fleece trousers", detail: "Lovely for cold camp evenings.", qty: "1", bag: "duffel", status: "own", essential: false, rentable: false },
  { id: "down", category: "Insulation and shell", name: "Insulated down or synthetic jacket with a hood", detail: "Your warmest layer for camp and summit night.", qty: "1", bag: "summit", status: "rent", essential: true, rentable: true },
  { id: "rainjacket", category: "Insulation and shell", name: "Waterproof, breathable rain jacket", detail: "Also your windproof layer on summit night.", qty: "1", bag: "daypack", status: "rent", essential: true, rentable: true },
  { id: "raintrousers", category: "Insulation and shell", name: "Waterproof rain trousers", detail: "Full side zips make them easy to put on over boots.", qty: "1", bag: "daypack", status: "rent", essential: true, rentable: true },
  { id: "liners", category: "Hands, head and neck", name: "Thin liner gloves", detail: "Worn alone for dexterity or inside warmer gloves.", qty: "1 pair", bag: "summit", status: "rent", essential: true, rentable: true },
  { id: "mitts", category: "Hands, head and neck", name: "Insulated, waterproof mittens or warm gloves", detail: "Mittens are warmer than gloves. Bring a spare pair if you feel the cold.", qty: "1 to 2 pairs", bag: "summit", status: "rent", essential: true, rentable: true },
  { id: "warmhat", category: "Hands, head and neck", name: "Warm hat that covers your ears", detail: "Wool or fleece.", qty: "1", bag: "summit", status: "own", essential: true, rentable: false },
  { id: "sunhat", category: "Hands, head and neck", name: "Wide-brim hat or cap", detail: "For the long, bright days at lower altitude.", qty: "1", bag: "daypack", status: "own", essential: true, rentable: false },
  { id: "buff", category: "Hands, head and neck", name: "Neck gaiter or buff", detail: "Pulls up over nose and mouth against cold and dust.", qty: "1 to 2", bag: "summit", status: "own", essential: true, rentable: false },
  { id: "balaclava", category: "Hands, head and neck", name: "Balaclava", detail: "Optional, but wonderful on summit night.", qty: "1", bag: "summit", status: "own", essential: false, rentable: false },
  { id: "boots", category: "Feet", name: "Waterproof hiking boots, well broken in", detail: "Ankle support, room for thick socks. Wear them for at least 80 km before you fly. We strongly recommend bringing your own.", qty: "1 pair", bag: "wear", status: "own", essential: true, rentable: false },
  { id: "socks", category: "Feet", name: "Hiking socks, wool or synthetic", detail: "Plus one extra-warm pair for summit night.", qty: "4 to 5 pairs", bag: "duffel", status: "own", essential: true, rentable: false },
  { id: "gaiters", category: "Feet", name: "Gaiters", detail: "Keep scree and dust out of your boots.", qty: "1 pair", bag: "daypack", status: "rent", essential: false, rentable: true },
  { id: "campshoes", category: "Feet", name: "Light shoes or sandals for camp", detail: "Gives your feet a rest in the evening.", qty: "1 pair", bag: "duffel", status: "own", essential: false, rentable: false },
  { id: "sleepingbag", category: "Sleeping", name: "Four-season sleeping bag", detail: "Comfort-rated to about minus 10 C (14 F) or colder.", qty: "1", bag: "duffel", status: "rent", essential: true, rentable: true },
  { id: "bagliner", category: "Sleeping", name: "Sleeping bag liner", detail: "Adds warmth and keeps a rented bag fresh.", qty: "1", bag: "duffel", status: "rent", essential: false, rentable: true },
  { id: "pillow", category: "Sleeping", name: "Small travel pillow", detail: "Optional. A stuffed jacket also works.", qty: "1", bag: "duffel", status: "own", essential: false, rentable: true },
  { id: "duffel", category: "Bags", name: "Soft duffel bag, about 80 to 100 litres", detail: "Waterproof or lined with a heavy bag. No wheels or rigid frame. Your crew carries it.", qty: "1", bag: "wear", status: "own", essential: true, rentable: false },
  { id: "daypack", category: "Bags", name: "Daypack, 25 to 35 litres, with rain cover", detail: "You carry it every day: water, snacks, rain gear, camera.", qty: "1", bag: "wear", status: "own", essential: true, rentable: false },
  { id: "drybags", category: "Bags", name: "Dry bags or strong bin liners", detail: "Keep each clothing group dry inside the duffel.", qty: "3 to 5", bag: "duffel", status: "own", essential: true, rentable: false },
  { id: "locks", category: "Bags", name: "Small luggage locks", detail: "For your hotel bag and the duffel.", qty: "2", bag: "duffel", status: "own", essential: false, rentable: false },
  { id: "poles", category: "Poles, light and water", name: "Trekking poles", detail: "They protect your knees on the long descent.", qty: "1 pair", bag: "wear", status: "rent", essential: true, rentable: true },
  { id: "headlamp", category: "Poles, light and water", name: "Headlamp with spare batteries", detail: "Summit night starts at midnight. Keep spares warm in an inside pocket.", qty: "1", bag: "summit", status: "own", essential: true, rentable: false },
  { id: "bottles", category: "Poles, light and water", name: "Two 1-litre wide-mouth bottles or a 2-litre bladder", detail: "Insulated sleeves or an insulated hose, so water does not freeze on summit night.", qty: "2 litres minimum", bag: "daypack", status: "own", essential: true, rentable: false },
  { id: "electrolytes", category: "Poles, light and water", name: "Electrolyte powder or tablets", detail: "Makes water easier to drink at altitude.", qty: "1 supply", bag: "daypack", status: "own", essential: false, rentable: false },
  { id: "snacks", category: "Poles, light and water", name: "Favourite snacks", detail: "Chocolate, nuts, energy bars. Choose things you can eat when cold and tired.", qty: "a good supply", bag: "daypack", status: "own", essential: false, rentable: false },
  { id: "sunglasses", category: "Sun protection", name: "Glacier-grade sunglasses", detail: "UV 400 or category 4. The snow glare at altitude is intense.", qty: "1", bag: "daypack", status: "own", essential: true, rentable: false },
  { id: "sunscreen", category: "Sun protection", name: "Sunscreen and lip balm, SPF 30 or higher", detail: "Reapply often. The sun is strong at altitude.", qty: "1 each", bag: "daypack", status: "own", essential: true, rentable: false },
  { id: "firstaid", category: "Health and hygiene", name: "Personal first-aid and blister kit", detail: "Blister plasters, tape, pain relief you already tolerate, rehydration salts.", qty: "1", bag: "daypack", status: "own", essential: true, rentable: false },
  { id: "medication", category: "Health and hygiene", name: "Personal prescription medication", detail: "Carry it in your daypack with a copy of the prescription. Take advice from your doctor about altitude medicine.", qty: "as needed", bag: "daypack", status: "own", essential: true, rentable: false },
  { id: "purification", category: "Health and hygiene", name: "Water purification tablets", detail: "A back-up only. Our crew supplies treated drinking water.", qty: "1 pack", bag: "daypack", status: "own", essential: false, rentable: false },
  { id: "toiletries", category: "Health and hygiene", name: "Toiletries", detail: "Toothbrush, biodegradable soap, deodorant, quick-dry towel.", qty: "1 set", bag: "duffel", status: "own", essential: true, rentable: false },
  { id: "wipes", category: "Health and hygiene", name: "Wet wipes and hand sanitiser", detail: "There are no showers on the mountain.", qty: "2 packs", bag: "daypack", status: "own", essential: true, rentable: false },
  { id: "tp", category: "Health and hygiene", name: "Toilet paper and small waste bags", detail: "Carry out everything you use.", qty: "2 rolls", bag: "daypack", status: "own", essential: true, rentable: false },
  { id: "peebottle", category: "Health and hygiene", name: "Wide-mouth pee bottle (and funnel if you wish)", detail: "Saves you leaving your tent on cold nights. Label it clearly.", qty: "1", bag: "duffel", status: "own", essential: false, rentable: false },
  { id: "hygiene", category: "Health and hygiene", name: "Menstrual and personal hygiene products", detail: "Pack extra in case of timing changes at altitude.", qty: "as needed", bag: "duffel", status: "own", essential: false, rentable: false },
  { id: "repellent", category: "Health and hygiene", name: "Insect repellent", detail: "Useful in the forest and on your hotel nights.", qty: "1", bag: "duffel", status: "own", essential: false, rentable: false },
  { id: "earplugs", category: "Health and hygiene", name: "Earplugs", detail: "Camp can be windy and the crew sings.", qty: "1 pair", bag: "duffel", status: "own", essential: false, rentable: false },
  { id: "eyewear", category: "Health and hygiene", name: "Spare glasses or contact lenses", detail: "Contact lenses can freeze or fog. Many climbers switch to glasses.", qty: "1 spare", bag: "duffel", status: "own", essential: false, rentable: false },
  { id: "powerbank", category: "Electronics and documents", name: "Power bank and charging cables", detail: "There are no sockets on the mountain. Keep it warm at night.", qty: "1", bag: "daypack", status: "own", essential: true, rentable: false },
  { id: "camera", category: "Electronics and documents", name: "Camera or phone, spare battery and memory card", detail: "Cold drains batteries fast. Keep spares inside your jacket.", qty: "1", bag: "daypack", status: "own", essential: false, rentable: false },
  { id: "passport", category: "Electronics and documents", name: "Passport and visa", detail: "Keep copies separate from the originals.", qty: "1", bag: "hotel", status: "own", essential: true, rentable: false },
  { id: "insurance", category: "Electronics and documents", name: "Travel insurance documents", detail: "Policy number and emergency number, printed and saved on your phone.", qty: "1", bag: "hotel", status: "own", essential: true, rentable: false },
  { id: "cash", category: "Electronics and documents", name: "Cash for tips, in small US dollar notes", detail: "Small notes make fair tip envelopes easy.", qty: "as per tipping guide", bag: "hotel", status: "own", essential: true, rentable: false },
  { id: "phonecase", category: "Electronics and documents", name: "Waterproof phone pouch", detail: "Optional but handy in the rain.", qty: "1", bag: "daypack", status: "own", essential: false, rentable: false },
  { id: "book", category: "Small comforts", name: "Book, journal or cards", detail: "Camp afternoons are long and quiet.", qty: "1", bag: "duffel", status: "own", essential: false, rentable: false },
  { id: "handwarmers", category: "Small comforts", name: "Hand and toe warmers", detail: "Optional. Use on summit night. They cannot be reused.", qty: "2 to 4 pairs", bag: "summit", status: "own", essential: false, rentable: false },
  { id: "binoculars", category: "Small comforts", name: "Small binoculars", detail: "Optional, for birds and monkeys in the forest.", qty: "1", bag: "daypack", status: "own", essential: false, rentable: false },
];

// TODO(CONFIRM): confirm the listed safety equipment and operator-specific inclusions before launch.
export const PROVIDED_ITEMS = [
  { name: "Tents and sleeping mats", detail: "Four-season tents and foam mattresses, set up and taken down by your crew." },
  { name: "Mess tent, table and chairs", detail: "A warm place to eat, with seats." },
  { name: "Toilet tent", detail: "A portable toilet tent at each camp. Luxury climbs include a private one." },
  { name: "All meals and drinking water", detail: "Three hot meals a day, snacks, tea and treated water." },
  { name: "Cooking equipment and fuel", detail: "Your cook brings everything." },
  { name: "Safety equipment", detail: "Pulse oximeters, first-aid kit and emergency oxygen." },
];

export const PACKING_CATEGORIES = [...new Set(PACK_ITEMS.map((item) => item.category))];
