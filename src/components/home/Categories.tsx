
import {
  Code2,
  Globe,
  Smartphone,
  BrainCircuit,
  Palette,
  BriefcaseBusiness,
  Megaphone,
  Database,
  ArrowUpRight,
} from "lucide-react";

import Link from "next/link";
import "../../styles/components/Categories.css";

const categories = [
  {
    title: "Programming",
    description: "Learn coding and build powerful software.",
    courses: "Explore programming",
    icon: Code2,
    color: "blue",
    slug: "programming",
  },
  {
    title: "Web Development",
    description: "Create modern websites and web applications.",
    courses: "Explore web development",
    icon: Globe,
    color: "teal",
    slug: "web-development",
  },
  {
    title: "Mobile Development",
    description: "Build Android and iOS applications.",
    courses: "Explore mobile development",
    icon: Smartphone,
    color: "purple",
    slug: "mobile-development",
  },
  {
    title: "Artificial Intelligence",
    description: "Discover AI, machine learning and automation.",
    courses: "Explore AI",
    icon: BrainCircuit,
    color: "orange",
    slug: "artificial-intelligence",
  },
  {
    title: "UI/UX & Design",
    description: "Design beautiful and user-friendly experiences.",
    courses: "Explore design",
    icon: Palette,
    color: "pink",
    slug: "design",
  },
  {
    title: "Business & Freelancing",
    description: "Build business skills and grow your career.",
    courses: "Explore business",
    icon: BriefcaseBusiness,
    color: "green",
    slug: "business",
  },
  {
    title: "Digital Marketing",
    description: "Master social media and digital marketing.",
    courses: "Explore marketing",
    icon: Megaphone,
    color: "yellow",
    slug: "digital-marketing",
  },
  {
    title: "Data & Analytics",
    description: "Understand data and make smarter decisions.",
    courses: "Explore data",
    icon: Database,
    color: "cyan",
    slug: "data-analytics",
  },
];

export default function Categories() {
  return (
    <section className="categories-section">
      <div className="categories-container">

        <div className="categories-heading">
          <div>
            <span className="categories-label">EXPLORE YOUR POTENTIAL</span>
            <h2>
              Learn Skills That <span>Move You Forward.</span>
            </h2>
            <p>
              Discover new opportunities through practical skills
              and knowledge designed for your future.
            </p>
          </div>

          <Link href="/categories" className="categories-view-all">
            View All Categories <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="categories-grid">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                href={`/categories/${category.slug}`}
                className="category-card"
                key={category.title}
              >
                <div className={`category-icon ${category.color}`}>
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <h3>{category.title}</h3>
                <p>{category.description}</p>

                <div className="category-card-bottom">
                  <span>{category.courses}</span>
                  <ArrowUpRight size={18} />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
