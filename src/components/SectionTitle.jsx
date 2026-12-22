// En-tête commun des sections : "// 01_about" + titre + sous-texte optionnel.
export default function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="section-head">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}
