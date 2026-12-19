import "./module.css";

export default function Module({ title, description, icon: Icon, active, onClick }) {
  return (
    <button
      type="button"
      className={`module-item ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <div className="module-icon">
        <Icon size={20} />
      </div>
      <div className="module-text">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </button>
  );
}