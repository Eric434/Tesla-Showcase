import { motion } from "framer-motion";
import { Zap, Home, MapPin, Building } from "lucide-react";

const chargingTypes = [
  {
    icon: Home,
    name: "Home Charging",
    description: "Wake up every morning with a full charge. Plug in overnight with a Wall Connector or Mobile Connector.",
    stat: "Up to 44 mi/hr",
    statLabel: "With Wall Connector",
    href: "https://www.tesla.com/home-charging",
    color: "#3E6AE1",
  },
  {
    icon: Zap,
    name: "Supercharging",
    description: "Stop for coffee, not charging. The Tesla Supercharger network is one of the world's largest fast-charging networks — 50,000+ chargers globally.",
    stat: "250 kW",
    statLabel: "Max Charging Speed",
    href: "https://www.tesla.com/supercharger",
    color: "#E31937",
  },
  {
    icon: MapPin,
    name: "Destination Charging",
    description: "Thousands of destination charging locations at hotels, restaurants, and shopping centers keep you charged wherever life takes you.",
    stat: "50,000+",
    statLabel: "Global Locations",
    href: "https://www.tesla.com/findus",
    color: "#10b981",
  },
  {
    icon: Building,
    name: "For Business",
    description: "Attract customers and employees with Tesla charging. Wall Connectors and Superchargers can be installed at your business.",
    stat: "100%",
    statLabel: "Uptime Guarantee",
    href: "https://www.tesla.com/commercial-wall-connector",
    color: "#f59e0b",
  },
];

export function ChargingSection() {
  return (
    <section id="charging" className="bg-black py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-xs uppercase tracking-widest text-white/40 mb-3 font-medium">Charging</p>
          <h2 className="text-4xl md:text-5xl font-semibold text-white tracking-tight mb-4">
            Charge Anywhere,<br />Anytime
          </h2>
          <p className="text-white/60 max-w-xl text-lg font-light">
            The most convenient charging experience available. Whether at home, on the road, or at a destination.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {chargingTypes.map((type, i) => {
            const Icon = type.icon;
            return (
              <motion.a
                key={type.name}
                href={type.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white/[0.04] border border-white/8 rounded-sm p-8 flex flex-col group cursor-pointer hover:bg-white/[0.07] hover:border-white/15 transition-all duration-300"
              >
                <div
                  className="w-12 h-12 rounded-sm flex items-center justify-center mb-6 transition-all duration-300"
                  style={{ backgroundColor: `${type.color}18`, color: type.color }}
                >
                  <Icon size={22} />
                </div>

                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">{type.stat}</span>
                  <p className="text-xs text-white/40 uppercase tracking-wider mt-1">{type.statLabel}</p>
                </div>

                <h3 className="text-lg font-semibold text-white mb-3">{type.name}</h3>
                <p className="text-sm text-white/50 leading-relaxed flex-1">{type.description}</p>

                <div className="mt-6 pt-5 border-t border-white/5">
                  <span
                    className="text-xs font-semibold tracking-widest uppercase transition-colors"
                    style={{ color: type.color }}
                  >
                    Learn More →
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <a
            href="https://www.tesla.com/findus"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border border-white/20 text-white text-sm font-medium rounded-sm hover:bg-white hover:text-black transition-all duration-300 tracking-wide"
          >
            <MapPin size={14} />
            Find a Supercharger
          </a>
        </motion.div>
      </div>
    </section>
  );
}
