import { motion } from "framer-motion";
import modelSImg from "@/assets/model-s.png";
import model3Img from "@/assets/model-3.png";
import modelXImg from "@/assets/model-x.png";
import modelYImg from "@/assets/model-y.png";
import cybertruckImg from "@/assets/cybertruck.png";
import roadsterImg from "@/assets/roadster.png";

const vehicles = [
  {
    name: "Model S",
    category: "Sport Sedan",
    range: "396 mi",
    acceleration: "1.99 s",
    image: modelSImg,
    href: "#model-s",
    learnHref: "https://www.tesla.com/models",
    orderHref: "https://www.tesla.com/models/design",
    featured: false,
  },
  {
    name: "Model 3",
    category: "Compact Sedan",
    range: "341 mi",
    acceleration: "3.1 s",
    image: model3Img,
    href: "#model-3",
    learnHref: "https://www.tesla.com/model3",
    orderHref: "https://www.tesla.com/model3/design",
    featured: false,
  },
  {
    name: "Model X",
    category: "Full-Size SUV",
    range: "326 mi",
    acceleration: "2.5 s",
    image: modelXImg,
    href: "#model-x",
    learnHref: "https://www.tesla.com/modelx",
    orderHref: "https://www.tesla.com/modelx/design",
    featured: false,
  },
  {
    name: "Model Y",
    category: "Midsize SUV",
    range: "310 mi",
    acceleration: "3.5 s",
    image: modelYImg,
    href: "#model-y",
    learnHref: "https://www.tesla.com/modely",
    orderHref: "https://www.tesla.com/modely/design",
    featured: false,
  },
  {
    name: "Cybertruck",
    category: "Pickup Truck",
    range: "340 mi",
    acceleration: "2.6 s",
    image: cybertruckImg,
    href: "#cybertruck",
    learnHref: "https://www.tesla.com/cybertruck",
    orderHref: "https://www.tesla.com/cybertruck/design",
    featured: false,
  },
  {
    name: "Roadster",
    category: "Sports Car",
    range: "620 mi",
    acceleration: "1.9 s",
    image: roadsterImg,
    href: "#roadster",
    learnHref: "https://www.tesla.com/roadster",
    orderHref: "https://www.tesla.com/roadster",
    featured: false,
  },
];

export function VehicleGridSection() {
  return (
    <section className="bg-[#f4f4f4] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-xs uppercase tracking-widest text-[#171a20]/40 mb-2 font-medium">Fleet Overview</p>
          <h2 className="text-3xl font-semibold text-[#171a20]">All Tesla Vehicles</h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {vehicles.map((v, i) => (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="bg-white group overflow-hidden rounded-sm relative"
            >
              <div className="relative h-44 overflow-hidden bg-gradient-to-b from-white to-gray-50">
                <motion.img
                  src={v.image}
                  alt={v.name}
                  className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 border-t border-gray-100">
                <p className="text-xs text-[#171a20]/40 uppercase tracking-wider mb-1">{v.category}</p>
                <h3 className="text-lg font-semibold text-[#171a20] mb-3">{v.name}</h3>
                <div className="flex gap-4 mb-4">
                  <div>
                    <p className="text-xs text-[#171a20]/40">Range</p>
                    <p className="text-sm font-semibold text-[#171a20]">{v.range}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#171a20]/40">0–60 mph</p>
                    <p className="text-sm font-semibold text-[#171a20]">{v.acceleration}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <a
                    href={v.learnHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 text-xs font-semibold text-center text-[#171a20] border border-[#171a20]/20 hover:bg-[#171a20] hover:text-white rounded-sm transition-all duration-200"
                  >
                    Learn
                  </a>
                  <a
                    href={v.orderHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 text-xs font-semibold text-center text-white bg-[#171a20] hover:bg-[#171a20]/80 rounded-sm transition-all duration-200"
                  >
                    Order
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
