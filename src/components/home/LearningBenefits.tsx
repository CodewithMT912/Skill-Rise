
import {
  Lightbulb,
  Clock,
  Target,
  TrendingUp,
  BookOpenCheck,
  Gift,
} from "lucide-react";

import "../../styles/components/LearningBenefits.css";

const benefits = [
  {
    icon: Lightbulb,
    title: "Practical Skills",
    description:
      "Learn useful skills that you can apply in real-world projects and opportunities.",
    number: "01",
  },
  {
    icon: Clock,
    title: "Learn at Your Pace",
    description:
      "Study whenever you want and move forward according to your own learning pace.",
    number: "02",
  },
  {
    icon: Target,
    title: "Test Your Knowledge",
    description:
      "Challenge yourself with quizzes after lessons and measure what you have learned.",
    number: "03",
  },
  {
    icon: TrendingUp,
    title: "Track Your Progress",
    description:
      "Keep track of completed lessons and see how far you have progressed.",
    number: "04",
  },
  {
    icon: BookOpenCheck,
    title: "Structured Learning",
    description:
      "Follow organized courses and unlock the next lesson as you successfully progress.",
    number: "05",
  },
  {
    icon: Gift,
    title: "Free Learning",
    description:
      "Explore learning opportunities and develop valuable skills without course fees.",
    number: "06",
  },
];

export default function LearningBenefits() {
  return (
    <section className="benefits-section">
      <div className="benefits-container">
        <div className="benefits-heading">
          <span className="benefits-label">WHY LEARN WITH US</span>

          <h2>
            More Than Just <span>Watching Videos</span>
          </h2>

          <p>
            Build real knowledge through structured lessons, interactive
            quizzes and a learning experience designed to help you grow.
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div className="benefit-card" key={benefit.number}>
                <div className="benefit-card-top">
                  <div className="benefit-icon">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                  <span className="benefit-number">
                    {benefit.number}
                  </span>
                </div>

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>

                <div className="benefit-bottom-line" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
