export default function Header({ title, accent, accentColor = "var(--orange)", subtitle, children }) {
  return (
    <header className="topbar">
      <h1 className="h1">{title}<span style={{ color: accentColor }}>{accent}</span></h1>
      {subtitle && <p className="subtitle">{subtitle}</p>}
      {children}
    </header>
  );
}
