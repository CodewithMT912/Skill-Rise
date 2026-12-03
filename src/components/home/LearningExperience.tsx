
import {
  PlayCircle,
  Timer,
  ClipboardCheck,
  LockKeyhole,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import "../../styles/components/LearningExperience.css";

const features = [
  {
    number: "01",
    icon: PlayCircle,
    title: "Structured Video Lessons",
    description:
      "Every course is divided into organized video lessons so you can learn step by step without confusion.",
    detail: "Learn step by step",
    color: "blue",
  },
  {
    number: "02",
    icon: Timer,
    title: "90% Watch Requirement",
    description:
      "Watch at least 90% of each lesson before its quiz becomes available.",
    detail: "Complete the lesson first",
    color: "teal",
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "One-Attempt MCQ Quizzes",
    description:
      "Test your understanding with multiple-choice questions. You get one attempt for each lesson quiz.",
    detail: "One attempt per quiz",
    color: "purple",
  },
  {
    number: "04",
    icon: LockKeyhole,
    title: "Progress-Based Unlocking",
    description:
      "Score at least 80% to pass and unlock your next lesson. If you fail, you can review the video.",
    detail: "80% required to pass",
    color: "orange",
  },
];

export default function LearningExperience() {
  return (
    <section className="experience-section">
      <div className="experience-container">
        <div className="experience-heading">
          <span className="experience-label">
            THE SKILLRISE EXPERIENCE
          </span>

          <h2>
            Learn with a <span>Purpose</span>
          </h2>

          <p>
            We make learning more meaningful with a structured system
            that encourages you to understand, practice and progress.
          </p>
        </div>

        <div className="experience-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                className={`experience-card experience-${feature.color}`}
                key={feature.number}
              >
                <div className="experience-card-top">
                  <div className="experience-icon">
                    <Icon size={29} strokeWidth={1.8} />
                  </div>

                  <span className="experience-number">
                    {feature.number}
                  </span>
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="experience-detail">
                  <CheckCircle2 size={16} />
                  <span>{feature.detail}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="experience-bottom">
          <div>
            <span className="experience-bottom-label">
              YOUR NEXT STEP
            </span>
            <h3>Ready to start learning?</h3>
            <p>
              Explore courses and begin building skills for your future.
            </p>
          </div>

          <a href="/courses" className="experience-button">
            Explore Courses <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
