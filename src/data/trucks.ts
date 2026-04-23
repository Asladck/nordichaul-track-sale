export type TruckCategory = "long-haul" | "regional" | "electric" | "heavy-duty";

export interface TruckSpec {
  label: string;
  value: string;
}

export interface Truck {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: TruckCategory;
  image: string;
  heroImage: string;
  gallery: string[];
  specs: TruckSpec[];
  features: { title: string; description: string; icon: string }[];
  badge?: string;
}

export const trucks: Truck[] = [
  {
    id: "nh-x90",
    name: "NH X90",
    tagline: "Conquer Every Horizon",
    description:
      "The flagship long-haul titan. Built for drivers who demand the absolute best over thousands of kilometers. The X90 redefines what a long-distance truck can be.",
    category: "long-haul",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1200&q=80",
    ],
    badge: "Bestseller",
    specs: [
      { label: "Engine", value: "NH D16 – 750 hp" },
      { label: "Torque", value: "3,700 Nm" },
      { label: "Transmission", value: "I-Shift 14-speed" },
      { label: "GVW", value: "44 tonnes" },
      { label: "Cab Type", value: "Globetrotter XL" },
      { label: "Fuel Tank", value: "2 × 570L" },
      { label: "Wheelbase", value: "3,900 mm" },
      { label: "Euro Standard", value: "Euro 6E" },
    ],
    features: [
      {
        title: "AI Co-Pilot",
        description: "Intelligent driver assistance with predictive cruise control, lane keeping, and fatigue detection.",
        icon: "brain",
      },
      {
        title: "Living Cab",
        description: "A 2.5m² sleeping space with smart climate, premium mattress, and full connectivity suite.",
        icon: "home",
      },
      {
        title: "360° Safety",
        description: "Full perimeter radar, night vision, automatic emergency braking across all scenarios.",
        icon: "shield",
      },
      {
        title: "Fuel Optimizer",
        description: "Topography-aware engine management cuts fuel consumption by up to 8%.",
        icon: "zap",
      },
    ],
  },
  {
    id: "nh-r75",
    name: "NH R75",
    tagline: "Regional Precision",
    description:
      "The R75 is engineered for regional distribution — agile enough for urban delivery, powerful enough for demanding regional routes.",
    category: "regional",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=80",
    ],
    specs: [
      { label: "Engine", value: "NH D13 – 500 hp" },
      { label: "Torque", value: "2,600 Nm" },
      { label: "Transmission", value: "I-Shift 12-speed" },
      { label: "GVW", value: "32 tonnes" },
      { label: "Cab Type", value: "Day Cab / Sleeper" },
      { label: "Fuel Tank", value: "1 × 420L" },
      { label: "Wheelbase", value: "3,400 mm" },
      { label: "Euro Standard", value: "Euro 6E" },
    ],
    features: [
      {
        title: "Urban Maneuver",
        description: "Tight turning radius and enhanced visibility make city navigation effortless.",
        icon: "navigation",
      },
      {
        title: "Driver Comfort",
        description: "Ergonomic cab with adjustable everything. Long days feel shorter.",
        icon: "user",
      },
      {
        title: "Load Intelligence",
        description: "Integrated load management and weight distribution monitoring.",
        icon: "bar-chart",
      },
      {
        title: "Connected Fleet",
        description: "Real-time telematics and fleet management via the NordicHaul Connect platform.",
        icon: "wifi",
      },
    ],
  },
  {
    id: "nh-e50",
    name: "NH E50 Electric",
    tagline: "Zero Emissions. Full Power.",
    description:
      "The future is electric. The E50 delivers 490 kW of electric power and 490km range per charge — without compromise on payload or performance.",
    category: "electric",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    ],
    badge: "New",
    specs: [
      { label: "Motor Output", value: "490 kW" },
      { label: "Peak Torque", value: "4,500 Nm" },
      { label: "Battery", value: "540 kWh" },
      { label: "Range", value: "490 km" },
      { label: "Charging", value: "DC 250 kW (80% in 90 min)" },
      { label: "GVW", value: "44 tonnes" },
      { label: "Cab Type", value: "Globetrotter" },
      { label: "CO₂", value: "0 g/km (TTW)" },
    ],
    features: [
      {
        title: "Zero Emissions",
        description: "Tank-to-wheel zero CO₂. Qualify for green zone access and sustainability incentives.",
        icon: "leaf",
      },
      {
        title: "Regenerative Braking",
        description: "Recovers up to 200 kWh on typical routes, extending range and reducing brake wear.",
        icon: "refresh-cw",
      },
      {
        title: "Smart Charging",
        description: "Fleet charging scheduler optimizes for off-peak rates and route planning.",
        icon: "battery-charging",
      },
      {
        title: "Silent Operation",
        description: "72 dB at speed — significantly quieter for driver wellbeing and urban compliance.",
        icon: "volume-x",
      },
    ],
  },
  {
    id: "nh-h120",
    name: "NH H120",
    tagline: "The Heavyweight Champion",
    description:
      "Built for the most extreme heavy-duty applications. Mining, construction, and oversize loads. When the job demands more, the H120 answers.",
    category: "heavy-duty",
    image: "https://images.unsplash.com/photo-1504439904031-93ded9f93e4e?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1504439904031-93ded9f93e4e?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1504439904031-93ded9f93e4e?w=1200&q=80",
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1200&q=80",
    ],
    specs: [
      { label: "Engine", value: "NH D16 – 900 hp" },
      { label: "Torque", value: "4,400 Nm" },
      { label: "Transmission", value: "I-Shift Dual Clutch 14-speed" },
      { label: "GVW", value: "120+ tonnes" },
      { label: "Chassis", value: "Reinforced HD Frame" },
      { label: "Fuel Tank", value: "3 × 570L" },
      { label: "Drive Config", value: "8×4 / 10×4" },
      { label: "Euro Standard", value: "Euro 6E" },
    ],
    features: [
      {
        title: "900 hp Platform",
        description: "The most powerful NordicHaul engine ever. Handles extraordinary gradients and payloads.",
        icon: "activity",
      },
      {
        title: "HD Suspension",
        description: "Multi-leaf spring air suspension engineered for extreme load stability.",
        icon: "layers",
      },
      {
        title: "Integrated PTOs",
        description: "Multiple power take-off configurations for crane, tipper, and specialist bodies.",
        icon: "settings",
      },
      {
        title: "All-Terrain Drive",
        description: "Full differential lock, traction control, and ground clearance optimized for off-road.",
        icon: "map",
      },
    ],
  },
  {
    id: "nh-r60",
    name: "NH R60",
    tagline: "Efficient. Reliable. Ready.",
    description:
      "The workhorse of regional fleets. Built for operators who need consistent, cost-effective performance every single day.",
    category: "regional",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1200&q=80",
    ],
    specs: [
      { label: "Engine", value: "NH D11 – 410 hp" },
      { label: "Torque", value: "2,100 Nm" },
      { label: "Transmission", value: "I-Shift 12-speed" },
      { label: "GVW", value: "26 tonnes" },
      { label: "Cab Type", value: "Day Cab" },
      { label: "Fuel Tank", value: "1 × 300L" },
      { label: "Wheelbase", value: "3,200 mm" },
      { label: "Euro Standard", value: "Euro 6E" },
    ],
    features: [
      {
        title: "Cost Efficiency",
        description: "Best-in-class fuel economy for regional routes under 500 km.",
        icon: "trending-down",
      },
      {
        title: "Easy Maintenance",
        description: "Extended service intervals and modular components reduce downtime.",
        icon: "tool",
      },
      {
        title: "Driver Safety",
        description: "Standard AEB, lane assist, and stability control.",
        icon: "shield",
      },
      {
        title: "Uptime Guarantee",
        description: "24/7 NH Service network with same-day response.",
        icon: "clock",
      },
    ],
  },
  {
    id: "nh-e30",
    name: "NH E30 Electric",
    tagline: "Urban Zero. Redefined.",
    description:
      "Designed for city distribution and last-mile logistics. Compact, silent, and emission-free — the perfect urban partner.",
    category: "electric",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80",
    heroImage: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1600&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&q=80",
    ],
    badge: "New",
    specs: [
      { label: "Motor Output", value: "280 kW" },
      { label: "Peak Torque", value: "2,400 Nm" },
      { label: "Battery", value: "280 kWh" },
      { label: "Range", value: "300 km" },
      { label: "Charging", value: "DC 150 kW (80% in 60 min)" },
      { label: "GVW", value: "27 tonnes" },
      { label: "Cab Type", value: "Day Cab Urban" },
      { label: "CO₂", value: "0 g/km (TTW)" },
    ],
    features: [
      {
        title: "Urban Certified",
        description: "Meets all low emission zone requirements across Europe.",
        icon: "leaf",
      },
      {
        title: "Compact Design",
        description: "Short wheelbase for tight urban delivery environments.",
        icon: "minimize",
      },
      {
        title: "Night Charging",
        description: "AC 22 kW overnight depot charging — full by morning.",
        icon: "moon",
      },
      {
        title: "Digital Dash",
        description: "Full touchscreen interface with route planning and charging stop integration.",
        icon: "monitor",
      },
    ],
  },
];

export const categoryLabels: Record<TruckCategory, string> = {
  "long-haul": "Long Haul",
  regional: "Regional",
  electric: "Electric",
  "heavy-duty": "Heavy Duty",
};
