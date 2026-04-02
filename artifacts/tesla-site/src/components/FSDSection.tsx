import { motion } from "framer-motion";

const features = [
  {
    title: "Traffic-Aware Cruise Control",
    description: "Matches the speed of surrounding traffic, automatically slowing when approaching slower vehicles.",
  },
  {
    title: "Autosteer",
    description: "Assists steering within clearly-marked lanes and uses traffic-aware cruise control simultaneously.",
  },
  {
    title: "Auto Lane Change",
    description: "Assists in moving to an adjacent lane on the highway when Autosteer is engaged.",
  },
  {
    title: "Navigate on Autopilot",
    description: "Actively guides your car from a highway on-ramp to off-ramp, including suggesting lane changes.",
  },
  {
    title: "Autopark",
    description: "Parallel and perpendicular parking with a single touch — the car does the work.",
  },
  {
    title: "Summon",
    description: "Your car can navigate parking lots and find its way to you using its cameras and sensors.",
  },
];

export function FSDSection() {
  return (
    <section className="relative bg-gradient-to-b from-[#0a0a0a] to-black py-24 px-6 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#3E6AE1]/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs uppercase tracking-widest text-[#3E6AE1] mb-4 font-medium">Technology</p>
            <h2 className="text-4xl md:text-5xl font-semibold text-white tracking-tight mb-6">
              Full Self-Driving<br />
              <span className="text-white/50">(Supervised)</span>
            </h2>
            <p className="text-white/60 text-lg font-light leading-relaxed mb-8">
              The future of driving is here. Tesla's Full Self-Driving capability lets your car navigate city streets, 
              change lanes, park itself, and even come to you in a parking lot — all while you stay alert and in control.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <div className="bg-white/[0.05] border border-white/10 rounded-sm px-6 py-4 text-center">
                <p className="text-2xl font-bold text-white">$99<span className="text-base font-normal text-white/50">/mo</span></p>
                <p className="text-xs text-white/40 uppercase tracking-wider mt-1">Monthly Subscription</p>
              </div>
              <div className="bg-white/[0.05] border border-white/10 rounded-sm px-6 py-4 text-center">
                <p className="text-2xl font-bold text-white">8</p>
                <p className="text-xs text-white/40 uppercase tracking-wider mt-1">Surround Cameras</p>
              </div>
              <div className="bg-white/[0.05] border border-white/10 rounded-sm px-6 py-4 text-center">
                <p className="text-2xl font-bold text-white">1B+</p>
                <p className="text-xs text-white/40 uppercase tracking-wider mt-1">Miles Driven</p>
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href="https://www.tesla.com/drive"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 text-sm font-semibold bg-[#3E6AE1] text-white hover:bg-[#3E6AE1]/90 rounded-sm transition-colors"
              >
                Demo FSD (Supervised)
              </a>
              <a
                href="https://www.tesla.com/fsd"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 text-sm font-semibold bg-white/10 text-white hover:bg-white/20 rounded-sm transition-colors"
              >
                Learn More
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.07 }}
                className="bg-white/[0.04] border border-white/8 rounded-sm p-5 hover:bg-white/[0.07] transition-colors duration-200"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#3E6AE1] mb-3" />
                <h4 className="text-sm font-semibold text-white mb-2">{feature.title}</h4>
                <p className="text-xs text-white/50 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
