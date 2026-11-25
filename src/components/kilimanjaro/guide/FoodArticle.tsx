import Link from "next/link";
import ArticleLayout from "./ArticleLayout";
import InlineGuideCta from "./InlineGuideCta";
import DailyRhythm from "./food/DailyRhythm";
import SampleMenuViewer from "./food/SampleMenuViewer";
import SnackCalculator from "./food/SnackCalculator";
import CampDiagram from "./food/CampDiagram";
import Callout from "@/components/inner/Callout";

const toc = [
  { id: "day-at-camp", label: "A day at camp" },
  { id: "meals", label: "What you eat" },
  { id: "sample-menu", label: "Example menu" },
  { id: "appetite", label: "Appetite and energy" },
  { id: "water", label: "Water and hydration" },
  { id: "snack-calculator", label: "Snack calculator" },
  { id: "special-diets", label: "Special diets" },
  { id: "hygiene", label: "Hygiene and health" },
  { id: "camp-layout", label: "Camp in detail" },
  { id: "sleeping", label: "Sleeping" },
  { id: "toilets", label: "Toilets and washing" },
  { id: "leave-no-trace", label: "Respect the mountain" },
];

const faqs = [
  { question: "Is the food on Kilimanjaro good?", answer: "Guided climbs typically include three hot meals a day and afternoon tea. Meals often include familiar, filling dishes, with carbohydrates and fresh ingredients early in the route. Menus vary by operator, route and day." },
  { question: "What if I am vegetarian, vegan or gluten-free?", answer: "Tell us when you book and again at your briefing so the cook can plan around your needs. Share allergies and how serious they are, as well as foods you dislike. For severe allergies, discuss the kitchen arrangements with us before booking." },
  { question: "Is the water safe to drink?", answer: "Drinking water is collected from streams or springs and boiled, cooled, and sometimes filtered or treated. Do not drink untreated stream water. Ask your operator how water is prepared and carried on your specific climb." },
  { question: "How much should I drink?", answer: "A common planning range is about 3 to 4 litres a day, and up to 5 on hard days, spread through the day. Follow your guide's advice and adjust to conditions and your own needs." },
  { question: "What snacks should I bring?", answer: "Bring familiar snacks you will still want when tired, such as bars, nuts, dried fruit, gummies or electrolyte tablets. Some chocolate and protein bars can freeze hard on summit night, so include snacks that stay usable in the cold." },
  { question: "Where do we sleep?", answer: "On camping routes, climbers generally sleep two to a tent and mattresses are provided. Marangu uses mountain huts, and our Rongai itineraries include one hut night. Check your selected package for the exact accommodation." },
  { question: "What are the toilets like?", answer: "Facilities are basic. Most camps have park toilets, and our climbs use a portable toilet tent; selected luxury climbs include a private one. Your written itinerary confirms what is included." },
  { question: "Can I shower?", answer: "There are no conventional showers on the mountain. Warm water is provided for washing in the morning and evening, and wet wipes can be useful. Showers are available again at the hotel." },
];

const mealCards = [
  { title: "Breakfast", dishes: ["Porridge", "Eggs", "Toast or pancakes", "Fruit and hot drinks"], text: "Breakfast is a warm start before the trail. Depending on the day, it may include porridge, eggs, toast or pancakes and fruit, with tea, coffee or hot chocolate." },
  { title: "Lunch", dishes: ["Soup", "Cooked main at camp", "Packed lunch on longer trail days"], text: "Some days lunch is a hot soup and cooked main at camp. On longer trail days, the crew may prepare a packed lunch so you can eat along the route." },
  { title: "Afternoon tea", dishes: ["Popcorn", "Biscuits", "Fruit", "Hot drinks"], text: "When you arrive at camp, afternoon tea gives you a chance to warm up and eat before dinner. It is often served around 3:30 to 4 pm." },
  { title: "Dinner", dishes: ["Soup", "Rice, pasta or potatoes", "Chicken, beef or fish", "Vegetables and dessert"], text: "Dinner is a hot, filling meal shared in the mess tent. Expect soup, a starchy main, a protein, vegetables and often a dessert, with the exact menu changing each day." },
];

