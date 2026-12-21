import "./Practice1.css";
import { useState } from "react";

export default function Practice1() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      tbIcon: "RoA",
      tittle: "Quality Demand",
      description: "RATE OF ACQUISITION",
      description1: "Speed at which you get net new buyers.",
      description2: "Explore How to Get Better Buyers",
      impact: "+26% New Users",
      content: [
        { tittle: "CRO" },
        { tittle: "SEO" },
        { tittle: "ADS" },
        { tittle: "INFLUENCER MARKETING" }
      ]
    },
    {
      tbIcon: "AOV",
      tittle: "Value Capture",
      description: "AVERAGE ORDER VALUE",
      description1: "Spend a customer makes per purchase.",
      description2: "Explore How to Increase Order Value",
      impact: "+26% Cart Value",
      content: [
        { tittle: "UPSELL" },
        { tittle: "CROSS SELL" },
        { tittle: "FUNNELS" },
        { tittle: "ANALYTICS" }
      ]
    },
    {
      tbIcon: "PF",
      tittle: "Compounding Growth",
      description: "PURCHASE FREQUENCY",
      description1: "How frequently your existing customers buy from you.",
      description2: "Explore How to Grow Repeat Revenue",
      impact: "+26% Returns",
      content: [
        { tittle: "RETARGETING" },
        { tittle: "SEGMENTATION" },
        { tittle: "EMAIL MARKETING" },
        { tittle: "LOYALTY" }
      ]
    }
  ];

  const currentStage = tabs[activeTab];

  return (
    <section className="practice-section">
      <div className="box-model">
        {/* LEFT COLUMN: HEADER + CARDS */}
        <div className="left-column">
          <div className="section-header">
            <span className="framework-badge">FRAMEWORK IN PRACTICE</span>
            <h1 className="main-heading">
              The Three Forces That <br />
              <span>Drive Scale</span>
            </h1>
            <p className="sub-heading">
              Stop guessing. Start growing with our proven framework that
              compounds outcomes.
            </p>
          </div>

          <div className="cards-container">
            {tabs.map((item, index) => (
              <div
                key={index}
                onMouseEnter={() => setActiveTab(index)}
                className={`box-model1 ${activeTab === index ? "active" : ""}`}
              >
                <h1>{item.tbIcon}</h1>

                <div className="box-model2">
                  <h2>{item.tittle}</h2>
                  <h4>{item.description}</h4>
                  <p className="card-description">{item.description1}</p>

                  <div className="scnd-box">
                    {item.content.map((contentItem, contentIndex) => (
                      <div className="thrd-box" key={contentIndex}>
                        <h2>{contentItem.tittle}</h2>
                      </div>
                    ))}
                  </div>

                  <p className="explore-text">
                    {item.description2} <span>→</span>
                  </p>
                </div>

                <span className="card-number">0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE DIAGRAM */}
        <div className="right-box1">
          <div className={`venn-diagram ${activeTab === 0 ? "active" : ""}`}>
            <div className="circle circle-top">
              <h2>RoA</h2>
            </div>

            <div className="circle circle-left">
              <h2>AOV</h2>
            </div>

            <div className="circle circle-right">
              <h2>PF</h2>
            </div>

            <span className="percentage percentage-left">26%</span>
            <span className="percentage percentage-right">26%</span>
            <span className="percentage percentage-bottom">26%</span>

            <div className="center-circle">
              <h1>2X</h1>
            </div>

            <div className={`impact-card position-${activeTab}`}>
              <div className="impact-icon">↗</div>
              <div>
                <h4>POTENTIAL IMPACT</h4>
                <h3>{currentStage.impact}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
