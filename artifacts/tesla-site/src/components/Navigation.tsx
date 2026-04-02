import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import teslaLogo from "@assets/logo.svg";

const vehicleLinks = [
  { name: "Model S", href: "https://www.tesla.com/models", sub: ["Learn", "Order"] },
  { name: "Model 3", href: "https://www.tesla.com/model3", sub: ["Learn", "Order"] },
  { name: "Model Y", href: "https://www.tesla.com/modely", sub: ["Learn", "Order"] },
  { name: "Model X", href: "https://www.tesla.com/modelx", sub: ["Learn", "Order"] },
  { name: "Cybertruck", href: "https://www.tesla.com/cybertruck", sub: ["Learn", "Order"] },
  { name: "Roadster", href: "https://www.tesla.com/roadster", sub: ["Learn"] },
];

const vehicleResources = [
  "Current Offers", "Demo Drive", "Trade-in", "Pre-Owned",
  "Help Me Choose", "Compare", "Safety", "Fleet", "Semi", "Robotaxi",
];

const energyLinks = [
  { name: "Solar Panels", href: "https://www.tesla.com/solarpanels" },
  { name: "Solar Roof", href: "https://www.tesla.com/solarroof" },
  { name: "Powerwall", href: "https://www.tesla.com/powerwall" },
  { name: "Megapack", href: "https://www.tesla.com/megapack" },
];

const chargingLinks = [
  { name: "Charging", href: "https://www.tesla.com/charging" },
  { name: "Home Charging", href: "https://www.tesla.com/home-charging" },
  { name: "Supercharging", href: "https://www.tesla.com/supercharger" },
  { name: "Wall Connector", href: "https://www.tesla.com/commercial-wall-connector" },
];

const discoverLinks = [
  "Demo Drive", "Insurance", "Current Offers", "Learn",
  "Video Guides", "Customer Stories", "Events", "Safety",
];

const shopLinks = ["Charging", "Vehicle Accessories", "Apparel", "Lifestyle"];