export default function FoodArticle() {
  return (
    <ArticleLayout
      title="Food and Camping on Kilimanjaro: Meals, Water, Tents and Toilets"
      path="/kilimanjaro/guide/food-and-camping"
      eyebrow="LIFE AT CAMP"
      summary="What you eat on Kilimanjaro, how water is made safe, where you sleep, how camp is set up and how toilets work, with a sample menu and a snack calculator."
      readTime="11 min read"
      image="/images/kilimanjaro/routes/machame/camp-midrange.webp"
      imageAlt="A dining tent and mountain camp on the Kilimanjaro route"
      takeaways={[
        "Guided climbs typically include three hot meals a day plus afternoon tea.",
        "Eating and drinking steadily is part of your altitude plan, even when appetite dips.",
        "Drinking water is boiled and may also be filtered or treated.",
        "The crew sets up and takes down camp each day.",
        "Tell your operator about dietary needs when booking.",
        "Bring snacks you already know you enjoy.",
      ]}
      toc={toc}
      faqs={faqs}
      sources={[
        { label: "Tanzania National Parks: Kilimanjaro National Park", href: "https://www.tanzaniaparks.go.tz/national_parks/kilimanjaro-national-park" },
        { label: "Kilimanjaro Porters Assistance Project", href: "https://kiliporters.org/" },
      ]}
      ctaTitle="Eat well, climb well."
      ctaDescription="Tell us what matters to you, from dietary needs to a comfortable camp setup, and we will confirm what your route includes."
      ctaPrimary={{ label: "Plan a climb", href: "/plan-your-safari?type=kilimanjaro" }}
    >
      <p className="mb-8 text-lg leading-8 text-earth">People worry about the cold, the altitude and the toilets. Food is the part nobody expects to enjoy, and it is often a highlight.</p>

      <section id="day-at-camp" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">A day at camp</h2>
        <p className="mt-4 text-base leading-8 text-muted">The mountain crew is already at work while you walk. Camp is set up ahead of your arrival, and the rhythm makes room for meals, rest, a guide check-in and an early night.</p>
        <div className="not-prose mt-5"><DailyRhythm /></div>
      </section>

      <section id="meals" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">What you eat on the mountain</h2>
        <p className="mt-4 text-base leading-8 text-muted">Guided climbs typically include three hot meals a day, afternoon tea and drinking water. Snacks, soft drinks and alcohol are usually extra. Meals often become starchier at altitude because carbohydrates are easier to digest and use less oxygen than fats.</p>
        <div className="not-prose mt-5 grid gap-4 sm:grid-cols-2">
          {mealCards.map((meal) => (
            <article key={meal.title} className="rounded-2xl border border-sand bg-white p-5 shadow-sm">
              <h3 className="font-heading text-xl text-earth">{meal.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{meal.text}</p>
              <ul className="mt-3 flex flex-wrap gap-2">{meal.dishes.map((dish) => <li key={dish} className="rounded-full bg-cream px-3 py-1 text-xs text-earth">{dish}</li>)}</ul>
            </article>
          ))}
        </div>
        <p className="mt-5 text-base leading-8 text-muted">A cook works in a dedicated cook tent, with clean water and gas stoves rather than wood. Choosing a reputable operator with trained cooks is an important way to reduce food-handling risk. Meals are eaten together in the mess tent.</p>
        <blockquote className="not-prose my-7 border-l-4 border-gold bg-white px-5 py-4 font-heading text-2xl text-earth">“Good food is part of the safety plan.”</blockquote>
      </section>

      <section id="sample-menu" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">A sample seven-day menu</h2>
        <p className="mt-3 text-base leading-8 text-muted">Here is one example of how meals can change through a week on the mountain.</p>
        <div className="mt-5"><SampleMenuViewer /></div>
        <InlineGuideCta title="Tell us about your diet" description="Share dietary needs and allergies early so they can be discussed while planning your climb." href="/plan-your-safari?type=private&note=diet" label="Tell us your diet" />
      </section>

      <section id="appetite" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Why appetite drops, and what to do</h2>
        <p className="mt-4 text-base leading-8 text-muted">Trekking days can use roughly 3,000 to 6,000 kcal, and summit day may use up to about 7,000. At altitude, appetite often drops by a third or more, so many climbers eat less than their bodies use. Try small, regular portions even when you do not feel very hungry.</p>
        <p className="mt-4 text-base leading-8 text-muted">Choose familiar flavours and snacks you actually like. Hot sauce, flavoured tea bags or a favourite treat can make food more appealing. A practical reminder is: eat first, ask questions later.</p>
      </section>

      <section id="water" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Water and hydration</h2>
        <p className="mt-4 text-base leading-8 text-muted">Water is collected from streams or springs, then boiled, cooled and sometimes filtered or treated. Never drink untreated stream water. Near the summit, water boils at about 80 C, which changes cooking times.</p>
        <div className="not-prose my-5 grid gap-3 sm:grid-cols-2">
          {[
            ["Carry enough", "Two insulated one-litre bottles or a hydration bladder with an insulated hose can help keep water accessible."],
            ["Sip through the day", "A common aim is about 3 to 4 litres daily, up to 5 on hard days. Spread drinks across the day and follow your guide's advice."],
            ["Consider electrolytes", "Electrolytes can help replace what is lost through sweat and breathing. Ask your clinician if you have individual health questions."],
            ["Notice your hydration", "Pale urine can be a practical sign that you are drinking enough, although it is not a medical assessment."],
          ].map(([title, text]) => <article key={title} className="rounded-2xl border border-sand bg-white p-5"><h3 className="font-semibold text-earth">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{text}</p></article>)}
        </div>
        <p className="text-base leading-8 text-muted">Alcohol and a lot of caffeine can make it harder to stay hydrated. For what to carry, see the <Link href="/kilimanjaro/guide/packing-list" className="font-semibold text-terracotta underline">Kilimanjaro packing list</Link>.</p>
      </section>

      <section id="snack-calculator" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Plan snacks you will want to eat</h2>
        <p className="mt-3 text-base leading-8 text-muted">Bring a few familiar favourites for the trail and summit night. This tool is a shopping estimate, not a required quantity.</p>
        <div className="mt-5"><SnackCalculator /></div>
      </section>

      <section id="special-diets" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Special diets and allergies</h2>
        <p className="mt-4 text-base leading-8 text-muted">Reputable operators can plan for vegetarian, vegan, gluten-free, halal, kosher and other diets when they have notice. Tell us when booking, then repeat the details at the pre-climb briefing.</p>
        <ul className="not-prose mt-4 flex flex-wrap gap-2">{["Vegetarian", "Vegan", "Gluten-free", "Halal", "Kosher", "Dairy-free", "Nut allergy", "Other"].map((item) => <li key={item} className="rounded-full border border-sand bg-white px-4 py-2 text-sm font-medium text-earth">{item}</li>)}</ul>
        <p className="mt-4 text-base leading-8 text-muted">Please include the diet, allergy severity and foods you dislike. We cook in a basic mountain kitchen. For severe allergies, tell us before booking so we can plan together.</p>
        {/* TODO(CONFIRM): confirm cross-contamination wording and procedures for severe allergies. */}
      </section>

      <section id="hygiene" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Kitchen hygiene and health</h2>
        <p className="mt-4 text-base leading-8 text-muted">The cook uses a dedicated cook tent, clean water and gas stoves. Use handwashing facilities or hand sanitiser before meals, and consider bringing your own small supply of wipes. If you have a stomach upset or cannot eat or drink as usual, tell your guide promptly. For the wider safety plan, read the <Link href="/kilimanjaro/safety" className="font-semibold text-terracotta underline">Kilimanjaro safety guide</Link>.</p>
      </section>

      <section id="camp-layout" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Camp in detail</h2>
        <p className="mt-4 text-base leading-8 text-muted">On camping routes, the crew sets up sleeping tents, a mess tent, a kitchen tent and crew tents. A toilet tent may also be included, depending on package. Camps also have park facilities.</p>
        <div className="mt-5"><CampDiagram /></div>
        <Callout className="mt-5" variant="note">Marangu uses mountain huts with bunk beds. Our Rongai itineraries include one hut night, and Mount Meru uses huts. Confirm the accommodation for your chosen package.</Callout>
      </section>

      <section id="sleeping" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Sleeping on the mountain</h2>
        <p className="mt-4 text-base leading-8 text-muted">Camping tents are generally shared by two climbers, and mattresses are provided. Bring a four-season sleeping bag suited to cold nights at high camps. A warm hat, earplugs or a bottle of warm water at your feet may help you settle; use a pee bottle only if you are comfortable and know how to use it safely.</p>
        <p className="mt-4 text-base leading-8 text-muted">Marangu huts have bunk beds, shared rooms and communal dining. Compare the <Link href="/kilimanjaro/guide/packing-list" className="font-semibold text-terracotta underline">packing list</Link> and <Link href="/kilimanjaro/guide/gear-rental" className="font-semibold text-terracotta underline">gear rental guide</Link> for your sleeping system.</p>
      </section>

      <section id="toilets" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Toilets and washing</h2>
        <p className="mt-4 text-base leading-8 text-muted">Most camps have park-built toilets. Our portable toilet tent is included according to package; luxury climbs include a private one. A bowl of warm washing water is provided in the morning and evening. Bring wet wipes, toilet paper and waste bags, and ask your guide where waste should go.</p>
        <p className="mt-4 text-base leading-8 text-muted">For a night toilet trip, a headlamp and warm layers help. A pee bottle can make it easier to avoid leaving a warm sleeping bag, but practise at home and keep it separate from drinking bottles. For more detail on privacy and period planning, see <Link href="/kilimanjaro/guide/women-on-kilimanjaro" className="font-semibold text-terracotta underline">Women on Kilimanjaro</Link>.</p>
      </section>

      <section id="leave-no-trace" className="mb-10 scroll-mt-28">
        <h2 className="font-heading text-3xl text-earth">Respect the mountain</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {["Pack out what you carry in.", "Do not leave litter behind.", "Stay on the marked path.", "Respect the mountain and the crew."].map((item) => <li key={item} className="rounded-xl border border-sand bg-white p-4 text-sm leading-6 text-muted">{item}</li>)}
        </ul>
        {/* TODO(CONFIRM): confirm and add the operator's specific environmental commitments. */}
      </section>
    </ArticleLayout>
  );
}
