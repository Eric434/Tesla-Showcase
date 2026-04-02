import teslaLogo from "@assets/logo.svg";

const footerColumns = [
  {
    heading: "Tesla",
    links: [
      { label: "About Tesla", href: "https://www.tesla.com/about" },
      { label: "Careers", href: "https://www.tesla.com/careers" },
      { label: "Investor Relations", href: "https://ir.tesla.com/" },
      { label: "News", href: "https://www.tesla.com/blog" },
      { label: "Events", href: "https://www.tesla.com/events" },
    ],
  },
  {
    heading: "Vehicles",
    links: [
      { label: "Model S", href: "https://www.tesla.com/models" },
      { label: "Model 3", href: "https://www.tesla.com/model3" },
      { label: "Model X", href: "https://www.tesla.com/modelx" },
      { label: "Model Y", href: "https://www.tesla.com/modely" },
      { label: "Cybertruck", href: "https://www.tesla.com/cybertruck" },
      { label: "Roadster", href: "https://www.tesla.com/roadster" },
      { label: "Semi", href: "https://www.tesla.com/semi" },
    ],
  },
  {
    heading: "Energy",
    links: [
      { label: "Solar Panels", href: "https://www.tesla.com/solarpanels" },
      { label: "Solar Roof", href: "https://www.tesla.com/solarroof" },
      { label: "Powerwall", href: "https://www.tesla.com/powerwall" },
      { label: "Megapack", href: "https://www.tesla.com/megapack" },
      { label: "Commercial", href: "https://www.tesla.com/commercial" },
      { label: "Utilities", href: "https://www.tesla.com/utilities" },
    ],
  },
  {
    heading: "Charging",
    links: [
      { label: "Charging Overview", href: "https://www.tesla.com/charging" },
      { label: "Home Charging", href: "https://www.tesla.com/home-charging" },
      { label: "Supercharger", href: "https://www.tesla.com/supercharger" },
      { label: "Find Us", href: "https://www.tesla.com/findus" },
      { label: "Charging Calculator", href: "https://www.tesla.com/charging-calculator" },
      { label: "Host a Supercharger", href: "https://www.tesla.com/host-a-supercharger" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Demo Drive", href: "https://www.tesla.com/drive" },
      { label: "Trade-in", href: "https://www.tesla.com/tradein" },
      { label: "Insurance", href: "https://www.tesla.com/insurance" },
      { label: "Current Offers", href: "https://www.tesla.com/current-offers" },
      { label: "Customer Stories", href: "https://www.tesla.com/customer-stories" },
      { label: "Safety Report", href: "https://www.tesla.com/fsd/safety" },
      { label: "Help Me Choose", href: "https://www.tesla.com/choose" },
    ],
  },
];

const bottomLinks = [
  { label: "Privacy & Legal", href: "https://www.tesla.com/legal" },
  { label: "Privacy Policy", href: "https://www.tesla.com/legal/privacy" },
  { label: "Vehicle Recalls", href: "https://www.tesla.com/support/vehicle-recalls" },
  { label: "Contact", href: "https://www.tesla.com/contact" },
  { label: "News", href: "https://www.tesla.com/blog" },
  { label: "Get Updates", href: "https://www.tesla.com/updates" },
  { label: "Locations", href: "https://www.tesla.com/findus" },
];

export function Footer() {
  return (
    <footer className="bg-[#171a20] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-10 mb-14">
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <p className="text-xs uppercase tracking-widest text-white/30 mb-4 font-medium">
                {col.heading}
              </p>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img src={teslaLogo} alt="Tesla" className="h-3.5 w-auto invert brightness-200 opacity-40" />
            <p className="text-xs text-white/30">
              Tesla Community © {new Date().getFullYear()}. Powered by fans, driven by passion.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {bottomLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-white/30 hover:text-white/60 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
