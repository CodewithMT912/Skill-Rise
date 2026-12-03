
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import "../../styles/components/FinalCTA.css";

export default function FinalCTA() {
  return (
    <section className="final-cta-section">
      <div className="final-cta-container">
        <div className="final-cta-content">
          <div className="final-cta-label">
            <Sparkles size={15} />
            <span>YOUR JOURNEY STARTS HERE</span>
          </div>

          <h2>
            Your Future Starts
            <span> With One Step.</span>
          </h2>

          <p>
            Don't wait for the perfect moment. Start learning today,
            discover new skills and take a step towards the future you want.
          </p>

          <div className="final-cta-actions">
            <Link href="/register" className="final-cta-primary">
              Get Started for Free
              <ArrowRight size={19} />
            </Link>

            <Link href="/courses" className="final-cta-secondary">
              Explore Courses
            </Link>
          </div>

          <div className="final-cta-note">
            <span className="final-cta-dot" />
            Start learning. Grow every day.
          </div>
        </div>

        <div className="final-cta-art">
          <div className="cta-orbit cta-orbit-one" />
          <div className="cta-orbit cta-orbit-two" />

          <div className="cta-center-card">
            <div className="cta-center-icon">
              <Sparkles size={38} />
            </div>

            <span className="cta-card-small">YOUR POTENTIAL</span>
            <h3>Unlimited.</h3>
            <p>Keep learning. Keep growing.</p>
          </div>

          <div className="cta-floating-card cta-card-top">
            <span className="cta-floating-icon">✦</span>
            <div>
              <strong>Learn</strong>
              <small>Something new</small>
            </div>
          </div>

          <div className="cta-floating-card cta-card-bottom">
            <span className="cta-floating-icon">↗</span>
            <div>
              <strong>Grow</strong>
              <small>Every single day</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
