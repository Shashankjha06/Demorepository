
import "./Framework.css";

export default function Framework() {
  return (
    <section className="framework">

      {/* LEFT SIDE */}
      <div className="framework-left">

        <span className="framework-label">
          FRAMEWORK IN PRACTICE
        </span>

        <h1>
          The Three Forces That
          <br />
          <span>Drive Scale</span>
        </h1>

        <p className="framework-subtitle">
          Stop guessing. Start growing with our proven
          <br />
          framework that compounds outcomes.
        </p>

        {/* CARD 1 */}
        <div className="force-card active">
          <div className="force-icon ">RoA</div>

          <div className="force-content">
            <h3>Quality Demand</h3>
            <h5>RATE OF ACQUISITION</h5>
            <p>Speed at which you get net new buyers.</p>

            <div className="force-tags">
              <span>CRO</span>
              <span>SEO</span>
              <span>ADS</span>
              <span>INFLUENCER MARKETING</span>
            </div>

            <a href="#">Explore How to Get Better Buyers →</a>
          </div>

          {/* <small className="card-number">01</small> */}
        </div>

        {/* CARD 2 */}
        <div className="force-card">
          <div className="force-icon">AOV</div>

          <div className="force-content-01">
            <h3>Value Capture</h3>
            <h5>AVERAGE ORDER VALUE</h5>
            <p>Spend a customer makes per purchase.</p>

            <div className="force-tags">
              <span>UPSELL</span>
              <span>CROSS SELL</span>
              <span>FUNNELS</span>
              <span>ANALYTICS</span>
            </div>

            <a href="#">Explore How to Increase Order Value →</a>
          </div>

          {/* <small className="card-number">02</small> */}
        </div>

        {/* CARD 3 */}
        <div className="force-card">
          <div className="force-icon">PF</div>

          <div className="force-content-02">
            <h3>Compounding Growth</h3>
            <h5>PURCHASE FREQUENCY</h5>
            <p>How frequently your existing customers buy from you.</p>

            <div className="force-tags">
              <span>RETARGETING</span>
              <span>SEGMENTATION</span>
              <span>EMAIL MARKETING</span>
              <span>LOYALTY</span>
            </div>

            <a href="#">Explore How to Grow Repeat Revenue →</a>
          </div>

          {/* <small className="card-number">03</small> */}
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="framework-right">

        <div className="impact-card">
          <span>📈</span>
          <div>
            <small>POTENTIAL IMPACT</small>
            <h4>+26% New Users</h4>
          </div>
        </div>

        <div className="circle-diagram">

          <div className="circle circle-top">
            <h3>RoA</h3>
          </div>

          <div className="circle circle-left">
            <h3>AOV</h3>
          </div>

          <div className="circle circle-right">
            <h3>PF</h3>
          </div>

          <span className="percentage percent-top-left">26%</span>
          <span className="percentage percent-top-right">26%</span>
          <span className="percentage percent-bottom">26%</span>

          <div className="circle-center">
            <h2>2X</h2>
          </div>

        </div>

      </div>

    </section>
  );
}
