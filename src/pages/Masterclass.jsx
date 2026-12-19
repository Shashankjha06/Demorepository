
import { Check, UserRound, ShieldCheck } from "lucide-react";
import "./Masterclass.css";

export default function Masterclass() {
  return (
    <section className="masterclass">

      <div className="masterclass-container">

        {/* LEFT CONTENT */}
        <div className="masterclass-left">

          <span className="masterclass-label">
            FREE MASTERCLASS
          </span>

          <h1>
            Master the
            <br />
            <span>Growth</span> Triad.
          </h1>

          <p className="masterclass-description">
            Unlock a power-packed session with Var80's
            growth engineers. Learn the exact, practical
            strategies we use to scale brands from $100k to
            $10M+.
          </p>

          {/* BENEFITS */}
          <div className="masterclass-benefits">

            <div className="benefit-item">
              <span className="check-icon">
                <Check size={15} />
              </span>
              <p>
                The 26% Multiplier: How to double revenue
                without doubling spend.
              </p>
            </div>

            <div className="benefit-item">
              <span className="check-icon">
                <Check size={15} />
              </span>
              <p>
                Applying the Triad: Practical workflows for
                Shopify, Meta, and Klaviyo.
              </p>
            </div>

            <div className="benefit-item">
              <span className="check-icon">
                <Check size={15} />
              </span>
              <p>
                Predictable Scale: Moving from 'hope' to a
                data-driven system.
              </p>
            </div>

            <div className="benefit-item">
              <span className="check-icon">
                <Check size={15} />
              </span>
              <p>
                High-Intent Acquisition: Mapping customer
                signals to profitability.
              </p>
            </div>

          </div>

          {/* BOTTOM DETAILS */}
          <div className="masterclass-stats">

            <div className="stat-item">
              <div className="stat-icon">
                <UserRound size={20} />
              </div>

              <div>
                <h4>120+</h4>
                <p>STORE OWNERS</p>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-icon">
                <ShieldCheck size={20} />
              </div>

              <div>
                <h4>100% Free</h4>
                <p>DIRECT ACCESS</p>
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT FORM */}
        <div className="masterclass-right">

          <div className="form-play-shape"></div>

          <div className="masterclass-form-content">

            <h2>Get Instant Access</h2>
            <p>Details needed to access.</p>

            <form onSubmit={(e) => e.preventDefault()}>

              <input
                type="text"
                placeholder="Enter Name *"
                required
              />

              <input
                type="email"
                placeholder="Enter Email *"
                required
              />

              <button type="submit">
                Submit
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}
