const NAV = [
  { id: "home", icon: "💪", label: "Entreno" },
  { id: "diet", icon: "🥗", label: "Dieta" },
  { id: "history", icon: "📋", label: "Historial" },
  { id: "stats", icon: "📊", label: "Progreso" },
];

export default function NavBar({ screen, onChange }) {
  return (
    <nav className="navbar">
      {NAV.map(b => (
        <button key={b.id} className={"nav-btn" + (screen === b.id ? " active" : "")}
          onClick={() => onChange(b.id)} aria-current={screen === b.id ? "page" : undefined}>
          <span className="nav-icon" aria-hidden="true">{b.icon}</span>
          {b.label}
        </button>
      ))}
    </nav>
  );
}
