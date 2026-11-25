export const SAMPLE_MENU = [
  { day: 1, theme: "Gentle start", breakfast: "Hotel breakfast before your transfer", lunch: "Packed lunch on the trail: sandwich, boiled egg, fruit, juice", tea: "Hot tea or coffee with popcorn and biscuits", dinner: "Vegetable soup, chicken with rice, seasonal vegetables, fresh fruit" },
  { day: 2, theme: "Moorland energy", breakfast: "Millet or oat porridge, scrambled eggs, toast, fruit, tea or coffee", lunch: "Packed lunch: pasta salad, chicken, fruit, juice", tea: "Tea or hot chocolate with biscuits", dinner: "Cream of pumpkin soup, beef stew with potatoes, vegetables, pancake" },
  { day: 3, theme: "Climb high, sleep low", breakfast: "Pancakes with honey, fried egg, sausage, fruit", lunch: "Hot lunch at camp: soup, rice and beans with vegetables", tea: "Popcorn, groundnuts and hot drinks", dinner: "Leek soup, spaghetti bolognese, cabbage salad, fruit" },
  { day: 4, theme: "Alpine desert", breakfast: "Porridge, omelette, toast, banana", lunch: "Packed lunch: wrap, cheese, fruit, juice", tea: "Tea with biscuits and fruit", dinner: "Tomato soup, grilled chicken, mashed potatoes, vegetables, custard" },
  { day: 5, theme: "High camp, early dinner", breakfast: "Porridge, scrambled eggs, bread, fruit", lunch: "Hot lunch: soup, noodles, vegetables", tea: "Tea and light snacks", dinner: "An early carbohydrate-rich meal: soup, pasta or rice with chicken, hot drinks" },
  { day: 6, theme: "Summit day", breakfast: "Tea and biscuits around 23:30, then a hot brunch back at high camp", lunch: "Late lunch at the next camp: soup and a hot main", tea: "Hot drinks and a sweet treat", dinner: "Celebration dinner: soup, beef or chicken, vegetables, cake or dessert" },
  { day: 7, theme: "The way home", breakfast: "Porridge, eggs, toast, fruit", lunch: "Hotel lunch or celebration meal", tea: "N/A", dinner: "Your choice in town" },
] as const;

export const DAILY_RHYTHM = [
  { time: "06:00", title: "Wake-up call", note: "Hot tea or coffee delivered to your tent, and a bowl of warm washing water." },
  { time: "07:00", title: "Breakfast", note: "A hot meal in the mess tent while the crew packs camp." },
  { time: "08:00", title: "On the trail", note: "Four to eight slow hours of walking, with water and snack stops." },
  { time: "12:30", title: "Lunch", note: "A hot lunch at camp or a packed lunch on the trail." },
  { time: "15:00", title: "Arrive at camp", note: "Your tent is already up. Settle in, change layers and rest." },
  { time: "16:00", title: "Afternoon tea", note: "Popcorn, biscuits and hot drinks, and time to chat." },
  { time: "18:00", title: "Dinner and health check", note: "A hot, filling dinner, then your guide checks how you are." },
  { time: "20:00", title: "Sleep", note: "Early nights. The stars are the evening entertainment." },
] as const;

export const SNACK_TYPES = [
  "Energy bars",
  "Trail mix",
  "Dried fruit",
  "Gummies",
  "Chocolate",
  "Electrolyte tablets",
  "Nuts",
  "Salty snacks",
] as const;
