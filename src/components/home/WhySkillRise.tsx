
import {
  BookOpenCheck,
  Clock3,
  Lightbulb,
  GraduationCap,
} from "lucide-react";

import "../../styles/components/WhySkillRise.css";

const benefits = [
  {
    icon: BookOpenCheck,
    title: "Practical Learning",
    description:
      "Learn useful skills through structured lessons that help you apply your knowledge in real life.",
    color: "blue",
  },
  {
    icon: Clock3,
    title: "Learn at Your Pace",
    description:
      "Your learning journey, your schedule. Study whenever and wherever it works for you.",
    color: "teal",
  },
  {
    icon: Lightbulb,
    title: "Structured Courses",
    description:
      "Follow organized courses and clear learning paths, one lesson at a time.",
    color: "purple",
  },
  {
    icon: GraduationCap,
    title: "Free Learning",
    description:
      "Explore valuable learning opportunities and develop new skills without course fees.",
    color: "orange",
  },
];

export default function WhySkillRise() {
  return (
    <section className="why-section">
      <div className="why-container">
        <div className="why-heading">
          <span className="why-label">WHY SKILLRISE?</span>

          <h2>
            A Better Way to <span>Learn and Grow</span>
          </h2>

          <p>
            Everything you need to explore new skills, build confidence,
            and move closer to your goals.
          </p>
        </div>

        <div className="why-grid">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div className="why-card" key={benefit.title}>
                <div className={`why-icon ${benefit.color}`}>
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <span className="why-number">
                  0{index + 1}
                </span>

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
