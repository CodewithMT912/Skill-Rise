
import Link from "next/link";
import {
  Target,
  Eye,
  Heart,
  Lightbulb,
  GraduationCap,
  BookOpen,
  Users,
  Rocket,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import "../../styles/components/AboutPage.css";

const values = [
  {
    icon: Lightbulb,
    title: "Practical Learning",
    description:
      "We focus on useful knowledge and skills that learners can apply in real situations.",
    color: "blue",
  },
  {
    icon: Heart,
    title: "Learning for Everyone",
    description:
      "We believe opportunities to learn and grow should be accessible to everyone.",
    color: "pink",
  },
  {
    icon: Rocket,
    title: "Continuous Growth",
    description:
      "We encourage curiosity, consistency and the confidence to keep improving.",
    color: "teal",
  },
  {
    icon: ShieldCheck,
    title: "Quality First",
    description:
      "We aim to provide organized, understandable and valuable learning experiences.",
    color: "purple",
  },
];

const reasons = [
  "Free learning experience",
  "Structured video lessons",
  "Practical skill-based topics",
  "Knowledge-check quizzes",
  "Track your learning progress",
  "Learn at your own pace",
];

export default function AboutPage() {
  return (
    <main className="about-page">

      {/* HERO */}

      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            <Sparkles size={15} />
            GET TO KNOW SKILLRISE
          </span>

          <h1>
            Learning Today.
            <span>Building Tomorrow.</span>
          </h1>

          <p>
            SkillRise is a learning platform created to help people
            discover new skills, explore their potential and take
            meaningful steps towards a better future.
          </p>

          <div className="about-hero-buttons">
            <Link href="/courses" className="about-primary-button">
              Explore Courses
              <ArrowRight size={18} />
            </Link>

            <Link href="/register" className="about-secondary-button">
              Join SkillRise
            </Link>
          </div>
        </div>

        <div className="about-hero-visual">
          <div className="about-visual-main">
            <GraduationCap size={75} />
            <strong>Learn. Grow. Rise.</strong>
            <span>Your journey starts here.</span>
          </div>

          <div className="about-visual-floating about-float-one">
            <BookOpen size={22} />
            <span>Knowledge</span>
          </div>

          <div className="about-visual-floating about-float-two">
            <Rocket size={22} />
            <span>Growth</span>
          </div>
        </div>
      </section>

      {/* OUR STORY */}

      <section className="about-story">
        <div className="about-story-visual">
          <div className="about-story-shape">
            <div className="about-story-icon">
              <GraduationCap size={65} />
            </div>
            <span>Education for a better tomorrow</span>
          </div>
        </div>

        <div className="about-story-content">
          <span className="about-section-label">OUR STORY</span>

          <h2>
            Making Learning
            <span>Simple and Accessible.</span>
          </h2>

          <p>
            The world is changing quickly, and learning new skills
            has become more important than ever. But finding a
            clear and organized way to learn can sometimes be difficult.
          </p>

          <p>
            SkillRise aims to make that journey easier by bringing
            learning resources, structured lessons and knowledge
            checks together in one platform.
          </p>

          <p>
            Our goal is to create a place where anyone can start
            learning, improve their abilities and keep moving forward.
          </p>

          <Link href="/courses" className="about-text-link">
            Start Exploring
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* MISSION AND VISION */}

      <section className="about-mission-section">
        <div className="about-section-heading">
          <span className="about-section-label">OUR PURPOSE</span>
          <h2>What Drives SkillRise</h2>
          <p>
            Everything we do starts with a simple belief:
            learning can create opportunities.
          </p>
        </div>

        <div className="about-purpose-grid">
          <article className="about-purpose-card mission-card">
            <div className="about-purpose-icon">
              <Target size={31} />
            </div>

            <span>OUR MISSION</span>

            <h3>Make Learning Accessible to Everyone.</h3>

            <p>
              To provide a simple, accessible and engaging platform
              where learners can develop practical skills and
              build confidence through structured education.
            </p>
          </article>

          <article className="about-purpose-card vision-card">
            <div className="about-purpose-icon">
              <Eye size={31} />
            </div>

            <span>OUR VISION</span>

            <h3>Inspire a World That Never Stops Learning.</h3>

            <p>
              To grow into a trusted learning destination that
              encourages people around the world to discover
              their potential and achieve more.
            </p>
          </article>
        </div>
      </section>

      {/* OUR VALUES */}

      <section className="about-values-section">
        <div className="about-section-heading">
          <span className="about-section-label">WHAT WE BELIEVE IN</span>
          <h2>The Values Behind SkillRise</h2>
          <p>
            These principles guide the learning experience
            we want to create.
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <article className="about-value-card" key={value.title}>
                <div className={`about-value-icon ${value.color}`}>
                  <Icon size={27} />
                </div>

                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* WHY SKILLRISE */}

      <section className="about-why-section">
        <div className="about-why-content">
          <span className="about-section-label">WHY SKILLRISE</span>

          <h2>
            More Than Just
            <span>Watching Lessons.</span>
          </h2>

          <p>
            We want learning to be an active experience.
            SkillRise combines video lessons, quizzes and
            progress tracking to help students stay involved
            throughout their journey.
          </p>

          <div className="about-reasons">
            {reasons.map((reason) => (
              <div className="about-reason" key={reason}>
                <CheckCircle2 size={18} />
                <span>{reason}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-why-visual">
          <div className="about-learning-card">
            <div className="about-learning-card-icon">
              <GraduationCap size={35} />
            </div>

            <span>YOUR LEARNING JOURNEY</span>

            <h3>Every Skill Starts With a First Step.</h3>

            <div className="about-learning-progress">
              <div />
            </div>

            <p>Learn something new every day.</p>
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="about-bottom-cta">
        <div className="about-cta-icon">
          <GraduationCap size={35} />
        </div>

        <h2>Ready to Begin Your Journey?</h2>

        <p>
          Discover new possibilities, learn valuable skills
          and take your next step with SkillRise.
        </p>

        <Link href="/register" className="about-cta-button">
          Start Learning for Free
          <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}
