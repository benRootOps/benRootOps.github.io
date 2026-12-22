import SectionTitle from "../components/SectionTitle.jsx";
import learning from "../data/learning.json";
import "./Learning.css";

export default function Learning() {
  return (
    <section id="learning">
      <div className="container">
        <SectionTitle eyebrow="05_currently_learning" title="What I'm Currently Learning" />
        <div className="learn-grid">
          {learning.map((item) => (
            <div className="learn-card" key={item.title}>
              <div className="pct">IN PROGRESS</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
