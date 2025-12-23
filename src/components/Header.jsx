import { bookConsultation } from "../utils/bookConsultation";


export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <h1 className="logo">Edenic Education</h1>

        <button
          className="nav-cta"
          type="button"
          onClick={bookConsultation}
        >
          Book a Consultation
        </button>
      </div>
    </header>
  );
}
