
import Link from "next/link";
import { ArrowRight, PlayCircle, Code2, Palette, BrainCircuit } from "lucide-react";
import "../../styles/components/Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-label">
            <span className="hero-label-dot"></span>
            YOUR FUTURE STARTS HERE
          </span>

          <h1>
            Learn New Skills.
            <span> Build Your Future.</span>
          </h1>

          <p className="hero-description">
            Discover practical skills, learn from structured courses,
            and take the next step toward your personal and professional growth.
          </p>

          <div className="hero-buttons">
            <Link href="/courses" className="hero-primary-btn">
              Explore Courses <ArrowRight size={19} />
            </Link>

            <Link href="/register" className="hero-secondary-btn">
              <PlayCircle size={20} /> Start Learning
            </Link>
          </div>

          <div className="hero-trust">
            <div className="hero-avatars">
              <span>S</span>
              <span>L</span>
              <span>R</span>
            </div>
            <p>Start learning something new today.</p>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle"></div>

          <div className="hero-main-card">
            <div className="hero-card-top">
              <span className="hero-card-dot"></span>
              <span>YOUR LEARNING SPACE</span>
            </div>

            <div className="hero-illustration">
              <div className="hero-icon-box hero-icon-code">
                <Code2 size={38} />
              </div>
              <div className="hero-icon-box hero-icon-design">
                <Palette size={38} />
              </div>
              <div className="hero-icon-box hero-icon-ai">
                <BrainCircuit size={38} />
              </div>
            </div>

            <h3>Grow Your Skills</h3>
            <p>One lesson at a time.</p>

            <div className="hero-progress">
              <span></span>
            </div>
            <div className="hero-progress-label">
              <span>Your journey</span>
              <span>Just getting started</span>
            </div>
          </div>

          <div className="hero-floating-card hero-floating-top">
            <span className="floating-icon">✦</span>
            <div>
              <strong>Keep Growing</strong>
              <small>Your future is waiting</small>
            </div>
          </div>

          <div className="hero-floating-card hero-floating-bottom">
            <span className="floating-check">✓</span>
            <div>
              <strong>Learn Anything</strong>
              <small>Explore your potential</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
