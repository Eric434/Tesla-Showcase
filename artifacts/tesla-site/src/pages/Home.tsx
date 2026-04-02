import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ModelShowcase } from "@/components/ModelShowcase";
import { CommunityChat } from "@/components/CommunityChat";
import { Footer } from "@/components/Footer";

const models = [
  {
    id: "model-s",
    name: "Model S",
    tagline: "Plaid: Beyond Ludicrous",
    image: "/src/assets/model-s.png",
    specs: {
      range: "396 mi",
      acceleration: "1.99 s",
      topSpeed: "200 mph"
    },
    reverse: false
  },
  {
    id: "model-3",
    name: "Model 3",
    tagline: "The Car of the Future",
    image: "/src/assets/model-3.png",
    specs: {
      range: "341 mi",
      acceleration: "3.1 s",
      topSpeed: "162 mph"
    },
    reverse: true
  },
  {
    id: "model-x",
    name: "Model X",
    tagline: "Utility meets Performance",
    image: "/src/assets/model-x.png",
    specs: {
      range: "326 mi",
      acceleration: "2.5 s",
      topSpeed: "149 mph"
    },
    reverse: false
  },
  {
    id: "model-y",
    name: "Model Y",
    tagline: "Room for Everyone",
    image: "/src/assets/model-y.png",
    specs: {
      range: "310 mi",
      acceleration: "3.5 s",
      topSpeed: "155 mph"
    },
    reverse: true
  },
  {
    id: "cybertruck",
    name: "Cybertruck",
    tagline: "Better utility than a truck with more performance than a sports car",
    image: "/src/assets/cybertruck.png",
    specs: {
      range: "340 mi",
      acceleration: "2.6 s",
      topSpeed: "130 mph"
    },
    reverse: false
  },
  {
    id: "roadster",
    name: "Roadster",
    tagline: "The quickest car in the world, with record-setting acceleration, range and performance.",
    image: "/src/assets/roadster.png",
    specs: {
      range: "620 mi",
      acceleration: "1.9 s",
      topSpeed: "250+ mph"
    },
    reverse: true
  }
];

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white overflow-x-hidden selection:bg-[#E31937] selection:text-white">
      <Navigation />
      <Hero />
      
      <div id="models">
        {models.map((model) => (
          <ModelShowcase key={model.id} {...model} />
        ))}
      </div>

      <CommunityChat />
      <Footer />
    </main>
  );
}