
"use client";

import Link from "next/link";
import {
  UserPlus,
  BookOpen,
  PlayCircle,
  Trophy,
  ArrowRight,
} from "lucide-react";
import "../../styles/components/HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Sign up for free and create your personal SkillRise learning account.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Choose Your Course",
    description:
      "Explore courses and choose the skills you want to learn.",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "Watch & Take Quizzes",
    description:
      "Watch each lesson and complete its quiz to test your knowledge.",
    icon: PlayCircle,
  },
  {
    number: "04",
    title: "Unlock Your Progress",
    description:
      "Pass the quiz to unlock the next lesson and continue learning.",
    icon: Trophy,
  },
];

export default function HowItWorks() {
  return (
    <section className="how-section">
      <div className="how-container">
        <div className="how-heading">
          <span className="how-label">YOUR LEARNING JOURNEY</span>

          <h2>
            How <span>SkillRise</span> Works
          </h2>

          <p>
            Start learning new skills in a few simple steps. Your journey
            towards a better future starts here.
          </p>
        </div>

        <div className="how-steps">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div className="how-step" key={step.number}>
                <div className="how-icon-wrapper">
                  <span className="how-number">{step.number}</span>
                  <div className="how-icon">
                    <Icon size={30} strokeWidth={1.8} />
                  </div>
                </div>

                <div className="how-step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>

                {index !== steps.length - 1 && (
                  <div className="how-connector">
                    <ArrowRight size={20} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="how-bottom">
          <p>Ready to begin your learning journey?</p>
          <Link href="/register" className="how-start-btn">
            Start Learning <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
