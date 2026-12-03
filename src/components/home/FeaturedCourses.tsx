
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  BookOpen,
  Star,
} from "lucide-react";

import "../../styles/components/FeaturedCourses.css";

const courses = [
  {
    id: 1,
    title: "Complete Web Development",
    category: "WEB DEVELOPMENT",
    level: "Beginner",
    duration: "12 Hours",
    lessons: "36 Lessons",
    rating: "4.9",
    color: "course-blue",
    symbol: "</>",
    description: "Learn HTML, CSS, JavaScript and build modern websites.",
  },
  {
    id: 2,
    title: "Python Programming Masterclass",
    category: "PROGRAMMING",
    level: "Beginner",
    duration: "10 Hours",
    lessons: "30 Lessons",
    rating: "4.8",
    color: "course-teal",
    symbol: "Py",
    description: "Start programming with Python through practical projects.",
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    category: "DESIGN",
    level: "Intermediate",
    duration: "8 Hours",
    lessons: "24 Lessons",
    rating: "4.9",
    color: "course-purple",
    symbol: "✦",
    description: "Learn to design beautiful and user-friendly interfaces.",
  },
  {
    id: 4,
    title: "Artificial Intelligence Basics",
    category: "ARTIFICIAL INTELLIGENCE",
    level: "Beginner",
    duration: "9 Hours",
    lessons: "28 Lessons",
    rating: "4.9",
    color: "course-orange",
    symbol: "AI",
    description: "Explore AI concepts and understand intelligent systems.",
  },
];

export default function FeaturedCourses() {
  return (
    <section className="featured-section">
      <div className="featured-container">

        <div className="featured-heading">
          <div>
            <span className="featured-label">START LEARNING TODAY</span>
            <h2>
              Explore Our <span>Featured Courses.</span>
            </h2>
            <p>
              Discover practical courses designed to help you
              develop valuable skills and grow your future.
            </p>
          </div>

          <Link href="/courses" className="featured-view-all">
            Explore All Courses <ArrowRight size={18} />
          </Link>
        </div>

        <div className="featured-grid">
          {courses.map((course) => (
            <article className="course-card" key={course.id}>
              <div className={`course-thumbnail ${course.color}`}>
                <span className="course-category">
                  {course.category}
                </span>

                <div className="course-symbol">
                  {course.symbol}
                </div>

                <span className="course-level">
                  {course.level}
                </span>
              </div>

              <div className="course-content">
                <div className="course-rating">
                  <Star size={15} fill="currentColor" />
                  <span>{course.rating}</span>
                  <span className="rating-text">Student favorite</span>
                </div>

                <h3>{course.title}</h3>
                <p className="course-description">
                  {course.description}
                </p>

                <div className="course-meta">
                  <span>
                    <Clock3 size={15} />
                    {course.duration}
                  </span>

                  <span>
                    <BookOpen size={15} />
                    {course.lessons}
                  </span>
                </div>

                <Link
                  href={`/courses/${course.id}`}
                  className="course-button"
                >
                  View Course <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
