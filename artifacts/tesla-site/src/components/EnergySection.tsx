import { motion } from "framer-motion";
import { Sun, Zap, Battery, Building2 } from "lucide-react";

const products = [
  {
    icon: Sun,
    name: "Solar Panels",
    tagline: "Produce Clean Energy From Your Roof",
    description: "Convert sunlight into electricity with Tesla's most efficient solar panels to date, with a sleek integrated look.",
    learnHref: "https://www.tesla.com/solarpanels",
    orderHref: "https://www.tesla.com/energy/design?poi=solarpanels",
    accent: "#f59e0b",
  },
  {
    icon: Sun,
    name: "Solar Roof",
    tagline: "Beautiful Roofs. Clean Energy.",
    description: "Solar Roof is the only roof that can help pay for itself with the energy you produce. Power your home at a lower cost than a traditional roof.",
    learnHref: "https://www.tesla.com/solarroof",
    orderHref: "https://www.tesla.com/solarroof/design",
    accent: "#f59e0b",
  },
  {
    icon: Battery,
    name: "Powerwall",
    tagline: "24/7 Home Backup Power",
    description: "A rechargeable home battery system that stores energy from solar or the grid. Keeps the lights on during outages automatically.",
    learnHref: "https://www.tesla.com/powerwall",
    orderHref: "https://www.tesla.com/powerwall/design",
    accent: "#3E6AE1",
  },
  {
    icon: Building2,
    name: "Megapack",
    tagline: "Utility-Scale Energy Storage",
    description: "A massive battery solution for utility companies and large commercial businesses. Up to 3.9 MWh of energy storage per unit.",
    learnHref: "https://www.tesla.com/megapack",
    orderHref: "https://www.tesla.com/megapack",
    accent: "#10b981",
  },
];

export function EnergySection() {
  return (
    <section id="energy" className="bg-[#0a0a0a] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-xs uppercase tracking-widest text-white/40 mb-3 font-medium">Sustainable Energy</p>
          <h2 className="text-4xl md:text-5xl font-semibold text-white tracking-tight mb-4">
            Clean Energy<br />for Every Home
          </h2>
          <p className="text-white/60 max-w-xl text-lg font-light">
            Tesla's integrated energy products allow you to generate, store, and consume renewable energy at home and at scale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-px bg-white/5">
          {products.map((product, i) => {
            const Icon = product.icon;
            return (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-[#0a0a0a] p-8 flex flex-col group"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${product.accent}20`, color: product.accent }}
                >
                  <Icon size={20} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{product.name}</h3>
                <p className="text-sm font-medium text-white/50 mb-4">{product.tagline}</p>
                <p className="text-sm text-white/40 leading-relaxed flex-1">{product.description}</p>
                <div className="flex gap-4 mt-8 pt-6 border-t border-white/5">
                  <a
                    href={product.learnHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-white/70 hover:text-white tracking-widest uppercase transition-colors"
                  >
                    Learn
                  </a>
                  <a
                    href={product.orderHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold tracking-widest uppercase transition-colors"
                    style={{ color: product.accent }}
                  >
                    Order
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 flex flex-wrap gap-x-8 gap-y-3"
        >
          {["Schedule a Consultation", "Why Solar", "Incentives", "Commercial", "Utilities"].map((link) => (
            <a
              key={link}
              href="https://www.tesla.com/solarpanels"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/40 hover:text-white/80 transition-colors"
            >
              {link}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
