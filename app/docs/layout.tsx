import "./docs.css";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <div className="docs-shell"><div className="docs-content">{children}</div></div>;
}
