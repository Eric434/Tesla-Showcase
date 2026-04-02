import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { VehicleGridSection } from "@/components/VehicleGridSection";
import { ModelShowcase } from "@/components/ModelShowcase";
import { FSDSection } from "@/components/FSDSection";
import { EnergySection } from "@/components/EnergySection";
import { ChargingSection } from "@/components/ChargingSection";
import { CommunityChat } from "@/components/CommunityChat";
import { Footer } from "@/components/Footer";
import { QuickActionsBar } from "@/components/QuickActionsBar";

const models = [
  {
    id: "model-s",
    name: "Model S",
    tagline: "Plaid: Beyond Ludicrous",
    image: "/src/assets/model-s.png",
    specs: {
      range: "396 mi",
      acceleration: "1.99 s",
      topSpeed: "200 mph",
    },
    reverse: false,
  },
  {
    id: "model-3",
    name: "Model 3",
    tagline: "The Car of the Future",
    image: "/src/assets/model-3.png",
    specs: {
      range: "341 mi",
      acceleration: "3.1 s",
      topSpeed: "162 mph",
    },
    reverse: true,
  },
  {
    id: "model-x",
    name: "Model X",
    tagline: "Utility Meets Performance",
    image: "/src/assets/model-x.png",
    specs: {
      range: "326 mi",
      acceleration: "2.5 s",
      topSpeed: "149 mph",
    },
    reverse: false,
  },
  {
    id: "model-y",
    name: "Model Y",
    tagline: "America's Best Selling Vehicle",
    image: "/src/assets/model-y.png",
    specs: {
      range: "310 mi",
      acceleration: "3.5 s",
      topSpeed: "155 mph",
    },
    reverse: true,
  },
  {
    id: "cybertruck",
    name: "Cybertruck",
    tagline: "Built for any planet",
    image: "/src/assets/cybertruck.png",
    specs: {
      range: "340 mi",
      acceleration: "2.6 s",
      topSpeed: "130 mph",
    },
    reverse: false,
  },
  {
    id: "roadster",
    name: "Roadster",
    tagline: "The quickest car in the world, with record-setting acceleration, range and performance.",
    image: "/src/assets/roadster.png",
    specs: {
      range: "620 mi",
      acceleration: "1.9 s",
      topSpeed: "250+ mph",
    },
    reverse: true,
  },
];

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white overflow-x-hidden selection:bg-[#E31937] selection:text-white">
      <Navigation />
      <Hero />

      <VehicleGridSection />

      <div id="models">
        {models.map((model) => (
          <ModelShowcase key={model.id} {...model} />
        ))}
      </div>

      <FSDSection />
      <EnergySection />
      <ChargingSection />

      <CommunityChat />
      <Footer />
      <QuickActionsBar />
    </main>
  );
}
