
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Clock3,
  BookOpen,
  ArrowRight,
  Code2,
  Palette,
  BrainCircuit,
  Smartphone,
  BriefcaseBusiness,
  Megaphone,
} from "lucide-react";

import { createClient } from "@/lib/supabase";
import "../../styles/components/CoursesPage.css";

type Course = {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  level: string;
  instructor: string;
  thumbnail_url: string | null;
};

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

const categoryIcons: Record<string, typeof Code2> = {
  "Web Development": Code2,
  Programming: Code2,
  "UI/UX & Design": Palette,
  "Artificial Intelligence": BrainCircuit,
  "Mobile Development": Smartphone,
  "Business & Freelancing": BriefcaseBusiness,
  "Digital Marketing": Megaphone,
};

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Courses");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const supabase = createClient();

        const { data, error } = await supabase
          .from("courses")
          .select(
            "id, title, slug, description, category, level, instructor, thumbnail_url"
          )
          .eq("status", "published")
          .order("created_at", { ascending: false });

        if (error) throw error;

        setCourses((data || []) as Course[]);
      } catch (err) {
        console.error("Public courses loading error:", err);
        setError("Unable to load courses. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const categoryName = course.category
        .replaceAll("-", " ")
        .toLowerCase();

      const selectedCategory = activeCategory.toLowerCase();

      const matchesCategory =
        activeCategory === "All Courses" ||
        categoryName === selectedCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        course.title.toLowerCase().includes(searchText) ||
        course.description.toLowerCase().includes(searchText) ||
        categoryName.includes(searchText) ||
        course.instructor.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [courses, search, activeCategory]);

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
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="courses-empty">
            <BookOpen size={35} />
            <h3>Loading courses...</h3>
            <p>Please wait while we load our courses.</p>
          </div>
        ) : error ? (
          <div className="courses-empty">
            <BookOpen size={35} />
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        ) : filteredCourses.length > 0 ? (
          <div className="courses-grid">
            {filteredCourses.map((course) => {
              const Icon =
                categoryIcons[course.category.replaceAll("-", " ")] || Code2;

              return (
                <article className="course-card" key={course.id}>
                  <div className="course-thumbnail">
                    {course.thumbnail_url ? (
                      <img
                        src={course.thumbnail_url}
                        alt={course.title}
                      />
                    ) : (
                      <Icon size={65} strokeWidth={1.5} />
                    )}

                    <span className="course-thumbnail-name">
                      SKILLRISE
                    </span>
                  </div>

                  <div className="course-card-content">
                    <span className="course-category">
                      {course.category.replaceAll("-", " ")}
                    </span>

                    <h3>{course.title}</h3>
                    <p>{course.description}</p>

                    <div className="course-rating">
                      <strong>{course.instructor}</strong>
                      <span>• {course.level}</span>
                    </div>

                    <div className="course-card-meta">
                      <span>
                        <Clock3 size={15} />
                        Self-paced
                      </span>
                      <span>
                        <BookOpen size={15} />
                        Course
                      </span>
                    </div>

                    <Link
                      href={`/courses/${course.slug}`}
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
            <p>
              {courses.length === 0
                ? "New courses will appear here when they are published."
                : "Try another search or select a different category."}
            </p>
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
