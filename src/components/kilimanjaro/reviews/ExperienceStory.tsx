import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import SectionHeading from "@/components/ui/SectionHeading";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Callout from "@/components/inner/Callout";

const moments = [
  ["The first morning", "The rainforest is wetter and greener than you imagined. Your porters stride past with enormous loads, greeting you with a cheerful 'Jambo'. Within an hour you stop checking your phone and start listening to the birds."],
  ["Pole pole", "Your guide's favourite words are Swahili for slowly, slowly. Walking at the pace of the slowest climber feels odd at first and brilliant by day three, when you realise you are not even out of breath."],
  ["Camp at night", "A hot meal, a mug of tea and a sky so full of stars that the Milky Way looks like cloud. In camp you hear the crew laugh and sing, and the mountain becomes a village for a few days."],
  ["Summit night", "You wake at midnight, wrap up and walk into the dark behind a single line of headtorches. It is cold, steep and slow. Nobody ever says it is easy. Everyone says it is worth it."],
  ["Sunrise at the top", "The sky turns orange behind the curve of the earth, and the glaciers glow. You are at 5,895 m. People cry. People laugh. People hug a guide they met a week ago."],
  ["The crew", "Climbers talk about their crew more than the view. The guide who noticed they were quiet, the cook who made a birthday cake at 4,000 m, the porter who carried a daypack when no one asked."],
  ["The long way down", "The descent brings warmer air, hot showers and, for many, a surprising feeling of grief that it is over. You walk out of the forest a different person from the one who walked in."],
];

export default function ExperienceStory() {
  return (
    <Section id="experience-story" background="cream">
      <Container><SectionHeading eyebrow="THE MOMENTS THAT STAY WITH YOU" title="What a Kilimanjaro climb feels like" subtitle="People remember different things about Kilimanjaro. These are the moments that nearly everyone who goes up tells stories about." align="left" />
        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{moments.map(([title, text], index) => <StaggerItem key={title} className="rounded-3xl border border-sand bg-white p-5 shadow-card sm:p-6"><p className="font-heading text-5xl text-gold">0{index + 1}</p><h3 className="mt-3 font-heading text-2xl text-earth">{title}</h3><p className="mt-3 text-sm leading-7 text-muted">{text}</p></StaggerItem>)}</StaggerGroup>
        <Callout className="mt-6" variant="tip">These are the moments we plan every climb around. Your own story will be different, and we would love to hear it.</Callout>
        <div className="mt-8 rounded-3xl bg-forest p-6 text-white"><h3 className="font-heading text-2xl">On Mount Meru</h3><div className="mt-4 grid gap-3 sm:grid-cols-3">{["Buffalo and giraffe on the trail", "A razor-thin crater rim in the dark", "Kilimanjaro floating above the clouds at sunrise"].map((item) => <p key={item} className="rounded-xl border border-white/15 bg-white/5 p-4 text-sm leading-6 text-cream/85">{item}</p>)}</div></div>
      </Container>
    </Section>
  );
}
