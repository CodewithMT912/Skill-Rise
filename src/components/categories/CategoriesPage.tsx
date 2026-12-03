
"use client";

import Link from "next/link";
import {
  Code2,
  Globe,
  Smartphone,
  BrainCircuit,
  Palette,
  BriefcaseBusiness,
  Megaphone,
  Database,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Sparkles,
} from "lucide-react";

import "../../styles/components/CategoriesPage.css";

const categories = [
  {
    title: "Programming",
    slug: "programming",
    description: "Build strong coding foundations and learn popular programming languages.",
    courses: 12,
    icon: Code2,
    color: "blue",
    skills: ["Python", "JavaScript", "C++"],
  },
  {
    title: "Web Development",
    slug: "web-development",
    description: "Learn to create modern, responsive and powerful websites.",
    courses: 15,
    icon: Globe,
    color: "teal",
    skills: ["HTML & CSS", "React", "Next.js"],
  },
  {
    title: "Mobile Development",
    slug: "mobile-development",
    description: "Explore how to build applications for Android and iOS devices.",
    courses: 8,
    icon: Smartphone,
    color: "purple",
    skills: ["React Native", "Expo", "Mobile UI"],
  },
  {
    title: "Artificial Intelligence",
    slug: "artificial-intelligence",
    description: "Discover AI concepts, intelligent tools and emerging technologies.",
    courses: 10,
    icon: BrainCircuit,
    color: "orange",
    skills: ["AI Fundamentals", "Machine Learning", "AI Tools"],
  },
  {
    title: "UI/UX & Design",
    slug: "ui-ux-design",
    description: "Develop creative skills and design beautiful digital experiences.",
    courses: 9,
    icon: Palette,
    color: "pink",
    skills: ["Figma", "UI Design", "UX Research"],
  },
  {
    title: "Business & Freelancing",
    slug: "business-freelancing",
    description: "Turn your knowledge into opportunities and grow your business.",
    courses: 7,
    icon: BriefcaseBusiness,
    color: "green",
    skills: ["Freelancing", "Client Hunting", "Business"],
  },
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    description: "Learn how to grow brands and reach audiences online.",
    courses: 8,
    icon: Megaphone,
    color: "blue",
    skills: ["SEO", "Social Media", "Content"],
  },
  {
    title: "Data & Analytics",
    slug: "data-analytics",
    description: "Understand data and learn how to turn information into insights.",
    courses: 6,
    icon: Database,
    color: "teal",
    skills: ["Data Analysis", "Excel", "Python"],
  },
];

export default function CategoriesPage() {
  return (
    <main className="categories-page">
      <section className="categories-page-hero">
        <div className="categories-page-hero-content">
          <span className="categories-page-eyebrow">
            <Sparkles size={15} />
            EXPLORE YOUR INTERESTS
          </span>

          <h1>
            Find Your Passion.
            <span>Choose Your Path.</span>
          </h1>

          <p>
            Explore different learning fields, discover new interests
            and develop the skills that can shape your future.
          </p>

          <div className="categories-hero-stats">
            <div>
              <strong>08+</strong>
              <span>Learning Fields</span>
            </div>
            <div>
              <strong>70+</strong>
              <span>Planned Courses</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Free Learning</span>
            </div>
          </div>
        </div>

        <div className="categories-hero-visual">
          <div className="categories-visual-circle">
            <GraduationCap size={75} />
          </div>

          <div className="categories-floating-card floating-code">
            <Code2 size={21} />
            <span>Programming</span>
          </div>

          <div className="categories-floating-card floating-design">
            <Palette size={21} />
            <span>Creative Design</span>
          </div>

          <div className="categories-floating-card floating-ai">
            <BrainCircuit size={21} />
            <span>Artificial Intelligence</span>
          </div>
        </div>
      </section>

      <section className="categories-directory">
        <div className="categories-directory-heading">
          <div>
            <span className="categories-section-label">
              LEARNING PATHS
            </span>
            <h2>Explore All Categories</h2>
            <p>
              Choose an area that interests you and start building
              your knowledge.
            </p>
          </div>

          <span className="categories-total">
            08 Categories
          </span>
        </div>

        <div className="categories-directory-grid">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                className="categories-directory-card"
                key={category.slug}
              >
                <div className={`categories-icon-box ${category.color}`}>
                  <Icon size={29} strokeWidth={1.8} />
                </div>

                <span className="categories-course-count">
                  {category.courses} Courses
                </span>

                <h3>{category.title}</h3>

                <p>{category.description}</p>

                <div className="categories-skills">
                  {category.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <Link
                  href={`/categories/${category.slug}`}
                  className="categories-explore-link"
                >
                  Explore Category
                  <ArrowRight size={17} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="categories-bottom-cta">
        <div className="categories-cta-icon">
          <BookOpen size={32} />
        </div>

        <h2>Your Learning Journey Starts Here</h2>

        <p>
          Choose your favourite learning field and take your first step
          towards something greater.
        </p>

        <Link href="/courses" className="categories-cta-button">
          Browse All Courses
          <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}
