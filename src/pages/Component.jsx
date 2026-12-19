import { useState } from "react";
import * as Icons from "lucide-react";
import Module from "./Module";
import ModuleCard from "./ModuleCard";
import "./Component.css";

const modules = [
  {
    id: "listings",
    title: "Listings",
    description: "A+ content, titles, images",
    icon: Icons.FileText,
    outcome: "Maximize conversion through visual and textual excellence.",
    cards: [
      { title: "A+ Content Design", description: "Crafting immersive product stories that drive higher conversion rates." },
      { title: "Title Optimization", description: "Strategic keyword placement for both search algorithms and human shoppers." },
      { title: "Image Stack Strategy", description: "High-impact visuals designed to answer every buyer question instantly." },
      { title: "Bullet Point Persuasion", description: "Benefit-driven copy that highlights unique selling points effectively." },
    ],
  },
  {
    id: "discovery",
    title: "Discovery",
    description: "Search ranking, keyword positioning",
    icon: Icons.Search,
    outcome: "Get found by the right buyers at the right moment.",
    cards: [
      { title: "Keyword Research", description: "Find the terms your buyers actually search for." },
      { title: "Ranking Tracking", description: "Monitor position changes across key search terms." },
    ],
  },
  {
    id: "operations",
    title: "Operations",
    description: "Warehouse placement, delivery speed",
    icon: Icons.Settings,
    outcome: "Deliver faster while keeping costs under control.",
    cards: [
      { title: "Warehouse Placement", description: "Position inventory closer to your customers." },
      { title: "Delivery Speed", description: "Reduce shipping time to improve buy-box odds." },
    ],
  },
  {
    id: "budget",
    title: "Budget",
    description: "Ad allocation, campaign structure",
    icon: Icons.Wallet,
    outcome: "Spend smarter and improve return on ad spend.",
    cards: [
      { title: "Ad Allocation", description: "Distribute spend across your best performers." },
      { title: "Campaign Structure", description: "Organize campaigns for clean tracking and scaling." },
    ],
  },
  {
    id: "seasonal",
    title: "Seasonal",
    description: "Marketplace events and promotions",
    icon: Icons.CalendarDays,
    outcome: "Capture demand spikes during major sale events.",
    cards: [
      { title: "Event Calendar", description: "Plan ahead for big sale days and festivals." },
      { title: "Promotion Setup", description: "Prepare deals and coupons before events start." },
    ],
  },
  {
    id: "quick-commerce",
    title: "Quick Commerce",
    description: "Fast-delivery platforms and high-frequency demand",
    icon: Icons.ShoppingBag,
    outcome: "Win on speed-first platforms with repeat demand.",
    cards: [
      { title: "Platform Onboarding", description: "Get listed and live on quick-delivery platforms." },
      { title: "Dark Store Stocking", description: "Keep high-velocity items always in stock." },
    ],
  },
];

export default function Component() {
  const [activeId, setActiveId] = useState(modules[0].id);
  const active = modules.find((m) => m.id === activeId);

  return (
    <>
      <div className="title-01">
        <h1>
          How we execute for <br />
          <span className="title-02">performance.</span>
        </h1>
        <h4>THE OPERATING SYSTEM</h4>
        <p>Different Modules. One Operating System.</p>
      </div>

      <div className="os-layout">
        <aside className="sidebar">
          {modules.map((m) => (
            <Module
              key={m.id}
              title={m.title}
              description={m.description}
              icon={m.icon}
              active={m.id === activeId}
              onClick={() => setActiveId(m.id)}
            />
          ))}
        </aside>

        <main className="panel">
          <div className="outcome">
            <span className="outcome-label">TARGET OUTCOME</span>
            <h2>{active.outcome}</h2>
          </div>

          <div className="cards-grid">
            {active.cards.map((c) => (
              <ModuleCard key={c.title} title={c.title} description={c.description} />
            ))}
          </div>
        </main>
      </div>
    </>
  );
}