
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Clock3,
  BookOpen,
  Star,
  ArrowRight,
  Code2,
  Palette,
  BrainCircuit,
  Smartphone,
  BriefcaseBusiness,
  Megaphone,
} from "lucide-react";

import "../../styles/components/CoursesPage.css";

const courses = [
  {
    id: "web-development",
    title: "Complete Web Development",
    description: "Learn HTML, CSS, JavaScript and modern web development from scratch.",
    category: "Web Development",
    level: "Beginner",
    duration: "12 Hours",
    lessons: 36,
    rating: "4.9",
    icon: Code2,
    color: "blue",
    tag: "Popular",
  },
  {
    id: "python-programming",
    title: "Python Programming Masterclass",
    description: "Build a strong programming foundation with Python and practical projects.",
    category: "Programming",
    level: "Beginner",
    duration: "10 Hours",
    lessons: 30,
    rating: "4.8",
    icon: Code2,
    color: "teal",
    tag: "Beginner Friendly",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design Fundamentals",
    description: "Understand user experience, layouts, wireframes and modern interface design.",
    category: "UI/UX & Design",
    level: "Intermediate",
    duration: "8 Hours",
    lessons: 24,
    rating: "4.9",
    icon: Palette,
    color: "purple",
    tag: "Creative",
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence Basics",
    description: "Explore AI concepts, intelligent systems and practical applications.",
    category: "Artificial Intelligence",
    level: "Beginner",
    duration: "9 Hours",
    lessons: 28,
    rating: "4.9",
    icon: BrainCircuit,
    color: "orange",
    tag: "Trending",
  },
  {
    id: "mobile-development",
    title: "Mobile App Development",
    description: "Discover the foundations of building modern mobile applications.",
    category: "Mobile Development",
    level: "Beginner",
    duration: "11 Hours",
    lessons: 32,
    rating: "4.8",
    icon: Smartphone,
    color: "pink",
    tag: "New",
  },
  {
    id: "freelancing",
    title: "Freelancing & Online Business",
    description: "Learn how to present your skills, find clients and manage projects.",
    category: "Business & Freelancing",
    level: "Beginner",
    duration: "7 Hours",
    lessons: 20,
    rating: "4.8",
    icon: BriefcaseBusiness,
    color: "green",
    tag: "Practical",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing Essentials",
    description: "Explore social media marketing, content strategy and online growth.",
    category: "Digital Marketing",
    level: "Beginner",
    duration: "8 Hours",
    lessons: 25,
    rating: "4.9",
    icon: Megaphone,
    color: "blue",
    tag: "Popular",
  },
];

const categories = [
  "All Courses",
  "Web Development",
  "Programming",
  "Mobile Development",
  "Artificial Intelligence",
  "UI/UX & Design",
  "Business & Freelancing",
  "Digital Marketing",
];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Courses");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesCategory =
        activeCategory === "All Courses" ||
        course.category === activeCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        course.title.toLowerCase().includes(searchText) ||
        course.description.toLowerCase().includes(searchText) ||
        course.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <main className="courses-page">
      <section className="courses-hero">
        <div className="courses-hero-content">
          <span className="courses-eyebrow">
            <span className="courses-eyebrow-dot" />
            EXPLORE YOUR POTENTIAL
          </span>

          <h1>
            Discover Courses.
            <span> Develop Your Skills.</span>
          </h1>

          <p>
            Explore practical courses designed to help you learn new skills,
            build confidence and move towards your goals.
          </p>

          <div className="courses-search">
            <Search size={21} />
            <input
              type="text"
              placeholder="What do you want to learn today?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="button">Search</button>
          </div>

          <div className="courses-hero-note">
            <span>✓</span> Learn at your own pace
            <span>✓</span> Free learning
            <span>✓</span> Practical skills
          </div>
        </div>

        <div className="courses-hero-decoration">
          <div className="courses-decoration-card card-one">
            <Code2 size={30} />
            <span>Development</span>
          </div>
          <div className="courses-decoration-card card-two">
            <BrainCircuit size={30} />
            <span>Artificial Intelligence</span>
          </div>
          <div className="courses-decoration-circle">
            <BookOpen size={65} />
          </div>
        </div>
      </section>

      <section className="courses-catalog">
        <div className="courses-section-heading">
          <div>
            <span className="courses-small-label">START LEARNING</span>
            <h2>Explore Our Courses</h2>
            <p>Find the right course for your learning journey.</p>
          </div>

          <span className="courses-count">
            {filteredCourses.length} Courses
          </span>
        </div>

        <div className="courses-category-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredCourses.length > 0 ? (
          <div className="courses-grid">
            {filteredCourses.map((course) => {
              const Icon = course.icon;

              return (
                <article className="course-card" key={course.id}>
                  <div className={`course-thumbnail ${course.color}`}>
                    <span className="course-tag">{course.tag}</span>
                    <Icon size={65} strokeWidth={1.5} />
                    <span className="course-thumbnail-name">
                      SKILLRISE
                    </span>
                  </div>

                  <div className="course-card-content">
                    <span className="course-category">
                      {course.category}
                    </span>

                    <h3>{course.title}</h3>
                    <p>{course.description}</p>

                    <div className="course-rating">
                      <Star size={15} fill="currentColor" />
                      <strong>{course.rating}</strong>
                      <span>• {course.level}</span>
                    </div>

                    <div className="course-card-meta">
                      <span>
                        <Clock3 size={15} />
                        {course.duration}
                      </span>
                      <span>
                        <BookOpen size={15} />
                        {course.lessons} Lessons
                      </span>
                    </div>

                    <Link
                      href={`/courses/${course.id}`}
                      className="course-view-link"
                    >
                      Explore Course
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="courses-empty">
            <Search size={35} />
            <h3>No courses found</h3>
            <p>Try another search or select a different category.</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All Courses");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
