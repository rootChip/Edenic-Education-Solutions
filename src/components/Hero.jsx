import heroImage from "../assets/EEC.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-text">
          <h1>
            Empowering Students Through Culture, Identity & Holistic Learning
          </h1>

          <p className="hero-lead">
            Personalized academic support that nurtures excellence, confidence,
            and cultural awareness.
          </p>

          <blockquote className="hero-quote">
            “We have a powerful potential in our youth, and we must have the
            courage to change old ideas and practices so that we may direct
            their power toward good ends.”
            <span className="quote-author">
              — Mary McLeod Bethune
            </span>
          </blockquote>

          <p className="hero-support-text">
            Edenic Education Consulting cultivates the intellectual, cultural,
            and emotional growth of scholars through culturally responsive,
            experiential learning in order to support holistic student
            development.
          </p>

          <p className="hero-support-subtext">
            Led by a licensed educator with over 20 years of experience in public
            education and English Language Development, and a certified advanced
            yoga instructor specializing in breathing and meditation for focus.
          </p>
        </div>

        <div className="hero-image">
          <img
            src={heroImage}
            alt="Edenic Education Illustration"
          />
        </div>
      </div>
    </section>
  )
}
