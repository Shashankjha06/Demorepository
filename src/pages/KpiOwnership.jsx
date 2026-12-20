import {
  BarChart3, TrendingUp, Zap, Target, PlayCircle, RotateCw,
  Terminal, RefreshCw, ShieldCheck, Sparkles
} from "lucide-react";
import "./KpiOwnership.css";

const nodes = [
  { no: "01", title: "KPI Ownership", text: "Track the KPIs that matter to your business.", Icon: BarChart3 },
  { no: "02", title: "Continuous Measurement", text: "Live data flows in automatically.", Icon: TrendingUp },
  { no: "03", title: "Automated Improvements", text: "Automate optimizations that improve performance.", Icon: Zap },
  { no: "04", title: "Data-Driven Decisions", text: "AI insights turn data into better decisions.", Icon: Target },
  { no: "05", title: "Execution", text: "The system executes and implements.", Icon: PlayCircle },
  { no: "06", title: "Optimize & Repeat", text: "Continuously optimize for compounding growth.", Icon: RotateCw },
];

const features = [
  { label: "KPIs live inside the system", Icon: Terminal },
  { label: "Continuous measurement", Icon: RefreshCw },
  { label: "Automated improvements", Icon: Zap },
  { label: "Data-driven decisions", Icon: ShieldCheck },
];

export default function KpiOwnership() {
  return (
    <section className="kpi-section">

      {/* LEFT: DIAGRAM CARD */}
      <div className="kpi-visual-card">
        <div className="kpi-scale">
          <div className="kpi-panel">

            <div className="kpi-glow"></div>
            <div className="kpi-ring kpi-ring-1"></div>
            <div className="kpi-ring kpi-ring-2"></div>
            <div className="kpi-ring kpi-ring-3"></div>

            <h3 className="kpi-center">VAR<span>80</span></h3>

            {/* curved arrows */}
            <svg className="kpi-arrows" viewBox="0 0 460 460">
              <defs>
                <marker id="kpiArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                  <path d="M1 1 L6 4 L1 7" fill="none" stroke="#f0645c" strokeWidth="1.4" strokeLinecap="round" />
                </marker>
              </defs>
              <path d="M172 66 Q225 38 278 68" markerEnd="url(#kpiArrow)" />
              <path d="M386 135 Q412 165 392 190" markerEnd="url(#kpiArrow)" />
              <path d="M384 278 Q380 300 366 320" markerEnd="url(#kpiArrow)" />
              <path d="M276 388 Q225 412 176 384" markerEnd="url(#kpiArrow)" />
              <path d="M96 322 Q78 300 72 280" markerEnd="url(#kpiArrow)" />
              <path d="M64 190 Q70 160 88 136" markerEnd="url(#kpiArrow)" />
            </svg>

            {/* small round icons on the path */}
            <span className="kpi-dot kpi-dot-top"><BarChart3 size={12} /></span>
            <span className="kpi-dot kpi-dot-right"><Zap size={12} /></span>
            <span className="kpi-dot kpi-dot-bottom"><Sparkles size={12} /></span>
            <span className="kpi-dot kpi-dot-left"><RotateCw size={12} /></span>

            {/* six cards */}
            {nodes.map(({ no, title, text, Icon }, i) => (
              <div key={no} className={`kpi-node kpi-node-${i + 1}`}>
                <div className="kpi-node-head">
                  <span className="kpi-node-no">{no}</span>
                  <h4>{title}</h4>
                </div>
                <div className="kpi-node-body">
                  <span className="kpi-node-icon"><Icon size={14} /></span>
                  <p>{text}</p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* RIGHT: CONTENT */}
      <div className="kpi-content">
        <span className="kpi-label">KPI OWNERSHIP</span>

        <h2 className="kpi-title">
          The Difference Is
          <span>Execution</span>
        </h2>

        <p className="kpi-lead">
          An operating system that runs alongside your business and owns outcomes.
        </p>

        <hr className="kpi-line" />

        <p className="kpi-strong">
          Var80 operates growth continuously by tracking, executing, and
          optimizing the same KPIs your business is measured on.
        </p>

        <hr className="kpi-line" />

        <div className="kpi-features">
          {features.map(({ label, Icon }) => (
            <div key={label} className="kpi-feature">
              <span className="kpi-feature-icon"><Icon size={16} /></span>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}