const navItems = [
  { label: "Vehicles", megaMenu: "vehicles" },
  { label: "Energy", megaMenu: "energy" },
  { label: "Charging", megaMenu: "charging" },
  { label: "Discover", megaMenu: "discover" },
  { label: "Shop", megaMenu: "shop" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (menu: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 200);
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled || activeMenu
            ? "bg-[#171a20]/95 backdrop-blur-md"
            : "bg-transparent"
        }`}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="flex items-center justify-between px-8 h-14">
          <Link href="/" className="flex items-center z-50 relative">
            <img src={teslaLogo} alt="Tesla" className="h-4 w-auto invert brightness-200" />
          </Link>

          <nav
            className="hidden lg:flex items-center gap-2"
            onMouseLeave={handleMouseLeave}
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onMouseEnter={() => handleMouseEnter(item.megaMenu)}
                className={`px-4 py-4 text-sm font-medium text-white/90 hover:text-white transition-colors flex items-center gap-1 ${
                  activeMenu === item.megaMenu ? "text-white" : ""
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-1">
            <a
              href="#"
              className="px-4 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors"
            >
              Demo Drive
            </a>
            <a
              href="#community"
              className="px-4 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors"
            >
              Community
            </a>
            <a
              href="https://www.tesla.com/models/design"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-5 py-2 text-sm font-semibold bg-white text-[#171a20] hover:bg-white/90 transition-colors rounded-sm"
            >
              Order Now
            </a>
          </div>

          <button
            className="lg:hidden z-50 relative text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {activeMenu && (
            <motion.div
              key={activeMenu}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="bg-[#171a20]/98 backdrop-blur-xl border-t border-white/5 shadow-2xl"
              onMouseEnter={() => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
              }}
              onMouseLeave={handleMouseLeave}
            >
              <div className="max-w-6xl mx-auto px-8 py-8">
                {activeMenu === "vehicles" && (
                  <div className="flex gap-12">
                    <div className="flex gap-8 flex-1">
                      {vehicleLinks.map((v) => (
                        <div key={v.name} className="flex flex-col gap-1 min-w-[80px]">
                          <a
                            href={v.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-white hover:text-white/70 transition-colors"
                          >
                            {v.name}
                          </a>
                          {v.sub.map((s) => (
                            <a
                              key={s}
                              href={v.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-white/50 hover:text-white/80 transition-colors"
                            >
                              {s}
                            </a>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="border-l border-white/10 pl-12 min-w-[200px]">
                      <p className="text-xs uppercase tracking-widest text-white/30 mb-3">Resources</p>
                      <div className="flex flex-col gap-2">
                        {vehicleResources.map((r) => (
                          <a key={r} href="#" className="text-sm text-white/60 hover:text-white transition-colors">
                            {r}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeMenu === "energy" && (
                  <div className="flex gap-12">
                    <div className="flex gap-8 flex-1">
                      {energyLinks.map((e) => (
                        <div key={e.name} className="flex flex-col gap-1">
                          <a
                            href={e.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold text-white hover:text-white/70 transition-colors"
                          >
                            {e.name}
                          </a>
                          <a href={e.href} target="_blank" rel="noopener noreferrer" className="text-xs text-white/50 hover:text-white/80">Learn</a>
                          <a href={e.href} target="_blank" rel="noopener noreferrer" className="text-xs text-white/50 hover:text-white/80">Order</a>
                        </div>
                      ))}
                    </div>
                    <div className="border-l border-white/10 pl-12 min-w-[200px]">
                      <p className="text-xs uppercase tracking-widest text-white/30 mb-3">Resources</p>
                      {["Why Solar", "Incentives", "Schedule a Consultation", "Commercial", "Utilities"].map((r) => (
                        <a key={r} href="#" className="block text-sm text-white/60 hover:text-white transition-colors mb-2">{r}</a>
                      ))}
                    </div>
                  </div>
                )}

                {activeMenu === "charging" && (
                  <div className="flex gap-12">
                    <div className="flex gap-8 flex-1">
                      {chargingLinks.map((c) => (
                        <div key={c.name} className="flex flex-col gap-1">
                          <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white hover:text-white/70 transition-colors">
                            {c.name}
                          </a>
                          <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-xs text-white/50 hover:text-white/80">Learn</a>
                          <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-xs text-white/50 hover:text-white/80">Find</a>
                        </div>
                      ))}
                    </div>
                    <div className="border-l border-white/10 pl-12 min-w-[200px]">
                      {["Help Me Charge", "Charging Calculator", "Charging With NACS", "Host a Supercharger"].map((r) => (
                        <a key={r} href="#" className="block text-sm text-white/60 hover:text-white transition-colors mb-2">{r}</a>
                      ))}
                    </div>
                  </div>
                )}

                {activeMenu === "discover" && (
                  <div className="grid grid-cols-3 gap-4">
                    {discoverLinks.map((d) => (
                      <a key={d} href="#" className="text-sm text-white/60 hover:text-white transition-colors py-1">{d}</a>
                    ))}
                  </div>
                )}

                {activeMenu === "shop" && (
                  <div className="flex gap-8">
                    {shopLinks.map((s) => (
                      <a key={s} href="https://shop.tesla.com" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white hover:text-white/70 transition-colors">
                        {s}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#171a20]/98 backdrop-blur-xl flex flex-col overflow-y-auto"
          >
            <div className="flex justify-between items-center px-8 h-14 border-b border-white/10">
              <img src={teslaLogo} alt="Tesla" className="h-4 w-auto invert brightness-200" />
              <button onClick={() => setMobileMenuOpen(false)} className="text-white">
                <X size={22} />
              </button>
            </div>
            <nav className="flex flex-col px-8 py-6 gap-0">
              {[...navItems.map(i => i.label), "Demo Drive", "Community"].map((item) => (
                <a
                  key={item}
                  href={item === "Community" ? "#community" : "#"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-4 text-base font-medium text-white border-b border-white/10 flex items-center justify-between"
                >
                  {item}
                  <ChevronDown size={16} className="text-white/40" />
                </a>
              ))}
              <a
                href="https://www.tesla.com/models/design"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 px-6 py-3 text-sm font-semibold bg-white text-[#171a20] rounded-sm text-center"
              >
                Order Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
