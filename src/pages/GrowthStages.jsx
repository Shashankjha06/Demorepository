
import { useState } from "react";
import { Store, TrendingUp, Rocket, Check } from "lucide-react";
import "./GrowthStages.css";

const stages = [
  {
    tab: "01. Launch Right",
    icon: Store,
    title: "Early-Stage Brands",
    description:
      "For companies just launching or planning their online presence.",

    challenges: [
      "You sell offline or via distributors and want to go D2C",
      "You're launching your first Shopify store",
      "You want the right foundation from day one"
    ],

    benefits: [
      "Brick-to-click eCommerce setup",
      "Conversion-ready Shopify theme",
      "SEO-first product & category structure",
      "Analytics and tracking from day one"
    ],

    resources: ["Starter Kit", "Conversion Theme", "SEO SOPs"]
  },

  {
    tab: "02. Get Traction",
    icon: TrendingUp,
    title: "Entry-Level Strategy",
    description:
      "For brands that have launched but struggle to convert traffic into revenue.",

    challenges: [
      "You have traffic but low sales",
      "Ads don't break even",
      "Conversion feels like a leaky bucket"
    ],

    benefits: [
      "Full CRO audit across every page",
      "SEO + paid acquisition playbooks",
      "Email flows and retargeting strategies",
      "Data-led automation to improve ROAS"
    ],

    resources: [
      "CRO Checklist",
      "Email Generator",
      "Quiz App",
      "DataCX"
    ]
  },

  {
    tab: "03. Scale Predictably",
    icon: Rocket,
    title: "Scaling Brands",
    description:
      "For established brands looking to grow across channels and markets.",

    challenges: [
      "You want to expand into new marketplaces",
      "Growth is becoming difficult to manage",
      "You need predictable and profitable scaling"
    ],

    benefits: [
      "Multi-channel growth strategy",
      "Advanced performance marketing",
      "Marketplace expansion planning",
      "Data-driven growth optimization"
    ],

    resources: [
      "Growth Strategy",
      "Marketplace Playbook",
      "Analytics",
      "Scale SOPs"
    ]
  }
];

export default function GrowthStages() {
  const [activeStage, setActiveStage] = useState(0);

  const currentStage = stages[activeStage];
  const StageIcon = currentStage.icon;

  return (
    <section className="growth-stages">

      {/* HEADING */}
      <div className="growth-heading">

        <span className="growth-label">
          GROWTH STAGES
        </span>

        <h1>
          One growth framework.{" "}
          <span>Adapted to<br /> where you are.</span>
        </h1>

        <p>
          Whether you're launching your first store or scaling across
          markets, Var80 adapts to how your business operates today —
          and where it's headed next.
        </p>

      </div>

      {/* STAGE TABS */}
      <div className="growth-tabs">

        {stages.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <button
              key={index}
              className={
                activeStage === index
                  ? "growth-tab active-tab"
                  : "growth-tab"
              }
              onClick={() => setActiveStage(index)}
            >
              <Icon size={20} />
              <span>{stage.tab}</span>
            </button>
          );
        })}

      </div>

      {/* MAIN CARD */}
      <div className="growth-main-card">

        {/* LEFT CONTENT */}
        <div className="growth-left">

          <div className="growth-title-row">

            <div className="growth-stage-icon">
              <StageIcon size={27} />
            </div>

            <h2>{currentStage.title}</h2>

          </div>

          <p className="growth-description">
            {currentStage.description}
          </p>

          {/* CHALLENGES */}
          <div className="challenge-box">

            {currentStage.challenges.map((item, index) => (
              <div className="challenge-item" key={index}>
                <span className="challenge-dot"></span>
                <p>{item}</p>
              </div>
            ))}

          </div>

        </div>

        {/* RIGHT CONTENT */}
        <div className="growth-right">

          <h4>HOW VAR80 HELPS</h4>

          <div className="growth-benefits">

            {currentStage.benefits.map((item, index) => (
              <div className="growth-benefit" key={index}>
                <Check size={18} />
                <p>{item}</p>
              </div>
            ))}

          </div>

          <div className="growth-resources">

            {currentStage.resources.map((item, index) => (
              <span key={index}>{item}</span>
            ))}

          </div>

        </div>

      </div>

      {/* BOTTOM CONTENT */}
      <div className="growth-bottom">

        <p>
          The framework stays constant.
          <br />
          <strong>The execution evolves.</strong>
        </p>

        <button className="growth-cta">
          Explore the Growth OS <span>→</span>
        </button>

      </div>

    </section>
  );
}
