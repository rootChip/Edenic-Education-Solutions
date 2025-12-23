import { bookConsultation } from "../utils/bookConsultation";

export default function Offerings() {
  return (
    <section className="offerings">
      <h2>Offerings</h2>

      <div className="offer-grid">
        <div className="offer-card">
          <h3>Back to Basics Academic Recovery</h3>
          <p>Foundations in reading, writing, and math skills.</p>
        </div>

        <div className="offer-card">
          <h3>English Language Development</h3>
          <p>Newcomer support for children and adults.</p>
        </div>

        <div className="offer-card">
          <h3>Homeschool / Homebound Support</h3>
          <p>Academic tutoring, testing support, and Notice of Intent guidance.</p>
        </div>

        <div className="offer-card">
          <h3>Global Learning Initiative</h3>
          <p>
            Mindful cultural learning with life skills, financial, and leadership
            experiences.
          </p>
        </div>
      </div>

      <div className="offer-cta">
  <button className="btn-secondary" onClick={bookConsultation}>
    Book a Consultation
  </button>
</div>
    </section>
  );
}
