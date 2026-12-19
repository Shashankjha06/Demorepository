import { ArrowUpRight } from "lucide-react";
import "./module.css";

export default function ModuleCard({ title, description }) {
  return (
    <div className="logic-card">
      <div className="logic-body">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
      <a href="#" className="logic-footer">
        MODULE LOGIC <ArrowUpRight size={12} />
      </a>
    </div>
  );
}